import { useSyncExternalStore } from "react"

const query = "(prefers-reduced-motion: reduce)"

/** The visitor's own choice on this site, which goes before the setting of their device. Set in layout.tsx. */
export const motionChoice = () => document.documentElement.dataset.motion as "on" | "off" | undefined

export const deviceReducesMotion = () => window.matchMedia(query).matches

export const prefersReducedMotion = () => deviceReducesMotion() && motionChoice() !== "on"

const subscribe = (update: () => void) => {
  const media = window.matchMedia(query)
  media.addEventListener("change", update)
  return () => media.removeEventListener("change", update)
}

export const useReducedMotion = () => useSyncExternalStore(subscribe, prefersReducedMotion, () => false)
