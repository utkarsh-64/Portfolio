"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Chapter } from "@/components/chapter"
import { Clue } from "@/components/clues"
import { Fluid, animateWhileVisible } from "@/lib/fluid"
import { prefersReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

type Rgb = [number, number, number]

const skillCategories: { name: string; color: string; pigment: Rgb; skills: string[] }[] = [
  { name: "Languages", color: "#e0a52e", pigment: [0.1, 0.5, 1.7], skills: ["Python", "SQL"] },
  {
    name: "Libraries",
    color: "#b5342b",
    pigment: [0.3, 1.7, 1.6],
    skills: [
      "scikit-learn",
      "Pandas",
      "NumPy",
      "statsmodels",
      "TensorFlow",
      "Matplotlib",
      "Plotly",
      "PySpark",
      "Flask",
      "BeautifulSoup",
    ],
  },
  {
    name: "Tools",
    color: "#2f8f83",
    pigment: [1.7, 0.4, 0.6],
    skills: ["GitHub", "MySQL", "Power BI", "Excel", "VectorDBs (Pinecone)"],
  },
  {
    name: "Platforms",
    color: "#3f6fb0",
    pigment: [1.6, 0.9, 0.2],
    skills: ["Windows", "Linux", "GCP", "Streamlit Cloud"],
  },
  {
    name: "Certifications",
    color: "#7f9a35",
    pigment: [0.9, 0.3, 1.8],
    skills: ["SQL Advanced (HackerRank)", "Accenture Data Analytics (Forage)", "OCI (Foundation)", "NCA (Foundation)"],
  },
  {
    name: "Soft Skills",
    color: "#8a4a86",
    pigment: [0.7, 1.6, 0.6],
    skills: ["Problem Solving", "Cross-functional Collaboration", "Communication & Presentation", "Attention to Detail"],
  },
]

function Flask({ register }: { register: (pour: (pigment: Rgb) => void) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const fluid = Fluid.create(canvas, {
      mode: "liquid",
      simSize: 96,
      dyeSize: 384,
      resolution: Math.min(window.devicePixelRatio, 1.5),
      velocityFade: 0.5,
      dyeFade: 0.035,
      swirl: 16,
      color: [0.87, 0.92, 0.84],
    })
    if (!fluid) return
    const still = prefersReducedMotion()

    // Something is already brewing
    fluid.splat(0.4, 0.3, 260, 200, [0.3, 1.3, 1.2], 0.012)
    fluid.splat(0.62, 0.4, -240, -120, [0.1, 0.4, 1.3], 0.014)

    const drops: { pigment: Rgb; left: number }[] = []
    const splash = (pigment: Rgb) => {
      const x = 0.5 + (Math.random() - 0.5) * 0.08
      fluid.splat(x, 0.9, (Math.random() - 0.5) * 260, -620, pigment.map((v) => v * 0.42) as Rgb, 0.0035)
    }
    register((pigment) => {
      if (still) {
        for (let i = 0; i < 90; i++) {
          if (i < 14) splash(pigment)
          fluid.step(1 / 60)
        }
        fluid.render()
      } else {
        drops.push({ pigment, left: 26 })
      }
    })
    if (still) {
      for (let i = 0; i < 60; i++) fluid.step(1 / 60)
      fluid.render()
      return
    }

    let last: { x: number; y: number } | null = null
    const onMove = (event: PointerEvent) => {
      const box = canvas.getBoundingClientRect()
      const x = (event.clientX - box.left) / box.width
      const y = 1 - (event.clientY - box.top) / box.height
      if (last) fluid.splat(x, y, (x - last.x) * 6000, (y - last.y) * 6000, [0, 0, 0], 0.003)
      last = { x, y }
    }
    const onLeave = () => {
      last = null
    }
    const onResize = () => fluid.resize()
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerleave", onLeave)
    window.addEventListener("resize", onResize)

    const stop = animateWhileVisible(canvas, (dt, time) => {
      const drop = drops[0]
      if (drop) {
        splash(drop.pigment)
        if (--drop.left <= 0) drops.shift()
      }
      // Heat from the burner keeps it turning over
      fluid.splat(0.5 + Math.sin(time * 0.6) * 0.25, 0.08, Math.sin(time * 1.7) * 14, 26, [0, 0, 0], 0.01)
      fluid.step(dt)
      fluid.render()
    })
    return () => {
      stop()
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("resize", onResize)
    }
  }, [register])

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-[24rem]">
      {/* Liquid, clipped to the bulb */}
      <div className="absolute inset-x-[5%] bottom-[3%] aspect-square overflow-hidden rounded-full bg-[#c9d6c4]/10">
        <div className="absolute inset-x-0 bottom-0 h-[72%] bg-[#c08a5a]">
          <canvas ref={canvasRef} className="h-full w-full touch-pan-y" />
        </div>
      </div>
      <svg viewBox="0 0 400 500" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <path
          d="M160 30v106C84 154 20 222 20 305a180 180 0 0 0 360 0c0-83-64-151-140-169V30"
          fill="none"
          stroke="#dfe9dc"
          strokeOpacity="0.75"
          strokeWidth="6"
        />
        <rect x="146" y="16" width="108" height="16" rx="8" fill="#dfe9dc" fillOpacity="0.8" />
        <path d="M54 250c14-46 44-76 80-92" fill="none" stroke="#fff" strokeOpacity="0.65" strokeWidth="11" strokeLinecap="round" />
        <path d="M46 330c4 30 14 54 32 76" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="8" strokeLinecap="round" />
        <path d="M176 44v80" stroke="#fff" strokeOpacity="0.4" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="200" cy="227" rx="164" ry="12" fill="#fff" fillOpacity="0.16" />
      </svg>
    </div>
  )
}

function Bottle({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 60 100" aria-hidden="true" className="w-11 shrink-0 origin-bottom-right transition-transform duration-300 group-hover:-rotate-[18deg] sm:w-12">
      <path d="M23 6h14v20c12 5 18 12 18 24v40c0 4-3 6-6 6H11c-3 0-6-2-6-6V50c0-12 6-19 18-24Z" fill="#dfe9dc" fillOpacity="0.2" />
      <path d="M8 54h44v36c0 2-1 3-3 3H11c-2 0-3-1-3-3Z" fill={color} />
      <path d="M8 54h12v39h-9c-2 0-3-1-3-3Z" fill="#fff" fillOpacity="0.2" />
      <path d="M20 2h20v11H20Z" fill="#8d6239" />
      <path d="M12 62h36v20H12Z" fill="#e8dcc0" />
      <path d="M17 69h26M17 75h18" stroke="#1d1712" strokeWidth="1.6" />
    </svg>
  )
}

export default function Skills() {
  const pourRef = useRef<((pigment: Rgb) => void) | null>(null)
  const [added, setAdded] = useState<string[]>([])
  const register = useCallback((pour: (pigment: Rgb) => void) => {
    pourRef.current = pour
  }, [])

  const complete = added.length === skillCategories.length

  return (
    <Chapter
      id="skills"
      title="Skills, tested at the chemistry bench"
      intro="Pour a reagent into the flask, then stir it with your pointer."
      note={"ŷ = Xβ + ε\nThe residuals never lie."}
    >
      <div className="grid items-start gap-12 lg:grid-cols-[2fr_3fr]">
        <div className="lg:sticky lg:top-24">
          <Flask register={register} />
          <p aria-live="polite" className="mt-6 min-h-[3.5rem] text-center font-display text-xl italic text-gas">
            {complete
              ? "Compound identified: one data scientist."
              : added.length > 0 && `${added.length} of ${skillCategories.length} reagents added.`}
          </p>
        </div>

        <ul className="border-t border-foreground/25">
          {skillCategories.map(({ name, color, pigment, skills }) => (
            <li key={name} className="relative border-b border-foreground/25">
              <button
                type="button"
                onClick={() => {
                  pourRef.current?.(pigment)
                  setAdded((prev) => (prev.includes(name) ? prev : [...prev, name]))
                }}
                className="group flex w-full items-center gap-5 py-5 text-left sm:gap-7"
              >
                <Bottle color={color} />
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-2xl transition-colors group-hover:text-gas sm:text-3xl">{name}</span>
                  <span className="mt-1 block leading-relaxed text-foreground/80">{skills.join(", ")}</span>
                </span>
                <span
                  className={cn(
                    "hidden shrink-0 font-type text-sm sm:block",
                    added.includes(name) ? "text-gas" : "text-muted-foreground group-hover:text-gas",
                  )}
                >
                  {added.includes(name) ? "Added" : "Pour"}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Clue id="poison" className="absolute bottom-6 right-6 w-7 opacity-70 hover:opacity-100 sm:right-[8%]">
        <svg viewBox="0 0 60 100" aria-hidden="true">
          <path d="M23 6h14v20c12 5 18 12 18 24v40c0 4-3 6-6 6H11c-3 0-6-2-6-6V50c0-12 6-19 18-24Z" fill="#24443c" />
          <path d="M20 2h20v11H20Z" fill="#8d6239" />
          <circle cx="30" cy="60" r="11" fill="#e8dcc0" />
          <path d="M24 69h12v7H24Z" fill="#e8dcc0" />
          <circle cx="26" cy="60" r="3" fill="#14201f" />
          <circle cx="34" cy="60" r="3" fill="#14201f" />
        </svg>
      </Clue>
    </Chapter>
  )
}
