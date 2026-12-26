"use client"

import { useEffect, useRef } from "react"
import { prefersReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

/**
 * A bank of fog lying over the section that follows. It slowly draws apart and reveals the section once
 * that fills half of the screen, or as soon as the reader stops scrolling with part of it in view. It
 * closes again when the section has gone back below the screen. Goes directly before a section, takes
 * no space.
 */
export default function FogBank({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bank = ref.current
    // Without this effect there is no fog, so it can never be left hanging over the text
    if (!bank || prefersReducedMotion()) return
    let rest = 0
    const part = () => {
      window.clearTimeout(rest)
      bank.dataset.fog = "parting"
    }
    const check = () => {
      const { top } = bank.getBoundingClientRect()
      const height = window.innerHeight
      if (top >= height - 1) {
        window.clearTimeout(rest)
        if (bank.dataset.fog !== "waiting") bank.dataset.fog = "waiting"
      } else if (bank.dataset.fog === "waiting") {
        window.clearTimeout(rest)
        if (top < height * 0.5) part()
        else if (top < height * 0.92) rest = window.setTimeout(part, 450)
      }
    }
    const done = (event: TransitionEvent) => {
      if (event.propertyName === "transform" && event.target === bank.firstElementChild) bank.dataset.fog = "gone"
    }
    check()
    window.addEventListener("scroll", check, { passive: true })
    bank.addEventListener("transitionend", done)
    return () => {
      window.clearTimeout(rest)
      window.removeEventListener("scroll", check)
      bank.removeEventListener("transitionend", done)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className={cn("fog-bank", className)}>
      <div />
      <div />
      <div />
    </div>
  )
}
