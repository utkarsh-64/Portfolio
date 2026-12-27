"use client"

import { useEffect, useRef } from "react"
import { lampPosition } from "@/components/london-scene"
import { Fluid, animateWhileVisible } from "@/lib/fluid"
import { prefersReducedMotion } from "@/lib/motion"
import { gust } from "@/lib/wind"

/** Simulated London fog, drifting down the street. */
export default function Fog() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const small = window.innerWidth < 768
    const fluid = Fluid.create(canvas, {
      mode: "fog",
      simSize: small ? 64 : 96,
      dyeSize: small ? 192 : 320,
      resolution: 0.5,
      velocityFade: 0.25,
      dyeFade: 0.11,
      swirl: 9,
      color: [0.6, 0.69, 0.62],
      light: { ...lampPosition(canvas.clientWidth, canvas.clientHeight), color: [0.97, 0.8, 0.44] },
    })
    if (!fluid) return // the painted mist underneath still shows

    // Start with a bank of fog already in the street
    for (let i = 0; i < 26; i++) {
      const thickness = 0.2 + Math.random() * 0.3
      fluid.splat(Math.random(), Math.random() * 0.42, (Math.random() - 0.3) * 60, (Math.random() - 0.5) * 24, [thickness, 0, 0], 0.02)
    }
    if (prefersReducedMotion()) {
      for (let i = 0; i < 40; i++) fluid.step(1 / 60)
      fluid.render()
      return
    }

    const onResize = () => {
      fluid.resize()
      fluid.moveLight(lampPosition(canvas.clientWidth, canvas.clientHeight))
    }
    window.addEventListener("resize", onResize)

    let nextPuff = 0
    const stop = animateWhileVisible(canvas, (dt, time) => {
      if (time > nextPuff) {
        nextPuff = time + 0.22
        const y = Math.random() * 0.36
        fluid.splat(Math.random() * 1.1 - 0.1, y, 30 + gust(time) * 120 + Math.random() * 30, Math.sin(time * 0.7 + y * 9) * 34, [0.11, 0, 0], 0.016)
      }
      fluid.step(dt)
      fluid.render()
    })

    return () => {
      stop()
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#8fa394]/15 to-transparent" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
