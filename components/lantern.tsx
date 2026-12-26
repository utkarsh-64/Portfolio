"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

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
    const inks = document.querySelectorAll<HTMLElement>(".invisible-ink")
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
        for (const note of inks) {
          const box = note.getBoundingClientRect()
          const away = Math.hypot(event.clientX - (box.left + box.width / 2), event.clientY - (box.top + box.height / 2))
          note.style.opacity = String(Math.max(0, Math.min(0.85, 1.25 - away / 300)))
        }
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

/** Lamplight on the evidence board, over the cards. Goes directly inside the board. */
export function BoardLamp() {
  const lamp = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const light = lamp.current
    const board = light?.closest<HTMLElement>(".cork")
    if (!light || !board) return
    let timer = 0
    let at = { x: 0, y: 0 }
    // A new position makes the browser look at every layer on the board again, so there are only a
    // few a second. The transition carries the light between them without any such work.
    const place = () => {
      timer ||= window.setTimeout(() => {
        timer = 0
        const box = board.getBoundingClientRect()
        light.style.transform = `translate(${at.x - box.left}px, ${at.y - box.top - board.clientTop}px)`
      }, 90)
    }
    const move = (event: PointerEvent) => {
      at = { x: event.clientX, y: event.clientY }
      place()
    }
    board.addEventListener("pointermove", move, { passive: true })
    window.addEventListener("scroll", place, { passive: true })
    return () => {
      window.clearTimeout(timer)
      board.removeEventListener("pointermove", move)
      window.removeEventListener("scroll", place)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[22] overflow-hidden">
      <div ref={lamp} className="board-lamp" />
    </div>
  )
}

/** A note that only shows when the lantern is held near it. */
export function InvisibleInk({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      aria-hidden="true"
      className={cn("invisible-ink pointer-events-none absolute hidden whitespace-pre font-display italic leading-snug text-gas opacity-0 xl:block", className)}
    >
      {children}
    </p>
  )
}
