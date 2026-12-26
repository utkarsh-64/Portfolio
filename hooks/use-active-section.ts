"use client"

import { useEffect, useState } from "react"
import { sections } from "@/lib/sections"

/** Index (into `sections`) of the section currently being read. */
export function useActiveSection() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const update = () => {
      const { scrollHeight } = document.documentElement
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= scrollHeight - 2
      if (atBottom) {
        setActive(sections.length - 1)
        return
      }

      // The last section whose top has passed the upper third of the screen
      const line = window.innerHeight / 3
      let current = 0
      sections.forEach(({ id }, index) => {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= line) current = index
      })
      setActive(current)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [])

  return active
}
