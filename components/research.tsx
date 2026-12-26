"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Chapter } from "@/components/chapter"

const research = [
  {
    title: "Probability and Decision-Making in Self-Driving Cars",
    date: "October 2024",
    status: "Completed",
    description:
      "Comprehensive research on probabilistic models and decision-making algorithms in autonomous vehicle systems.",
    abstract:
      "This research explores the critical role of probability theory in autonomous vehicle decision-making systems. We investigate various probabilistic models used for sensor fusion, path planning, and risk assessment in self-driving cars. The study presents novel approaches to uncertainty quantification and decision optimization under dynamic traffic conditions.",
    keywords: ["Autonomous Vehicles", "Probability Theory", "Decision Making", "Machine Learning", "Safety Systems"],
    type: "Research Article",
  },
  {
    title: "Material Science & Aerospace Engineering Research",
    date: "Ongoing",
    status: "In Progress",
    description:
      "Interdisciplinary research project exploring advanced materials and their applications in aerospace engineering.",
    abstract:
      "This ongoing research investigates the intersection of material science and aerospace engineering, focusing on the development and analysis of advanced composite materials for aerospace applications. The study employs computational modeling techniques to predict material behavior under extreme conditions.",
    keywords: [
      "Material Science",
      "Aerospace Engineering",
      "Computational Modeling",
      "Composite Materials",
      "Performance Analysis",
    ],
    type: "Review Paper",
  },
]

const bindings = ["#6b1f1d", "#1f4a3c"]

export default function Research() {
  const [openItem, setOpenItem] = useState<number | null>(null)

  return (
    <Chapter
      id="research"
      title="Writings and monographs"
      intro="Holmes published on cigar ash. These are rather more useful."
      note={"When you have eliminated the impossible,\nupdate your priors."}
    >
      <ul className="grid items-start gap-8 lg:grid-cols-2">
        {research.map((item, index) => {
          const open = openItem === index
          return (
            <motion.li
              key={item.title}
              initial={{ y: 80, rotate: index % 2 ? 4 : -4 }}
              whileInView={{ y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ type: "spring", stiffness: 80, damping: 16, delay: index * 0.1 }}
              className="relative pl-6 shadow-2xl"
              style={{
                background: `linear-gradient(90deg, rgb(0 0 0 / 0.45), transparent 22px, rgb(0 0 0 / 0.3) 25px, transparent 34px), ${bindings[index % bindings.length]}`,
              }}
            >
              <div className="m-3 border border-gas/50 p-6 text-paper outline outline-1 outline-offset-4 outline-gas/30 sm:m-5 sm:p-9">
                <p className="font-type text-sm text-gas">
                  {[item.type, item.date, item.date !== "Ongoing" && item.status].filter(Boolean).join(", ")}
                </p>
                <h3 className="mt-4 text-balance font-display text-3xl leading-tight sm:text-4xl">{item.title}</h3>
                <p className="mt-4 leading-relaxed text-paper/90">{item.description}</p>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`research-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-gas/40 pt-5 mt-5 leading-relaxed text-paper/90">{item.abstract}</p>
                      <p className="mt-4 font-type text-sm text-paper/80">Keywords: {item.keywords.join(", ")}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={open ? `research-${index}` : undefined}
                  onClick={() => setOpenItem(open ? null : index)}
                  className="mt-6 py-1 font-bold text-gas underline decoration-1 underline-offset-8 hover:text-paper"
                >
                  {open ? "Close the book" : "Read the abstract"}
                </button>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </Chapter>
  )
}
