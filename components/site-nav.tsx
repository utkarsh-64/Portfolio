"use client"

import { useEffect, useRef } from "react"
import { useActiveSection } from "@/hooks/use-active-section"
import { sections } from "@/lib/sections"
import { cn } from "@/lib/utils"

export default function SiteNav() {
  const active = useActiveSection()
  const chipsRef = useRef<HTMLUListElement>(null)

  // Keep the active chip in view on small screens
  useEffect(() => {
    const list = chipsRef.current
    const chip = list?.children[active] as HTMLElement | undefined
    if (list && chip) {
      list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.clientWidth) / 2, behavior: "smooth" })
    }
  }, [active])

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed bottom-[88px] left-2 top-2 hidden w-[272px] flex-col overflow-y-auto rounded-lg bg-background p-3 lg:flex">
        <a href="#home" className="mb-4 rounded-md px-3 py-3">
          <span className="block text-lg font-bold leading-tight">Utkarsh Lakhani</span>
          <span className="text-sm text-muted-foreground">Portfolio</span>
        </a>
        <nav aria-label="Sections">
          <ul className="space-y-1">
            {sections.map(({ id, name, icon: Icon }, index) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === index ? "location" : undefined}
                  className={cn(
                    "flex items-center gap-4 rounded-md px-3 py-2.5 font-semibold transition-colors",
                    active === index ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className={cn("h-5 w-5 shrink-0", active === index && "text-primary")} />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Mobile chips */}
      <nav aria-label="Sections" className="sticky top-0 z-40 bg-background lg:hidden">
        <ul ref={chipsRef} className="no-scrollbar relative flex gap-2 overflow-x-auto px-4 py-3">
          {sections.map(({ id, name }, index) => (
            <li key={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={active === index ? "location" : undefined}
                className={cn(
                  "block rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active === index ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground",
                )}
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
