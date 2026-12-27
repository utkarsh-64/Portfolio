"use client"

import { useEffect, useRef } from "react"
import { animateWhileVisible } from "@/lib/fluid"
import { prefersReducedMotion } from "@/lib/motion"
import { Shader } from "@/lib/shader"
import { carried } from "@/lib/wind"

// Works in stage units (1600×900) with y pointing down. The canvas covers the top 640 of them.
const SOURCE = `
uniform float t, w;
const vec2 MOON = vec2(1130., 165.);
float cloud(vec2 q, int detail){
  vec2 p = q * vec2(.0032, .0074) + vec2(-w * .11, t * .006);
  p += .5 * vec2(noise(p * 1.7 + 3.), noise(p * 1.7 + 11.));
  float sum = 0., size = .5;
  for (int i = 0; i < detail; i++) { sum += size * noise(p); p = p * 2.07 + vec2(5.2 - t * .008, 1.3); size *= .5; }
  float bank = smoothstep(-40., 190., q.y) * smoothstep(640., 330., q.y);
  return smoothstep(.43, .78, sum) * bank;
}
void main(){
  vec2 q = vec2(uv.x * 1600., (1. - uv.y) * 640.);
  float d = cloud(q, 5);
  vec2 way = MOON - q; float far = length(way);
  // How much cloud lies between here and the moon: this is what gives the soft shadows
  float shade = 0.; vec2 stride = way / max(far, 1.) * min(far / 5., 26.);
  for (int i = 1; i <= 4; i++) shade += cloud(q + stride * float(i), 3);
  float lit = exp(-shade * .85);
  float near = exp(-far * far / 95000.);
  vec3 color = mix(vec3(.10, .20, .22), vec3(.52, .62, .56), lit * .75);
  color += vec3(.95, .90, .72) * lit * near * .75;                 // moonlight inside the cloud
  color += vec3(1., .95, .78) * near * d * (1. - d) * 1.1;         // and its silver lining
  float a = d * .86;
  // Light spilling through the gaps
  float reach = 0.; for (int i = 1; i <= 5; i++) reach += cloud(q + way * float(i) / 6., 2);
  float rays = exp(-reach * .8) * exp(-far / 300.) * .26 * smoothstep(640., 400., q.y);
  vec3 glow = vec3(.93, .91, .74) * rays * (1. - a * .5);
  float grain = (hash(gl_FragCoord.xy + fract(t)) - .5) / 160.;    // hides banding
  o = vec4(min(color, 1.) * a + glow + grain * a, min(1., a + rays * .4));
}`

/** Clouds driven past the moon by the wind, lit by it and shading each other. */
export default function Clouds() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const shader = canvas && Shader.create(canvas, SOURCE, window.innerWidth < 768 ? 0.3 : 0.36)
    if (!shader) return
    const start = Math.random() * 200
    const draw = (time: number) => shader.draw({ t: time * 0.5, w: carried(time) })
    const onResize = () => {
      shader.resize()
      draw(start)
    }
    window.addEventListener("resize", onResize)
    draw(start)
    let odd = false
    const stop = prefersReducedMotion()
      ? () => {}
      : animateWhileVisible(canvas, (_, time) => {
          odd = !odd
          if (odd) draw(time) // slow enough for every other frame
        })
    return () => {
      stop()
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-x-0 top-0 h-[71.111%] w-full" />
}
