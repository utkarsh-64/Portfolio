"use client"

import { useRef, useState } from "react"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"
import { useReducedMotion } from "@/lib/motion"

// The first ending is Conan Doyle's, the rest are ours
const endings = [
  "bricks without clay.",
  "models without data.",
  "forecasts without history.",
  "deductions without evidence.",
]

/** Holmes on data science. The ending of the line rolls over as the page scrolls past. */
export default function DataQuote() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const [current, setCurrent] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })

  // Turn while the band crosses the middle of the screen, so every ending is seen
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const turn = Math.floor(((progress - 0.3) / 0.4) * endings.length)
    setCurrent(Math.max(0, Math.min(endings.length - 1, turn)))
  })

  return (
    <section ref={ref} aria-label="A word from Sherlock Holmes" className="out-of-night relative py-16 sm:py-20">
      <figure className="mx-auto max-w-7xl px-4 sm:px-6">
        <blockquote className="font-display text-[clamp(1.75rem,5.4vw,4.5rem)] leading-[1.15]">
          <p className="sr-only">Data! Data! Data! I can’t make {endings[0]}</p>
          <div aria-hidden="true">
            <span className="text-gas">Data! Data! Data!</span> I can’t make
            <div className="h-[1.3em] overflow-hidden [mask-image:linear-gradient(transparent,#000_18%,#000_86%,transparent)]">
              <motion.div
                initial={false}
                animate={{ y: `${(-100 * current) / endings.length}%` }}
                transition={still ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 22 }}
              >
                {endings.map((ending) => (
                  <div key={ending} className="h-[1.3em] whitespace-nowrap leading-[1.3]">
                    {ending}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </blockquote>
        <figcaption className="mt-4 text-muted-foreground">
          After Sherlock Holmes in <cite>The Adventure of the Copper Beeches</cite>
        </figcaption>
      </figure>
    </section>
  )
}
