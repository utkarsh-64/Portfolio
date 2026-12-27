/** A canvas painted by one fragment shader (WebGL2). `uv` runs from 0,0 at the bottom left to 1,1. */
export class Shader {
  private at: Record<string, WebGLUniformLocation | null> = {}

  /** Returns null where the browser can't do it, so callers can leave the drawing underneath. */
  static create(canvas: HTMLCanvasElement, source: string, resolution: number) {
    try {
      const gl = canvas.getContext("webgl2", { alpha: true, depth: false, antialias: false, premultipliedAlpha: true })
      return gl ? new Shader(canvas, gl, source, resolution) : null
    } catch {
      return null
    }
  }

  private constructor(
    private canvas: HTMLCanvasElement,
    private gl: WebGL2RenderingContext,
    source: string,
    private resolution: number,
  ) {
    const program = gl.createProgram()!
    for (const [type, code] of [
      [gl.VERTEX_SHADER, "in vec2 p; out vec2 uv; void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }"],
      [gl.FRAGMENT_SHADER, `precision highp float; in vec2 uv; out vec4 o;\n${NOISE}\n${source}`],
    ] as const) {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, `#version 300 es\n${code}`)
      gl.compileShader(shader)
      gl.attachShader(program, shader)
    }
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "shader")
    gl.useProgram(program)
    for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
      const { name } = gl.getActiveUniform(program, i)!
      this.at[name] = gl.getUniformLocation(program, name)
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "p")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    this.resize()
  }

  resize() {
    this.canvas.width = Math.max(1, Math.round(this.canvas.clientWidth * this.resolution))
    this.canvas.height = Math.max(1, Math.round(this.canvas.clientHeight * this.resolution))
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }

  /** The one picture the shader can read. Its first row is at the bottom of the texture. */
  picture(image: TexImageSource) {
    const { gl } = this
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
  }

  draw(values: Record<string, number>) {
    for (const [name, value] of Object.entries(values)) this.gl.uniform1f(this.at[name] ?? null, value)
    this.gl.drawArrays(this.gl.TRIANGLES, 0, 3)
  }
}

const NOISE = `
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }`
