"use client"

import { useEffect, useRef } from "react"
import { prefersReducedMotion } from "@/lib/motion"

const PRINTS = 14
const STEP = 58 // px of pointer travel between two prints

/** Someone walks after the pointer: footprints appear behind it and fade. Fills its parent. */
export default function Footprints() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const floor = ref.current
    const area = floor?.parentElement
    if (!floor || !area || prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return
    const prints = [...floor.children] as SVGElement[]
    let last: { x: number; y: number } | null = null
    let count = 0

    const onMove = (event: PointerEvent) => {
      const box = floor.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      if (!last) last = { x, y }
      const dx = x - last.x
      const dy = y - last.y
      const distance = Math.hypot(dx, dy)
      if (distance < STEP) return
      const side = count % 2 ? 13 : -13
      const px = x - (dy / distance) * side
      const py = y + (dx / distance) * side
      const print = prints[count++ % PRINTS]
      print.style.transform = `translate(${px}px, ${py}px) rotate(${Math.atan2(dy, dx) + Math.PI / 2}rad)`
      print.animate({ opacity: [0, 0.5, 0.4, 0] }, { duration: 2400, easing: "ease-out" })
      last = { x, y }
    }
    const onLeave = () => {
      last = null
    }
    area.addEventListener("pointermove", onMove, { passive: true })
    area.addEventListener("pointerleave", onLeave)
    return () => {
      area.removeEventListener("pointermove", onMove)
      area.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {Array.from({ length: PRINTS }, (_, i) => (
        <svg key={i} viewBox="0 0 30 70" className="absolute -left-2 -top-5 h-10 w-[17px] fill-gas opacity-0">
          <path d="M15 2c9 0 13 9 12 20-1 9-3 14-4 21H8C7 36 4 31 3 22 2 11 6 2 15 2ZM8 48h14c1 12-1 20-7 20S7 60 8 48Z" />
        </svg>
      ))}
    </div>
  )
}
