"use client"

import type React from "react"
import { useRef } from "react"
import { type MotionValue, motion, useScroll, useSpring, useTransform } from "framer-motion"
import { Download } from "lucide-react"
import Clouds from "@/components/clouds"
import Fog from "@/components/fog"
import { BakerStreetWindow, Rooftops, Sky, Skyline, Stage, Street } from "@/components/london-scene"
import River from "@/components/river"
import StudyWindow from "@/components/study-window"
import WindBlown, { Flag } from "@/components/wind-blown"
import { links } from "@/lib/site"

/** One plane of the scene. The nearer it is, the larger it starts out before the camera draws back. */
function Plane({ camera, from, children }: { camera: MotionValue<number>; from: number; children: React.ReactNode }) {
  const scale = useTransform(camera, (far) => from ** (1 - far))
  return (
    <motion.div className="camera pointer-events-none absolute inset-0 origin-[62%_92%] lg:origin-[74%_92%]" style={{ scale, willChange: "transform" }}>
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  // The scene stays in place for part of the scroll (see .pullback) while the camera draws back.
  // With reduced motion, globals.css holds everything marked .camera at its final position.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const camera = useSpring(scrollYProgress, { stiffness: 140, damping: 32, restDelta: 0.0005 })
  const words = useTransform(camera, (far) => Math.min(1, Math.max(0, (0.8 - far) / 0.35)))
  const reading = useTransform(words, (shown) => (shown > 0.02 ? "visible" : "hidden"))
  const recede = useTransform(camera, (far) => 1 - far * 0.2)
  const room = useTransform(camera, (far) => (far > 0.01 ? "visible" : "hidden"))

  return (
    <section ref={ref} id="home" aria-labelledby="home-title" className="pullback relative">
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden">
        <Plane camera={camera} from={1.05}>
          <Stage>
            <Sky />
            <Clouds />
          </Stage>
        </Plane>
        <Plane camera={camera} from={1.14}>
          <Stage>
            <Skyline />
            <Flag />
            <River />
          </Stage>
        </Plane>
        <Plane camera={camera} from={1.28}>
          <Stage>
            <Rooftops />
            <BakerStreetWindow />
          </Stage>
        </Plane>
        <Plane camera={camera} from={1.42}>
          <Fog />
          <Stage>
            <Street />
            <WindBlown />
          </Stage>
        </Plane>

        <motion.div
          style={{ opacity: words }}
          className="camera pointer-events-none absolute inset-0 bg-gradient-to-r from-night/80 via-night/40 to-transparent lg:via-night/25"
        />

        <motion.div
          style={{ scale: recede, opacity: words, visibility: reading, willChange: "transform" }}
          className="camera pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-center px-4 pb-24 pt-14 sm:px-6"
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
        <Room camera={camera} visibility={room} />
      </div>
    </section>
  )
}

function Room({ camera, visibility }: { camera: MotionValue<number>; visibility: MotionValue<"visible" | "hidden"> }) {
  const scale = useTransform(camera, (far) => 2.1 ** (1 - far))
  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ scale, visibility, willChange: "transform" }}>
      <StudyWindow />
    </motion.div>
  )
}
