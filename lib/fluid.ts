/**
 * Small real-time fluid solver (incompressible Navier–Stokes on the GPU, WebGL2).
 * Used for the fog over London and for the flask on the chemistry bench.
 *
 * Each step: advect velocity → add swirl → make it divergence-free → advect the dye.
 */

type Target = { fbo: WebGLFramebuffer; tex: WebGLTexture; w: number; h: number }
type Pair = { read: Target; write: Target; swap: () => void }
type Vec3 = [number, number, number]

export type FluidOptions = {
  /** "fog" draws dye.r as lit mist, "liquid" treats the dye as pigment absorbing light */
  mode: "fog" | "liquid"
  simSize?: number
  dyeSize?: number
  /** How quickly motion and dye fade, per second */
  velocityFade?: number
  dyeFade?: number
  swirl?: number
  /** Canvas pixels per CSS pixel */
  resolution?: number
  color?: Vec3
  /** Position (0–1, origin bottom left) and colour of the lamp lighting the fog */
  light?: { x: number; y: number; color: Vec3 }
}

const VERTEX = `#version 300 es
in vec2 p; out vec2 uv;
void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`

const HEAD = `#version 300 es
precision highp float; precision highp sampler2D;
in vec2 uv; out vec4 o; uniform vec2 px;
`

const SHADERS = {
  advect: `uniform sampler2D vel, src; uniform float dt, fade;
    void main(){ o = texture(src, uv - dt * texture(vel, uv).xy * px) / (1. + fade * dt); }`,
  splat: `uniform sampler2D src; uniform float aspect, radius; uniform vec2 at; uniform vec3 value;
    void main(){ vec2 d = uv - at; d.x *= aspect;
      o = vec4(texture(src, uv).xyz + exp(-dot(d, d) / radius) * value, 1.); }`,
  curl: `uniform sampler2D vel;
    void main(){ float l = texture(vel, uv - vec2(px.x, 0)).y, r = texture(vel, uv + vec2(px.x, 0)).y,
      b = texture(vel, uv - vec2(0, px.y)).x, t = texture(vel, uv + vec2(0, px.y)).x;
      o = vec4(.5 * (r - l - t + b), 0, 0, 1); }`,
  swirl: `uniform sampler2D vel, curl; uniform float amount, dt;
    void main(){ float l = texture(curl, uv - vec2(px.x, 0)).x, r = texture(curl, uv + vec2(px.x, 0)).x,
      b = texture(curl, uv - vec2(0, px.y)).x, t = texture(curl, uv + vec2(0, px.y)).x, c = texture(curl, uv).x;
      vec2 f = .5 * vec2(abs(t) - abs(b), abs(r) - abs(l)); f /= length(f) + 1e-4; f *= amount * c; f.y *= -1.;
      o = vec4(clamp(texture(vel, uv).xy + f * dt, -1000., 1000.), 0, 1); }`,
  divergence: `uniform sampler2D vel;
    void main(){ vec2 c = texture(vel, uv).xy;
      float l = texture(vel, uv - vec2(px.x, 0)).x, r = texture(vel, uv + vec2(px.x, 0)).x,
      b = texture(vel, uv - vec2(0, px.y)).y, t = texture(vel, uv + vec2(0, px.y)).y;
      if (uv.x - px.x < 0.) l = -c.x; if (uv.x + px.x > 1.) r = -c.x;
      if (uv.y - px.y < 0.) b = -c.y; if (uv.y + px.y > 1.) t = -c.y;
      o = vec4(.5 * (r - l + t - b), 0, 0, 1); }`,
  pressure: `uniform sampler2D prs, div;
    void main(){ float l = texture(prs, uv - vec2(px.x, 0)).x, r = texture(prs, uv + vec2(px.x, 0)).x,
      b = texture(prs, uv - vec2(0, px.y)).x, t = texture(prs, uv + vec2(0, px.y)).x;
      o = vec4((l + r + b + t - texture(div, uv).x) * .25, 0, 0, 1); }`,
  project: `uniform sampler2D prs, vel;
    void main(){ float l = texture(prs, uv - vec2(px.x, 0)).x, r = texture(prs, uv + vec2(px.x, 0)).x,
      b = texture(prs, uv - vec2(0, px.y)).x, t = texture(prs, uv + vec2(0, px.y)).x;
      o = vec4(texture(vel, uv).xy - vec2(r - l, t - b), 0, 1); }`,
  fog: `uniform sampler2D dye; uniform vec3 color, lightColor; uniform vec2 light; uniform float aspect;
    void main(){ float d = max(texture(dye, uv).x, 0.); float a = .82 * (1. - exp(-d));
      vec2 q = uv - light; q.x *= aspect; float glow = exp(-dot(q, q) * 9.);
      o = vec4(mix(color, lightColor, glow) * a, a); }`,
  liquid: `uniform sampler2D dye; uniform vec3 color;
    void main(){ o = vec4(color * exp(-texture(dye, uv).xyz), 1.); }`,
}

export class Fluid {
  private gl: WebGL2RenderingContext
  private programs = {} as Record<keyof typeof SHADERS, { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> }>
  private vel: Pair
  private dye: Pair
  private prs: Pair
  private curl: Target
  private div: Target
  private aspect = 1
  private opts: Required<Omit<FluidOptions, "light">> & Pick<FluidOptions, "light">

  /** Returns null where the browser can't run the simulation, so callers can fall back. */
  static create(canvas: HTMLCanvasElement, options: FluidOptions) {
    try {
      const gl = canvas.getContext("webgl2", { alpha: true, depth: false, antialias: false, premultipliedAlpha: true })
      if (!gl || !(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"))) return null
      return new Fluid(canvas, gl, options)
    } catch {
      return null
    }
  }

  private constructor(
    private canvas: HTMLCanvasElement,
    gl: WebGL2RenderingContext,
    options: FluidOptions,
  ) {
    this.gl = gl
    this.opts = {
      simSize: 96,
      dyeSize: 384,
      velocityFade: 0.4,
      dyeFade: 0.2,
      swirl: 12,
      resolution: 0.6,
      color: [1, 1, 1],
      ...options,
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0)

    for (const name of Object.keys(SHADERS) as (keyof typeof SHADERS)[]) {
      const program = gl.createProgram()!
      for (const [type, source] of [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, HEAD + SHADERS[name]],
      ] as const) {
        const shader = gl.createShader(type)!
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        gl.attachShader(program, shader)
      }
      gl.bindAttribLocation(program, 0, "p")
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? name)
      const at: Record<string, WebGLUniformLocation | null> = {}
      for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
        const uniform = gl.getActiveUniform(program, i)!
        at[uniform.name] = gl.getUniformLocation(program, uniform.name)
      }
      this.programs[name] = { program, at }
    }

    this.resize()
    const size = (base: number): [number, number] =>
      this.aspect > 1 ? [Math.round(base * this.aspect), base] : [base, Math.round(base / this.aspect)]
    const [sw, sh] = size(this.opts.simSize)
    const [dw, dh] = size(this.opts.dyeSize)
    this.vel = this.pair(sw, sh)
    this.prs = this.pair(sw, sh)
    this.dye = this.pair(dw, dh)
    this.curl = this.target(sw, sh)
    this.div = this.target(sw, sh)
  }

  resize() {
    const { clientWidth, clientHeight } = this.canvas
    if (!clientWidth || !clientHeight) return
    this.canvas.width = Math.round(clientWidth * this.opts.resolution)
    this.canvas.height = Math.round(clientHeight * this.opts.resolution)
    this.aspect = clientWidth / clientHeight
  }

  moveLight(position: { x: number; y: number }) {
    if (this.opts.light) Object.assign(this.opts.light, position)
  }

  /** How quickly the dye disappears from now on, per second */
  fadeDye(rate: number) {
    this.opts.dyeFade = rate
  }

  /** Push the fluid at (x, y) with force (dx, dy) and add dye there. Coordinates 0–1, origin bottom left. */
  splat(x: number, y: number, dx: number, dy: number, dye: Vec3, radius = 0.003) {
    const push = (pair: Pair, value: Vec3) => {
      const at = this.use("splat", pair.write)
      this.bind(at.src, pair.read, 0)
      this.gl.uniform1f(at.aspect, this.aspect)
      this.gl.uniform1f(at.radius, radius)
      this.gl.uniform2f(at.at, x, y)
      this.gl.uniform3f(at.value, ...value)
      this.draw()
      pair.swap()
    }
    push(this.vel, [dx, dy, 0])
    if (dye.some(Boolean)) push(this.dye, dye)
  }

  step(dt: number) {
    const { gl, vel, prs, dye, opts } = this

    let at = this.use("curl", this.curl)
    this.bind(at.vel, vel.read, 0)
    this.draw()

    at = this.use("swirl", vel.write)
    this.bind(at.vel, vel.read, 0)
    this.bind(at.curl, this.curl, 1)
    gl.uniform1f(at.amount, opts.swirl)
    gl.uniform1f(at.dt, dt)
    this.draw()
    vel.swap()

    at = this.use("divergence", this.div)
    this.bind(at.vel, vel.read, 0)
    this.draw()

    for (let i = 0; i < 16; i++) {
      at = this.use("pressure", prs.write)
      this.bind(at.prs, prs.read, 0)
      this.bind(at.div, this.div, 1)
      this.draw()
      prs.swap()
    }

    at = this.use("project", vel.write)
    this.bind(at.prs, prs.read, 0)
    this.bind(at.vel, vel.read, 1)
    this.draw()
    vel.swap()

    for (const [pair, fade] of [
      [vel, opts.velocityFade],
      [dye, opts.dyeFade],
    ] as const) {
      at = this.use("advect", pair.write)
      gl.uniform2f(at.px, 1 / vel.read.w, 1 / vel.read.h)
      this.bind(at.vel, vel.read, 0)
      this.bind(at.src, pair.read, 1)
      gl.uniform1f(at.dt, dt)
      gl.uniform1f(at.fade, fade)
      this.draw()
      pair.swap()
    }
  }

  render() {
    const { gl, opts } = this
    const at = this.use(opts.mode, null)
    this.bind(at.dye, this.dye.read, 0)
    gl.uniform3f(at.color, ...opts.color)
    if (opts.mode === "fog") {
      gl.uniform1f(at.aspect, this.aspect)
      gl.uniform2f(at.light, opts.light?.x ?? -9, opts.light?.y ?? -9)
      gl.uniform3f(at.lightColor, ...(opts.light?.color ?? opts.color))
    }
    this.draw()
  }

  private use(name: keyof typeof SHADERS, target: Target | null) {
    const { gl } = this
    const { program, at } = this.programs[name]
    const w = target?.w ?? this.canvas.width
    const h = target?.h ?? this.canvas.height
    gl.bindFramebuffer(gl.FRAMEBUFFER, target?.fbo ?? null)
    gl.viewport(0, 0, w, h)
    gl.useProgram(program)
    if (at.px) gl.uniform2f(at.px, 1 / w, 1 / h)
    return at
  }

  private bind(location: WebGLUniformLocation | null, target: Target, unit: number) {
    this.gl.activeTexture(this.gl.TEXTURE0 + unit)
    this.gl.bindTexture(this.gl.TEXTURE_2D, target.tex)
    this.gl.uniform1i(location, unit)
  }

  private draw() {
    this.gl.drawArrays(this.gl.TRIANGLES, 0, 3)
  }

  private target(w: number, h: number): Target {
    const { gl } = this
    const tex = gl.createTexture()!
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null)
    const fbo = gl.createFramebuffer()!
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0)
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("Unsupported framebuffer")
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)
    return { fbo, tex, w, h }
  }

  private pair(w: number, h: number): Pair {
    const pair: Pair = {
      read: this.target(w, h),
      write: this.target(w, h),
      swap: () => {
        ;[pair.read, pair.write] = [pair.write, pair.read]
      },
    }
    return pair
  }
}

/** Runs `frame` every animation frame, but only while the element is on screen. Returns a stop function. */
export function animateWhileVisible(element: Element, frame: (dt: number, time: number) => void) {
  let id = 0
  let last = 0
  let previous = 0
  let count = 0
  let strain = 0
  let every = 1 // draw on every nth screen frame
  const tick = (now: number) => {
    id = requestAnimationFrame(tick)
    // If the computer keeps missing frames, draw less often so the rest of the page stays smooth
    const slow = previous > 0 && now - previous > 24
    previous = now
    strain = slow ? strain + 1 : Math.max(0, strain - 0.5)
    if (strain > 30 && every < 4) {
      every++
      strain = 0
    }
    if (++count % every) return
    const dt = Math.min((now - last) / 1000, 1 / 30)
    last = now
    frame(dt, now / 1000)
  }
  const observer = new IntersectionObserver((entries) => {
    cancelAnimationFrame(id)
    // Several changes can arrive together after a quick scroll; only the latest one counts
    if (entries[entries.length - 1].isIntersecting) {
      last = performance.now()
      previous = 0
      id = requestAnimationFrame(tick)
    }
  })
  observer.observe(element)
  return () => {
    cancelAnimationFrame(id)
    observer.disconnect()
  }
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
