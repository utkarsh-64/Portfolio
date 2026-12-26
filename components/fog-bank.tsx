"use client"

import { useEffect, useRef } from "react"
import { prefersReducedMotion } from "@/lib/motion"

/**
 * A bank of fog lying over the section that follows. When that section has come far enough into view
 * the fog slowly draws apart and reveals it, once. Goes directly before a section, takes no space.
 */
export default function FogBank() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bank = ref.current
    // Without this effect there is no fog, so it can never be left hanging over the text
    if (!bank || prefersReducedMotion() || bank.getBoundingClientRect().top < window.innerHeight) return
    bank.dataset.fog = "waiting"

    const observer = new IntersectionObserver(
      ([entry]) => {
        // A jump down the page can skip straight past it
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        observer.disconnect()
        bank.dataset.fog = "parting"
      },
      { rootMargin: "0px 0px -30% 0px" },
    )
    observer.observe(bank)
    const done = (event: TransitionEvent) => {
      if (event.propertyName === "transform" && event.target === bank.firstElementChild) delete bank.dataset.fog
    }
    bank.addEventListener("transitionend", done)
    return () => {
      observer.disconnect()
      bank.removeEventListener("transitionend", done)
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="fog-bank">
      <div />
      <div />
      <div />
    </div>
  )
}
