"use client"

import { useState } from "react"
import { BookOpen } from "lucide-react"
import { Chip, Collapse, Cover, Section } from "@/components/section"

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

export default function Research() {
  const [expandedItems, setExpandedItems] = useState<number[]>([])

  const toggleExpanded = (index: number) => {
    setExpandedItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <Section
      id="research"
      title="Writings"
      description="Research in autonomous systems and interdisciplinary engineering applications."
    >
      <ul className="divide-y divide-border border-y border-border">
        {research.map((item, index) => {
          const open = expandedItems.includes(index)

          return (
            <li key={item.title} className="flex gap-4 py-6 sm:gap-6">
              <Cover icon={BookOpen} color="#503750" className="sm:h-24 sm:w-24" />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold sm:text-lg">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {/* An ongoing piece needs no separate status */}
                  {[item.type, item.date, item.date !== "Ongoing" && item.status].filter(Boolean).join(" • ")}
                </p>
                <p className="mt-3 max-w-2xl text-sm text-muted-foreground">{item.description}</p>

                <Collapse id={`research-${index}`} open={open}>
                  <p className="max-w-2xl pt-3 text-sm leading-relaxed text-muted-foreground">{item.abstract}</p>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {item.keywords.map((keyword) => (
                      <Chip key={keyword}>{keyword}</Chip>
                    ))}
                  </div>
                </Collapse>

                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`research-${index}`}
                  onClick={() => toggleExpanded(index)}
                  className="mt-3 py-1 text-sm font-bold hover:underline"
                >
                  {open ? "Show less" : "Read abstract"}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
