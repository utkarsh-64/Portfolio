"use client"

import { useEffect, useRef } from "react"

const REACH = 420 // radius of the glow

/**
 * A lantern that follows the pointer and picks out the wallpaper on the dark parts of the page.
 * The pool of light slides over the page, and the wallpaper slides back by the same amount so it
 * seems to stay put. Moving layers is free; moving a gradient would repaint the whole screen.
 */
export default function Lantern() {
  const root = useRef<HTMLDivElement>(null)
  const glow = useRef<HTMLDivElement>(null)
  const pool = useRef<HTMLDivElement>(null)
  const wallpaper = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const board = document.querySelector(".cork")
    let frame = 0
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        // The evidence board hides the light completely, so leave it out there
        const cover = board?.getBoundingClientRect()
        const covered =
          !!cover &&
          cover.top <= Math.max(0, event.clientY - REACH) &&
          cover.bottom >= Math.min(window.innerHeight, event.clientY + REACH)
        if (root.current) root.current.style.display = covered ? "none" : ""
        if (covered) return

        const to = `translate(${event.clientX}px, ${event.clientY}px)`
        if (glow.current) glow.current.style.transform = to
        if (pool.current) pool.current.style.transform = to
        if (wallpaper.current) wallpaper.current.style.transform = `translate(${-event.clientX}px, ${-event.clientY}px)`
      })
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
    }
  }, [])

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div ref={glow} className="lantern-glow" />
      <div ref={pool} className="lantern-pool">
        <div ref={wallpaper} className="lantern-wallpaper" />
      </div>
    </div>
  )
}
