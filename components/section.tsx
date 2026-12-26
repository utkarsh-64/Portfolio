import type React from "react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

/** Shared wrapper so every section gets the same spacing and heading. */
export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-12">
      <h2 id={`${id}-title`} className="text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** Flat coloured square with an icon, standing in for cover art. */
export function Cover({ icon: Icon, color, className }: { icon: LucideIcon; color: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded", className)}
      style={{ backgroundColor: color }}
    >
      <Icon className="h-[45%] w-[45%] text-white" />
    </div>
  )
}

/** Animates open and closed; closed content is hidden from keyboard and screen readers. */
export function Collapse({ id, open, children }: { id: string; open: boolean; children: React.ReactNode }) {
  return (
    <div
      id={id}
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-200",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}

export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium">{children}</span>
}
