"use client"

import { useEffect, useState } from "react"
import { deviceReducesMotion, motionChoice } from "@/lib/motion"

function choose(motion: "on" | "off") {
  try {
    localStorage.setItem("motion", motion)
  } catch {
    // Storage can be blocked; the choice then does not last
  }
  window.location.reload()
}

/**
 * Computers can be set to show fewer animations, often without their owner knowing. The site follows
 * that setting, and this note says so and lets the visitor decide.
 */
export function MotionNote() {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(deviceReducesMotion() && !motionChoice()), [])
  if (!open) return null

  return (
    <aside
      aria-label="Animations"
      className="on-paper fixed bottom-4 left-4 right-4 z-[95] bg-paper p-5 text-ink shadow-2xl sm:right-auto sm:max-w-sm"
    >
      <p className="font-display text-xl leading-tight">Most animations are switched off</p>
      <p className="mt-2 text-sm leading-relaxed">Your device is set to reduce motion, so this site keeps still.</p>
      <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold">
        <button type="button" onClick={() => choose("on")} className="bg-blood px-4 py-2.5 text-paper transition-colors hover:bg-ink">
          Turn animations on
        </button>
        <button type="button" onClick={() => choose("off")} className="px-2 py-2.5 underline underline-offset-4 hover:text-blood">
          Keep them off
        </button>
      </div>
    </aside>
  )
}

/** To change that choice later. Only there for visitors whose device reduces motion. */
export function MotionSwitch() {
  const [choice, setChoice] = useState<"on" | "off">()
  useEffect(() => setChoice(deviceReducesMotion() ? motionChoice() : undefined), [])
  if (!choice) return null
  return (
    <button type="button" onClick={() => choose(choice === "on" ? "off" : "on")} className="underline underline-offset-4 hover:text-gas">
      Turn animations {choice === "on" ? "off" : "on"}
    </button>
  )
}
