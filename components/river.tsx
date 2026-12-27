"use client"

import { useEffect, useRef } from "react"
import { SKYLINE_SHAPES, WATERLINE } from "@/components/london-scene"
import { animateWhileVisible } from "@/lib/fluid"
import { prefersReducedMotion } from "@/lib/motion"
import { Shader } from "@/lib/shader"
import { carried, gust } from "@/lib/wind"

// x in stage units, y from 0 at the far bank to 1 at the near one. The picture is the far bank,
// upside down: its first row is the waterline.
const SOURCE = `
uniform float t, w, g, boat; uniform sampler2D bank;
float streak(float x, float at, float width){ float d = (x - at) / width; return exp(-d * d); }
void main(){
  float x = uv.x * 1600., y = 1. - uv.y;
  float v = sqrt(y) * 24.;
  float a = noise(vec2(x * mix(.05, .012, y) - w * .5, v - t * .55));
  float b = noise(vec2(x * mix(.12, .034, y) - w * .8 + 7., v * 2.4 - t * 1.2));
  float c = noise(vec2(x * mix(.2, .07, y) - w * 1.1 + 31., v * 5. - t * 2.));
  float ripple = (a - .5) * 1.2 + (b - .5) * .8 + (c - .5) * .3;
  float sway = ripple * mix(3., 30., y) * (.55 + g * .8);
  float up = max(0., y * 250. + sway);                              // height above the water of what is mirrored
  float shape = texture(bank, vec2((x + sway * .5) / 1600., up / 570.)).a;
  vec3 color = mix(vec3(.42, .53, .46), vec3(.13, .27, .28), smoothstep(0., 260., up));
  color = mix(color, vec3(.10, .21, .21), shape * .85);
  color = mix(color * .8, vec3(.035, .085, .095), y * .62);
  color += vec3(.10, .15, .14) * smoothstep(.56, .86, b * .7 + c * .4) * (1. - y * .4);   // crests
  float glint = smoothstep(.5, .78, a * .45 + b * .45 + c * .25);
  color += vec3(.95, .92, .76) * streak(x + sway * 1.6, 1130., 26. + y * 115.) * (.10 + glint * .75);
  vec3 gas = vec3(.98, .74, .32); float warm = 0.;
  warm += streak(x + sway * 1.3, 970., 9. + y * 16.) * exp(-y * 1.6) * .8;               // the clock
  for (int i = 0; i < 4; i++) warm += streak(x + sway * 1.3, 1066. + 90. * float(i), 4. + y * 13.) * exp(-y * 2.6);
  warm += streak(x + sway * 1.3, boat, 4. + y * 16.) * smoothstep(.12, .2, y) * exp(-(y - .15) * 2.8) * 1.1;
  warm += streak(x + sway * 1.6, 1290., 50. + y * 60.) * smoothstep(.25, 1., y) * .55;   // the lamp on this side
  color += gas * warm * (.28 + glint * .8);
  color = mix(color, vec3(.50, .61, .54), exp(-y * 13.) * .55);                          // mist on the far side
  o = vec4(color, 1.);
}`

/** The Thames, mirroring whatever stands on the far bank, with a barge working its way along. */
export default function River() {
  const ref = useRef<HTMLCanvasElement>(null)
  const barge = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const shader = canvas && Shader.create(canvas, SOURCE, window.innerWidth < 768 ? 0.6 : 0.75)
    if (!shader) return
    const picture = document.createElement("canvas")
    picture.width = 1024
    picture.height = 364
    const pen = picture.getContext("2d")
    if (pen) {
      pen.scale(1024 / 1600, -364 / 570)
      pen.translate(0, -WATERLINE)
      for (const shape of SKYLINE_SHAPES) pen.fill(new Path2D(shape))
    }
    shader.picture(picture)

    const draw = (time: number) => {
      const boat = 1000 - ((time * 5) % 1200)
      if (barge.current) {
        const bob = Math.sin(time * 0.7) * 1.6
        barge.current.style.transform = `translate(${((boat - 60) / 130) * 100}%, ${bob}%) rotate(${Math.sin(time * 0.55) * 0.9}deg)`
      }
      shader.draw({ t: time * 0.6, w: carried(time), g: gust(time), boat })
    }
    const onResize = () => {
      shader.resize()
      draw(30)
    }
    window.addEventListener("resize", onResize)
    draw(30)
    const stop = prefersReducedMotion() ? () => {} : animateWhileVisible(canvas, (_, time) => draw(time))
    return () => {
      stop()
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <>
      <canvas ref={ref} aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[23.334%] w-full" />
      <svg ref={barge} viewBox="0 0 130 60" aria-hidden="true" className="absolute left-0 top-[74.2%] w-[8.125%] overflow-visible will-change-transform">
        <circle cx="60" cy="22" r="26" fill="url(#lantern-glow)" />
        <path d="M2 38h118l8-7-6 17c-2 5-6 7-12 7H18C10 55 5 48 2 38Z" fill="#0c1c1f" />
        <path d="M84 38V24h24v14Z" fill="#12282b" />
        <path d="M20 38c4-9 12-11 22-10 6-4 14-3 16 10Z" fill="#12282b" />
        <path d="M59 38V16h2v22Z" fill="#0c1c1f" />
        <path d="M57 18h6v8h-6Z" fill="#ffdf91" className="flicker" />
        <path d="M2 38h118" stroke="#5f8078" strokeOpacity="0.6" strokeWidth="1.2" />
        <defs>
          <radialGradient id="lantern-glow">
            <stop stopColor="#f5c65d" stopOpacity="0.5" />
            <stop offset="1" stopColor="#f5c65d" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </>
  )
}
