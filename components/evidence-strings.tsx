"use client"

import { type RefObject, useEffect, useRef } from "react"
import { animateWhileVisible, prefersReducedMotion } from "@/lib/fluid"

const POINTS = 16
const SLACK = 1.07

type Point = { x: number; y: number; px: number; py: number }

/**
 * Red string between the pins on the evidence board, simulated as ropes (Verlet integration).
 * The ropes follow cards as they are dragged and can be plucked with the pointer.
 */
export default function EvidenceStrings({ boardRef, paused }: { boardRef: RefObject<HTMLElement | null>; paused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(paused)
  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const canvas = canvasRef.current
    const board = boardRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !board || !ctx) return

    const still = prefersReducedMotion()
    const ropes = new Map<string, Point[]>()
    const pointer = { x: -999, y: -999, dx: 0, dy: 0 }
    const dpr = Math.min(window.devicePixelRatio, 1.5)
    let width = 0
    let height = 0
    let started = 0
    let previous = ""
    let calm = 0

    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      pointer.dx = x - pointer.x
      pointer.dy = y - pointer.y
      pointer.x = x
      pointer.y = y
    }
    board.addEventListener("pointermove", onMove, { passive: true })

    const frame = (_dt: number, time: number) => {
      if (pausedRef.current) return
      const box = canvas.getBoundingClientRect()
      if (box.width !== width || box.height !== height) {
        width = box.width
        height = box.height
        canvas.width = width * dpr
        canvas.height = height * dpr
      }

      // One string per row of cards
      const rows = new Map<number, HTMLElement[]>()
      for (const pin of board.querySelectorAll<HTMLElement>("[data-pin]")) {
        const slot = pin.closest("li")
        if (slot?.offsetParent) rows.set(slot.offsetTop, [...(rows.get(slot.offsetTop) ?? []), pin])
      }
      const pins = [...rows.values()].flatMap((row, index) =>
        row.map((pin) => {
          const p = pin.getBoundingClientRect()
          return { id: pin.dataset.pin!, row: index, x: p.left + p.width / 2 - box.left, y: p.top + p.height / 2 - box.top }
        }),
      )
      started ||= time
      const drawn = still ? 1 : Math.min(1, (time - started) / 1.8)

      // Redrawing a canvas this size is costly, so once the string hangs still, leave it alone
      const layout = `${width},${height};${pins.map((p) => `${p.id},${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(";")}`
      const plucked = Math.abs(pointer.dx) + Math.abs(pointer.dy) > 0.5
      if (layout !== previous || plucked || drawn < 1) calm = 0
      previous = layout
      if (calm > 20) return
      let motion = 0

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.lineCap = "round"
      ctx.lineJoin = "round"

      const live = new Set<string>()
      for (let i = 1; i < pins.length; i++) {
        const a = pins[i - 1]
        const b = pins[i]
        if (a.row !== b.row) continue // it would run straight across the card titles
        const key = `${a.id}>${b.id}`
        live.add(key)
        let rope = ropes.get(key)
        if (!rope) {
          rope = Array.from({ length: POINTS }, (_, n) => {
            const t = n / (POINTS - 1)
            const x = a.x + (b.x - a.x) * t
            const y = a.y + (b.y - a.y) * t
            return { x, y, px: x, py: y }
          })
          ropes.set(key, rope)
        }

        for (const p of rope) {
          const vx = (p.x - p.px) * 0.97
          const vy = (p.y - p.py) * 0.97
          p.px = p.x
          p.py = p.y
          p.x += vx
          p.y += vy + 0.35
          motion = Math.max(motion, Math.abs(vx), Math.abs(vy))
          const near = Math.hypot(p.x - pointer.x, p.y - pointer.y)
          if (!still && near < 34) {
            const pull = (1 - near / 34) * 0.55
            p.x += Math.max(-18, Math.min(18, pointer.dx)) * pull
            p.y += Math.max(-18, Math.min(18, pointer.dy)) * pull
          }
        }
        const rest = (Math.hypot(b.x - a.x, b.y - a.y) * SLACK) / (POINTS - 1)
        for (let pass = 0; pass < (still ? 60 : 8); pass++) {
          rope[0].x = a.x
          rope[0].y = a.y
          rope[POINTS - 1].x = b.x
          rope[POINTS - 1].y = b.y
          for (let n = 1; n < POINTS; n++) {
            const p = rope[n - 1]
            const q = rope[n]
            const dx = q.x - p.x
            const dy = q.y - p.y
            const d = Math.hypot(dx, dy) || 1
            const push = ((d - rest) / d) * 0.5
            p.x += dx * push
            p.y += dy * push
            q.x -= dx * push
            q.y -= dy * push
          }
        }
        rope[0].x = a.x
        rope[0].y = a.y
        rope[POINTS - 1].x = b.x
        rope[POINTS - 1].y = b.y

        // The string is wound from pin to pin when the board first appears
        const shown = Math.max(0, Math.min(1, drawn * (pins.length - 1) - (i - 1)))
        if (shown === 0) continue
        const path = new Path2D()
        const last = shown * (POINTS - 1)
        path.moveTo(rope[0].x, rope[0].y)
        for (let n = 1; n <= last; n++) path.lineTo(rope[n].x, rope[n].y)
        ctx.save()
        ctx.translate(3, 6)
        ctx.strokeStyle = "rgba(20, 8, 2, 0.35)"
        ctx.lineWidth = 3
        ctx.stroke(path)
        ctx.restore()
        ctx.strokeStyle = "#b3201c"
        ctx.lineWidth = 2.6
        ctx.stroke(path)
        ctx.strokeStyle = "rgba(255, 150, 130, 0.45)"
        ctx.lineWidth = 0.8
        ctx.stroke(path)
      }
      for (const key of ropes.keys()) if (!live.has(key)) ropes.delete(key)
      calm = motion < 0.05 || still ? calm + 1 : 0
      pointer.dx *= 0.6
      pointer.dy *= 0.6
    }

    const stop = animateWhileVisible(canvas, frame)
    return () => {
      stop()
      board.removeEventListener("pointermove", onMove)
    }
  }, [boardRef])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 h-full w-full" />
}
