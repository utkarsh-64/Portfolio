"use client"

import type React from "react"
import { motion } from "framer-motion"
import { Clue } from "@/components/clues"
import { PrimeSuspect } from "@/components/portraits"

const educationData = [
  {
    degree: "B.Tech in AI/ML",
    institution: "Symbiosis Institute of Technology, Pune",
    gpa: "8.60",
    duration: "July 2023 – Present",
  },
  {
    degree: "Diploma in Data Science",
    institution: "Indian Institute of Technology Madras",
    gpa: "8.05",
    duration: "Jan 2023 – Jan 2026",
  },
]

/** Text under a censor's bar that slides away when it scrolls into view. */
function Declassified({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <motion.span
        aria-hidden="true"
        className="redaction absolute -inset-x-1 inset-y-0 origin-right bg-ink"
        initial={{ scaleX: 1 }}
        whileInView={{ scaleX: 0 }}
        viewport={{ once: true, margin: "0px 0px -20% 0px" }}
        transition={{ duration: 0.7, delay, ease: [0.7, 0, 0.2, 1] }}
      />
    </span>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative px-4 py-20 sm:px-6 sm:py-28">
      <motion.div
        className="relative mx-auto max-w-5xl"
        initial={{ rotate: -5, y: 90 }}
        whileInView={{ rotate: -0.5, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ type: "spring", stiffness: 70, damping: 15 }}
      >
        {/* Manila folder behind the sheet */}
        <div aria-hidden="true" className="absolute -inset-x-2 -bottom-4 -top-12 sm:-inset-x-6">
          <div className="absolute left-6 top-0 h-14 w-52 rounded-t-lg bg-[#b98f52]" />
          <div className="absolute inset-x-0 bottom-0 top-9 rotate-[1.2deg] rounded bg-[#b98f52] shadow-2xl" />
          <p className="absolute left-11 top-2.5 font-type text-ink">Lakhani, U.</p>
        </div>

        <div className="paper on-paper relative grid gap-10 px-6 py-10 sm:px-12 sm:py-14 md:grid-cols-[15rem_1fr]">
          <div className="mx-auto w-52 md:mx-0 md:w-full">
            <div className="relative rotate-[-3deg] bg-[#f7f0dd] p-3 pb-12 shadow-lg">
              <svg viewBox="0 0 30 80" aria-hidden="true" className="absolute -top-7 left-8 w-6 text-[#6f7475]">
                <path d="M8 20v44a7 7 0 0 0 14 0V14a9 9 0 0 0-18 0v42" fill="none" stroke="currentColor" strokeWidth="3" />
              </svg>
              <PrimeSuspect />
              <p className="absolute inset-x-0 bottom-3 text-center font-type text-sm">Exhibit A</p>
            </div>
            <span aria-hidden="true" className="stamp mt-8 -rotate-6 text-sm md:text-base">
              Under observation
            </span>
          </div>

          <div>
            <h2 id="about-title" className="font-display text-[clamp(2.4rem,5.5vw,4rem)] leading-none">
              About the suspect
            </h2>
            <p className="mt-6 text-lg leading-relaxed">
              A passionate AI/ML student developer with a <Declassified>diploma in data science</Declassified>, focused on{" "}
              <Declassified delay={0.2}>building intelligent solutions</Declassified>. Known to operate from{" "}
              <Declassified delay={0.4}>Pune, India</Declassified>.
            </p>

            <h3 className="mt-10 border-b-2 border-ink pb-2 font-display text-2xl">Where the methods were learned</h3>
            <dl>
              {educationData.map((edu, index) => (
                <div key={edu.degree} className="grid gap-x-6 border-b border-ink/30 py-5 sm:grid-cols-[1fr_auto]">
                  <dt className="font-display text-2xl leading-tight">{edu.degree}</dt>
                  <dd className="font-type text-lg sm:row-span-2 sm:text-right">
                    <span className="text-sm">GPA</span>{" "}
                    <Declassified delay={0.3 + index * 0.25}>
                      <span className="text-3xl text-blood">{edu.gpa}</span>
                    </Declassified>
                  </dd>
                  <dd className="mt-1">
                    {edu.institution}
                    <span className="block text-sm text-ink/75">{edu.duration}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <Clue id="pipe" className="absolute -bottom-5 right-6 w-28 rotate-[14deg] drop-shadow-lg sm:w-36">
            <svg viewBox="0 0 160 70" aria-hidden="true">
              <path d="M4 12c40-4 70 4 92 26l-6 8C70 28 42 20 5 20Z" fill="#2b1a10" />
              <path d="M84 40c4-2 8-6 10-12l44 2c4 22-6 38-24 38-16 0-24-10-30-28Z" fill="#6b3a1d" />
              <path d="M94 28l44 2c1 6 1 12-1 17-14 2-30-2-45-12 1-2 2-4 2-7Z" fill="#8f5530" />
              <ellipse cx="116" cy="29" rx="22" ry="6" fill="#2b1a10" />
              <ellipse cx="116" cy="29" rx="16" ry="3.6" fill="#0f0906" />
            </svg>
          </Clue>
        </div>
      </motion.div>
    </section>
  )
}
