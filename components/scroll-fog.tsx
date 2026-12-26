"use client"

import { useEffect, useRef } from "react"
import { Fluid, animateWhileVisible, prefersReducedMotion } from "@/lib/fluid"

const LINGER = 3500 // ms after the last scroll until the fog has gone and the simulation can sleep

/**
 * Fog that lies over each section as it comes up from the bottom of the screen, and parts as the
 * reader scrolls on into it. The pointer lights it and wipes it away. Nothing runs between scrolls.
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

        if (travelled > 0 && edge < 0.55) {
          // Coming into view: fog rolls in over the part that shows
          const puffs = Math.min(5, Math.ceil(travelled / 18))
          for (let i = 0; i < puffs; i++) {
            const x = Math.random()
            fluid.splat(x, Math.random() * edge, (Math.random() - 0.5) * 70, 12 + Math.random() * 22, [0.27, 0, 0], 0.022)
          }
        } else if (travelled > 0) {
          // Scrolled into: it parts to both sides
          const push = Math.min(90, 20 + travelled * 2)
          fluid.splat(0.36, 0.25 + Math.random() * 0.4, -push, 8, [0, 0, 0], 0.05)
          fluid.splat(0.64, 0.25 + Math.random() * 0.4, push, 8, [0, 0, 0], 0.05)
        }
        fluid.fadeDye(edge < 0.55 && travelled > 0 ? 0.35 : 1.3)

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
        if (performance.now() - lastScroll > LINGER) canvas.style.display = "none"
      })

      cleanUp = () => {
        stop()
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("pointermove", onMove)
        window.removeEventListener("resize", onResize)
      }
    }

    // Setting up takes a moment, so wait until the page has nothing better to do
    const wait = window.setTimeout(start, 1200)
    return () => {
      window.clearTimeout(wait)
      cleanUp()
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden h-full w-full" />
}
