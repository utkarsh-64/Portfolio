import type React from "react"
import { cn } from "@/lib/utils"

/** Shared section wrapper: consistent spacing and heading. */
export function Chapter({
  id,
  title,
  intro,
  className,
  children,
}: {
  id: string
  title: string
  intro?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 id={`${id}-title`} className="max-w-4xl text-balance font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02]">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-xl text-lg opacity-80">{intro}</p>}
        <div className="mt-10 sm:mt-14">{children}</div>
      </div>
    </section>
  )
}
