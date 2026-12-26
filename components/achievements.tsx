"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { useReducedMotion } from "@/lib/motion"
import { Clue } from "@/components/clues"

const achievements = [
  {
    title: "Youth Exchange Program",
    event: "International program, Russia",
    description:
      "Selected for an international youth exchange program in Russia to participate in a course on Geospatial Technology and AI.",
  },
  {
    title: "Grand Finalist",
    event: "New India Vibrant Hackathon 2023",
    description:
      "Achieved grand finalist status in a national-level hackathon, showcasing innovative solutions and technical excellence among thousands of participants.",
  },
  {
    title: "Finalist",
    event: "Entrepreneurship Summit, BITS Pilani Goa Campus",
    description:
      "Selected as finalist in prestigious entrepreneurial competition, demonstrating business acumen and innovative thinking in technology solutions.",
  },
  {
    title: "Meritorious Scholarship",
    event: "Academic Excellence Recognition",
    description:
      "Awarded meritorious scholarship for achieving 4th rank in both Semester 1 and 2, recognizing consistent academic performance and dedication.",
  },
]

/** Front page of an evening paper that spins in as the page is scrolled. */
export default function Achievements() {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] })
  const rotate = useTransform(scrollYProgress, [0, 1], [still ? 0 : -22, still ? 0 : -0.3])
  const scale = useTransform(scrollYProgress, [0, 1], [still ? 1 : 0.6, 1])
  const [lead, ...rest] = achievements

  return (
    <section ref={ref} id="achievements" aria-labelledby="achievements-title" className="relative px-3 py-20 sm:px-6 sm:py-28">
      <motion.div style={{ rotate, scale, willChange: "transform" }} className="paper on-paper mx-auto max-w-6xl px-5 py-8 sm:px-12 sm:py-12">
        <div aria-hidden="true" className="flex items-center justify-between gap-4 border-y-2 border-ink py-2 font-type text-xs sm:text-sm">
          <span className="max-sm:hidden">Late edition</span>
          <span className="font-masthead text-xl leading-none max-sm:mx-auto sm:text-3xl">The Baker Street Gazette</span>
          <span className="max-sm:hidden">One penny</span>
        </div>
        <h2 id="achievements-title" className="mt-7 text-balance text-center font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.95] sm:mt-9">
          Awards and achievements
        </h2>

        <div className="mt-8 grid gap-x-10 gap-y-9 lg:grid-cols-[5fr_7fr]">
          <article className="lg:border-r lg:border-ink/40 lg:pr-10">
            <h3 className="font-display text-[clamp(2.1rem,4vw,3.25rem)] leading-[0.95]">{lead.title}</h3>
            <p className="mt-3 font-display text-xl italic">{lead.event}</p>
            <svg viewBox="0 0 400 190" aria-hidden="true" className="mt-6 w-full bg-ink/10 text-ink">
              {/* Night train east */}
              <path d="M0 150h400v5H0ZM0 163h400v3H0Z" fill="currentColor" />
              {Array.from({ length: 20 }, (_, i) => (
                <path key={i} d={`M${i * 20 + 4} 155h9v8h-9Z`} fill="currentColor" />
              ))}
              <path d="M-10 84h166v58H-10ZM-10 78h170v8H-10ZM156 126h20v8h-20Z" fill="currentColor" />
              {[8, 44, 80, 116].map((x) => (
                <path key={x} d={`M${x} 96h26v20h-26Z`} fill="#e8dcc0" />
              ))}
              <path d="M174 142V74h62v28h84c18 0 30 12 30 40l18 8H174ZM168 66h74v10h-74Z" fill="currentColor" />
              <path d="M186 86h36v22h-36ZM252 102V88h18v14ZM296 102V66h20v36Z" fill="#e8dcc0" />
              <path d="M252 102V90c0-4 18-4 18 0v12ZM298 102V70h16v32ZM290 58h32l-6 14h-20Z" fill="currentColor" />
              {[14, 44, 106, 136, 192, 228, 264, 302, 334].map((x) => (
                <circle key={x} cx={x} cy="142" r="12" fill="#e8dcc0" stroke="currentColor" strokeWidth="5" />
              ))}
              <path d="M306 54c-6-18-26-16-34-24-14-14-54-6-74-14-22-8-60-6-98 4 34-2 60 0 80 10 24 12 56 4 74 14 16 8 36 0 52 10Z" fill="currentColor" opacity="0.45" />
            </svg>
            <p className="mt-6 text-lg leading-relaxed first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.8]">
              {lead.description}
            </p>
          </article>

          <div className="grid content-start gap-x-10 gap-y-8 sm:grid-cols-2">
            {rest.map((item) => (
              <article key={item.title} className="border-t-2 border-ink pt-4">
                <h3 className="font-display text-3xl leading-none">{item.title}</h3>
                <p className="mt-2 font-display text-lg italic leading-snug">{item.event}</p>
                <p className="mt-3 leading-relaxed">{item.description}</p>
              </article>
            ))}
            <aside className="border-2 border-ink p-4">
              <p className="font-display text-xl">Agony column</p>
              <p className="mt-2 text-sm leading-relaxed">
                LOST, one afternoon, to a missing semicolon. Generous reward for its return.
              </p>
              <Clue id="advert" className="mt-3 block text-left text-sm italic hover:text-blood">
                The game is afoot. Meet at 221B. Tell no one.
              </Clue>
            </aside>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
