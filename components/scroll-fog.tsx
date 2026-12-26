"use client"

import { useEffect, useRef } from "react"
import { Fluid, animateWhileVisible, prefersReducedMotion } from "@/lib/fluid"

const LINGER = 7500 // ms after the last scroll until the fog has gone and the simulation can sleep
const PUFF = 0.022 // size of one puff

/**
 * Fog that hangs along the bottom of the screen while the reader scrolls down, so the page comes up out
 * of it. Every new section brings a thick bank, which parts as the reader scrolls on into it. The
 * pointer lights the fog and wipes it away. It clears when the scrolling stops, and then nothing runs.
 */
export default function ScrollFog() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || prefersReducedMotion()) return
    let cleanUp = () => {}

    const start = () => {
      const small = window.innerWidth < 768
      const light = { x: 0.5, y: 0.5, color: [0.97, 0.8, 0.44] as [number, number, number] }
      canvas.style.display = "block" // it needs a size
      const fluid = Fluid.create(canvas, {
        mode: "fog",
        simSize: small ? 48 : 64,
        dyeSize: small ? 128 : 224,
        resolution: 0.3,
        velocityFade: 0.7,
        swirl: 8,
        color: [0.66, 0.74, 0.68],
        light,
      })
      if (fluid) {
        // A first run now, while the page is idle, saves a hitch at the first scroll
        fluid.splat(0.5, 0.5, 0, 0, [0.0001, 0, 0])
        fluid.step(1 / 60)
        fluid.render()
      }
      canvas.style.display = "none"
      if (!fluid) return

      // The first section has fog of its own
      const sections = [...document.querySelectorAll("main > section")].slice(1)
      let scrolled = window.scrollY
      let lastScroll = 0
      let owed = 0 // puffs of fog still to come
      let moves: [number, number][] = []
      let pointer: { x: number; y: number } | null = null

      const onScroll = () => {
        if (window.scrollY > scrolled || canvas.style.display === "block") lastScroll = performance.now()
        if (window.scrollY > scrolled) canvas.style.display = "block"
        else if (canvas.style.display === "none") scrolled = window.scrollY
      }
      const onMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return
        moves.push([event.clientX, event.clientY])
        if (moves.length > 4) moves.shift()
      }
      const onResize = () => fluid.resize()
      window.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("pointermove", onMove, { passive: true })
      window.addEventListener("resize", onResize)

      const stop = animateWhileVisible(canvas, (dt) => {
        const height = window.innerHeight
        const travelled = window.scrollY - scrolled
        scrolled = window.scrollY

        // How far up the screen the newest section has come: 0 at the bottom, 1 at the top
        let edge = 2
        for (const section of sections) {
          const { top } = section.getBoundingClientRect()
          if (top > 0 && top < height) edge = 1 - top / height
        }

        const arriving = edge < 0.6
        if (travelled > 0) {
          // The amount follows the distance, not the number of frames, so that it is as thick for a
          // quick flick of the wheel as for a slow scroll
          owed = Math.min(20, owed + (travelled / height) * (arriving ? 27 : 9))
          const puffs = Math.min(6, Math.floor(owed))
          const thickness = puffs ? 0.55 * Math.min(2, owed / puffs) : 0
          const top = arriving ? Math.max(0.3, edge + 0.08) : 0.3
          for (let i = 0; i < puffs; i++) {
            const drift = (Math.random() - 0.5) * 60
            fluid.splat(Math.random() * 1.1 - 0.05, Math.random() * top - 0.04, drift, 10 + Math.random() * 20, [thickness, 0, 0], PUFF)
          }
          if (puffs) owed = Math.max(0, owed - puffs * 2)
          if (!arriving && edge < 1.5) {
            // Scrolled into: the bank parts to both sides
            const push = Math.min(80, 20 + travelled)
            const y = 0.45 + Math.random() * 0.4
            fluid.splat(0.38, y, -push, 6, [0, 0, 0], 0.05)
            fluid.splat(0.62, y, push, 6, [0, 0, 0], 0.05)
          }
        }
        const idle = performance.now() - lastScroll
        fluid.fadeDye(idle < 250 ? 0.4 : idle < 4500 ? 0.8 : 1.5)

        for (const [clientX, clientY] of moves) {
          const x = clientX / window.innerWidth
          const y = 1 - clientY / height
          if (pointer) fluid.splat(x, y, (x - pointer.x) * 2600, (y - pointer.y) * 2600, [-0.16, 0, 0], 0.006)
          pointer = { x, y }
          fluid.moveLight(pointer)
        }
        moves = []

        fluid.step(dt)
        fluid.render()
        if (idle > LINGER) canvas.style.display = "none"
      })

      cleanUp = () => {
        stop()
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("pointermove", onMove)
        window.removeEventListener("resize", onResize)
      }
    }

    // Setting up takes a moment, so wait until the page has nothing better to do
    const wait = window.setTimeout(start, 400)
    return () => {
      window.clearTimeout(wait)
      cleanUp()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden h-full w-full" />
}
