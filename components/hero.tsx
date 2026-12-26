"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useReducedMotion } from "@/lib/motion"
import { Download } from "lucide-react"
import Fog from "@/components/fog"
import { BakerStreetWindow, Rooftops, Sky, Skyline, Stage, Street } from "@/components/london-scene"
import { links } from "@/lib/site"

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })

  // Distant layers fall behind as the street slides up and away
  const depth = still ? 0 : 1
  const sky = useTransform(scrollYProgress, [0, 1], ["0%", `${42 * depth}%`])
  const skyline = useTransform(scrollYProgress, [0, 1], ["0%", `${30 * depth}%`])
  const rooftops = useTransform(scrollYProgress, [0, 1], ["0%", `${16 * depth}%`])
  const street = useTransform(scrollYProgress, [0, 1], [1, 1 + 0.18 * depth])
  const title = useTransform(scrollYProgress, [0, 1], ["0%", `${55 * depth}%`])

  return (
    <section ref={ref} id="home" aria-labelledby="home-title" className="relative h-svh min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: sky, willChange: "transform" }}>
        <Stage>
          <Sky />
        </Stage>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ y: skyline, willChange: "transform" }}>
        <Stage>
          <Skyline />
        </Stage>
      </motion.div>
      <motion.div className="absolute inset-0" style={{ y: rooftops, willChange: "transform" }}>
        <Stage>
          <Rooftops />
          <BakerStreetWindow />
        </Stage>
      </motion.div>
      <Fog />
      <motion.div className="pointer-events-none absolute inset-0 origin-[80%_60%]" style={{ scale: street, willChange: "transform" }}>
        <Stage>
          <Street />
        </Stage>
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night/80 via-night/40 to-transparent lg:via-night/25" />

      <motion.div
        style={{ y: title, willChange: "transform" }}
        className="pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-24 pt-14 sm:px-6"
      >
        <p className="font-type text-gas sm:text-lg">The curious case of</p>
        <h1 id="home-title" className="mt-2 font-display text-[clamp(3.6rem,11.5vw,10rem)] leading-[0.86] tracking-[-0.02em]">
          Utkarsh
          <br />
          Lakhani
        </h1>
        <p className="mt-6 max-w-[13.5rem] text-lg sm:max-w-md sm:text-xl">Data science &amp; AI/ML. Observing what the data only hints at.</p>
        <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a href="#projects" className="bg-gas px-7 py-3.5 font-bold text-ink transition-colors hover:bg-foreground">
            Open the case files
          </a>
          <a
            href={links.resume}
            download
            className="flex items-center gap-2 font-bold underline decoration-1 underline-offset-8 transition-colors hover:text-gas"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-night to-transparent" />
    </section>
  )
}
