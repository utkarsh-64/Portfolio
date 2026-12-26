"use client"

import { useEffect, useRef } from "react"
import { Download, Github, Linkedin, SkipBack, SkipForward } from "lucide-react"
import { useActiveSection } from "@/hooks/use-active-section"
import { links, sections } from "@/lib/sections"

const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight

/** "Now playing" bar: shows the current section and doubles as a page scrubber. */
export default function PlayerBar() {
  const active = useActiveSection()
  const scrubberRef = useRef<HTMLInputElement>(null)
  const { name, icon: Icon } = sections[active]

  useEffect(() => {
    const update = () => {
      const scrubber = scrubberRef.current
      if (!scrubber) return
      const max = maxScroll()
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0
      scrubber.value = String(progress)
      scrubber.style.setProperty("--progress", `${progress}%`)
    }

    update()
    window.addEventListener("scroll", update, { passive: true })
    // Expanding a row changes the page height without scrolling
    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    return () => {
      window.removeEventListener("scroll", update)
      observer.disconnect()
    }
  }, [])

  const skipTo = (index: number) => document.getElementById(sections[index].id)?.scrollIntoView()

  const iconButton =
    "flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40"

  return (
    <div
      role="group"
      aria-label="Page navigation"
      className="fixed inset-x-0 bottom-0 z-40 hidden h-20 grid-cols-[1fr_minmax(0,560px)_1fr] items-center gap-6 bg-black px-4 lg:grid"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-secondary">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <div>
          <p className="text-sm font-semibold">{name}</p>
          <p className="text-xs text-muted-foreground">Utkarsh Lakhani</p>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="flex gap-4">
          <button
            type="button"
            aria-label="Previous section"
            className={iconButton}
            disabled={active === 0}
            onClick={() => skipTo(active - 1)}
          >
            <SkipBack className="h-5 w-5 fill-current" />
          </button>
          <button
            type="button"
            aria-label="Next section"
            className={iconButton}
            disabled={active === sections.length - 1}
            onClick={() => skipTo(active + 1)}
          >
            <SkipForward className="h-5 w-5 fill-current" />
          </button>
        </div>
        <div className="flex w-full items-center gap-3 text-xs tabular-nums text-muted-foreground">
          <span>{active + 1}</span>
          <input
            ref={scrubberRef}
            type="range"
            min={0}
            max={100}
            step="any"
            defaultValue={0}
            aria-label="Page position"
            className="scrubber w-full"
            onChange={(event) =>
              window.scrollTo({ top: (Number(event.target.value) / 100) * maxScroll(), behavior: "instant" })
            }
          />
          <span>{sections.length}</span>
        </div>
      </div>

      <div className="flex justify-end gap-1">
        <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconButton}>
          <Github className="h-5 w-5" />
        </a>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconButton}>
          <Linkedin className="h-5 w-5" />
        </a>
        <a href={links.resume} download aria-label="Download resume" className={iconButton}>
          <Download className="h-5 w-5" />
        </a>
      </div>
    </div>
  )
}
