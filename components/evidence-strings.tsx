"use client"

import { type RefObject, useEffect, useRef } from "react"

/** How far each card has been dragged from its place, by project index. */
export type Offsets = Map<number, { x: number; y: number }>

// Pins sit this far below the top of their card. Cards turn around their pin, so it never moves.
export const PIN_Y = 12

type Pin = { x: number; y: number; row: number; slack: number }

/**
 * Red string between the pins on the evidence board, one length per row of cards. It hangs still:
 * the curve is worked out from where the pins are, and only changes while a card is dragged.
 */
export default function EvidenceStrings({
  listRef,
  offsets,
  redrawRef,
  activeCategory,
}: {
  listRef: RefObject<HTMLUListElement | null>
  offsets: Offsets
  redrawRef: RefObject<() => void>
  activeCategory: string
}) {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const list = listRef.current
    const svg = svgRef.current
    if (!list || !svg) return
    const paths = [...svg.querySelectorAll("path")]
    let pins: [number, Pin][] = []

    const draw = () => {
      let d = ""
      for (let i = 1; i < pins.length; i++) {
        const [from, a] = pins[i - 1]
        const [to, b] = pins[i]
        if (a.row !== b.row) continue // it would run straight across the card titles
        const ax = a.x + (offsets.get(from)?.x ?? 0)
        const ay = a.y + (offsets.get(from)?.y ?? 0)
        const bx = b.x + (offsets.get(to)?.x ?? 0)
        const by = b.y + (offsets.get(to)?.y ?? 0)
        // A string of fixed length sags less the further its ends are pulled apart
        const span = Math.hypot(bx - ax, by - ay)
        const sag = Math.min(110, Math.sqrt(Math.max(0, 0.375 * span * (b.slack - span))))
        d += `M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 + sag * 2} ${bx} ${by}`
      }
      for (const path of paths) path.setAttribute("d", d)
    }

    // Offsets, unlike bounding boxes, ignore every transform and scroll position
    const measure = () => {
      pins = []
      for (const slot of list.querySelectorAll<HTMLElement>("li")) {
        if (!slot.offsetParent) continue // filtered out on small screens
        const card = slot.firstElementChild as HTMLElement
        const previous = pins[pins.length - 1]?.[1]
        const pin = { x: slot.offsetLeft + slot.offsetWidth / 2, y: slot.offsetTop + parseFloat(getComputedStyle(slot).paddingTop) + PIN_Y, row: slot.offsetTop, slack: 0 }
        if (previous) pin.slack = Math.hypot(pin.x - previous.x, pin.y - previous.y) * 1.07
        pins.push([Number(card.dataset.card), pin])
      }
      draw()
    }

    redrawRef.current = draw
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [listRef, offsets, redrawRef, activeCategory])

  return (
    <svg ref={svgRef} aria-hidden="true" fill="none" strokeLinecap="round" className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible">
      <path stroke="#140802" strokeOpacity="0.35" strokeWidth="3" transform="translate(3 6)" />
      <path stroke="#b3201c" strokeWidth="2.6" />
      <path stroke="#ff9682" strokeOpacity="0.45" strokeWidth="0.8" />
    </svg>
  )
}
