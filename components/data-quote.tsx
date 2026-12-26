"use client"

import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { cn } from "@/lib/utils"

const quote = "Data! Data! Data! I can’t make bricks without clay.".split(" ")

function Word({ word, index, progress, big }: { word: string; index: number; progress: MotionValue<number>; big: boolean }) {
  const start = 0.08 + (index / quote.length) * 0.62
  const opacity = useTransform(progress, [start, start + 0.08], [0.14, 1])
  return (
    <motion.span style={{ opacity }} className={cn("inline-block", big && "text-gas")}>
      {word}
    </motion.span>
  )
}

/** Holmes on data science. The words come to light as the page is scrolled. */
export default function DataQuote() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })

  return (
    <section ref={ref} aria-label="A word from Sherlock Holmes" className={cn("relative", still ? "py-32" : "h-[210svh]")}>
      <figure
        className={cn(
          "mx-auto flex max-w-6xl flex-col justify-center px-4 sm:px-6",
          !still && "sticky top-0 h-svh",
        )}
      >
        <blockquote className="flex flex-wrap gap-x-[0.28em] font-display text-[clamp(2.8rem,9vw,8rem)] leading-[1.02]">
          {quote.map((word, index) =>
            still ? (
              <span key={index}>{word}</span>
            ) : (
              <Word key={index} word={word} index={index} progress={scrollYProgress} big={index < 3} />
            ),
          )}
        </blockquote>
        <figcaption className="mt-8 text-muted-foreground">
          Sherlock Holmes, <cite>The Adventure of the Copper Beeches</cite>
        </figcaption>
      </figure>
    </section>
  )
}
