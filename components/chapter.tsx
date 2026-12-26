import type React from "react"
import { InvisibleInk } from "@/components/lantern"
import { cn } from "@/lib/utils"

/** Shared section wrapper: consistent spacing and heading. */
export function Chapter({
  id,
  title,
  intro,
  note,
  backdrop,
  className,
  children,
}: {
  id: string
  title: string
  intro?: React.ReactNode
  /** Written in invisible ink beside the heading */
  note?: string
  backdrop?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative isolate py-20 sm:py-28", className)}>
      {backdrop}
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        {note && <InvisibleInk className="right-6 top-2 text-3xl">{note}</InvisibleInk>}
        <h2 id={`${id}-title`} className="max-w-4xl text-balance font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-xl text-lg opacity-80">{intro}</p>}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
