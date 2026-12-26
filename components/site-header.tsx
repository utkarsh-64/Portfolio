"use client"

import { useEffect, useState } from "react"
import { motion, useScroll } from "framer-motion"
import { Menu, Users, X } from "lucide-react"
import { Notebook } from "@/components/clues"
import { SHOW_LINE_UP } from "@/components/suspect-gate"
import { sections } from "@/lib/site"
import { cn } from "@/lib/utils"

export default function SiteHeader() {
  const [active, setActive] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const update = () => {
      let current = ""
      for (const { id } of sections) {
        const element = document.getElementById(id)
        if (element && element.getBoundingClientRect().top <= window.innerHeight / 3) current = id
      }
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

  const link = (id: string) =>
    cn("transition-colors hover:text-gas", active === id ? "text-gas underline decoration-1 underline-offset-8" : "text-foreground")

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-foreground/10 bg-night/90">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="font-display text-xl">
          Case No. 64
        </a>

        <nav aria-label="Sections" className="hidden lg:block">
          <ul className="flex gap-7 text-[0.95rem]">
            {sections.map(({ id, name }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? "location" : undefined} className={link(id)}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center">
          <Notebook />
          <button
            type="button"
            aria-label="Back to the line-up"
            title="Back to the line-up"
            onClick={() => window.dispatchEvent(new Event(SHOW_LINE_UP))}
            className="p-2.5 transition-colors hover:text-gas"
          >
            <Users className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2.5 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav aria-label="Sections" className="border-t border-foreground/10 bg-night lg:hidden">
          <ul className="grid grid-cols-2 px-4 py-3">
            {sections.map(({ id, name }) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setMenuOpen(false)} className={cn("block py-3 font-display text-xl", link(id))}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Red thread that grows as the page is read */}
      <motion.div aria-hidden="true" className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-blood" style={{ scaleX: scrollYProgress }} />
    </header>
  )
}
