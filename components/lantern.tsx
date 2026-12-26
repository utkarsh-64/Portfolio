"use client"

import { useEffect, useRef } from "react"

/** A lantern that follows the pointer and picks out the wallpaper on the dark parts of the page. */
export default function Lantern() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let frame = 0
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty("--x", `${event.clientX}px`)
        ref.current?.style.setProperty("--y", `${event.clientY}px`)
      })
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0">
      <div className="lantern-glow absolute inset-0" />
      <div className="lantern absolute inset-0" />
    </div>
  )
}
