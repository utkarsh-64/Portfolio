"use client"

import { useEffect, useRef, useState } from "react"
import { useMotionValueEvent, useScroll } from "framer-motion"
import { useReducedMotion } from "@/lib/motion"
import { ChevronDown } from "lucide-react"
import { Chapter } from "@/components/chapter"
import Footprints from "@/components/footprints"
import { cn } from "@/lib/utils"

type Experience = {
  role: string
  organization: string
  duration: string
  description?: string | string[]
  responsibilities?: string[]
  technologies?: string[]
}

const internships: Experience[] = [
  {
    role: "Data Science Intern",
    organization: "Bajaj Finserv Health Limited",
    duration: "July 2026 - Present",
    responsibilities: [
      "Worked with the Cognitive Team on a project focused on automation and customer query resolution to improve efficiency, reduce turnaround time and optimize operational costs",
      "Worked with the Data Team, coordinating with business stakeholders to understand requirements, resolve data-related queries and support data analysis needs",
      "Assigned a high-priority Audit Automation project, responsible for developing an automated solution to streamline audit processes, reduce manual effort, improve operational efficiency, minimize operational costs and save processing time",
    ],
  },
  {
    role: "Student Intern - Data Science",
    organization: "Infosys Springboard Virtual Internship",
    duration: "Jun 2025 - Sept 2025",
    responsibilities: [
      "Performed EDA and hypothesis testing on 3+ years of cryptocurrency OHLCV data",
      "Engineered lag/rolling-window features and trained LSTM and regression models (RMSE, MAE)",
      "Automated data collection via CryptoCompare API",
      "Deployed an end-to-end Flask-based ML pipeline on Streamlit Cloud with interactive Plotly dashboards",
    ],
  },
  {
    role: "Student Intern",
    organization: "Microsoft & SAP - AICTE Internship",
    duration: "Jan 2025 - Feb 2025",
    description: [
      "Participating in TechSaksham program focusing on cutting-edge AI technologies",
      "Developing independent AI projects under expert mentorship from industry leaders",
      "Acquiring industry-recognized credentials through structured learning program",
      "Collaborating with peers on innovative solutions for real-world challenges",
    ],
    responsibilities:["Developing an ML based solution for the problem statement"],
    technologies: ["AI/ML", "Python", "streamlit", "Data Science", "Huggingface"],
  },
]

const volunteering: Experience[] = [
  {
    role: "Google Gemini Student Ambassador",
    organization: "Google",
    duration: "Jul 2025 - Dec 2025",
    description: "Organized workshops, promoted Gemini AI tools, and engaged students through campus initiatives.",
  },
  {
    role: "Events Head & Technical Community Member",
    organization: "Google Developer Students Club",
    duration: "Sept 2024 - Present",
    description:
      "Active member of GDSC contributing to technical workshops, community events, and collaborative learning initiatives.",
    responsibilities: [
      "Participating in technical workshops and events",
      "Contributing to community projects",
      "Mentoring junior developers",
      "Organizing coding sessions and hackathons",
    ],
  },
  {
    role: "Documentation Team Head & Core Organizing Team Member",
    organization: "Symbitech Techfest",
    duration: "Jan 2025 - Feb 2025",
    description:
      "Led the documentation team, supervising the preparation of the report and technical documentation.",
    responsibilities: [
      "Managing documentation team and workflow",
      "Coordinating with multiple technical teams",
      "Ensuring quality and consistency in documentation",
      "Leading content strategy and implementation",
    ],
  },
  {
    role: "Events Team Member",
    organization: "Cyber Blockchain Club",
    duration: "Jul 2024 - Jul 2025",
    description: "Contributed to blockchain and cybersecurity events, workshops, and educational initiatives.",
    responsibilities: [
      "Organizing blockchain workshops",
      "Coordinating cybersecurity events",
      "Managing event logistics and execution",
      "Engaging with industry professionals",
    ],
  },
  // {
  //   role: "Documentation and Media Team Member",
  //   organization: "Symbiosis Music Society",
  //   duration: "July 2024 - Present",
  //   type: "",
  //   description:
  //     "Managing documentation and media content for cultural events, concerts, and music-related activities.",
  //   responsibilities: [
  //     "Creating and managing media content",
  //     "Documenting cultural events and performances",
  //     "Coordinating with artists and performers",
  //     "Managing social media presence",
  //   ],
  //   current: true,
  // },
]

const STRIDE = 58

/** Footprints that appear one by one as the reader follows the trail. */
function Trail({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const [count, setCount] = useState(0)
  const [steps, setSteps] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.65"] })

  useEffect(() => {
    if (!ref.current) return
    const observer = new ResizeObserver(([entry]) => setCount(Math.floor(entry.contentRect.height / STRIDE)))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useMotionValueEvent(scrollYProgress, "change", (progress) => setSteps(Math.round(progress * count)))

  return (
    <div ref={ref} className="relative pl-16 sm:pl-28">
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-12 sm:left-4 sm:w-16">
        {Array.from({ length: count }, (_, i) => (
          <svg
            key={i}
            viewBox="0 0 30 70"
            className={cn("absolute h-11 fill-gas transition-opacity duration-500", still || i < steps ? "opacity-80" : "opacity-10")}
            style={{ top: i * STRIDE, left: i % 2 ? "55%" : "5%", transform: `rotate(${i % 2 ? 172 : 188}deg)` }}
          >
            <path d="M15 2c9 0 13 9 12 20-1 9-3 14-4 21H8C7 36 4 31 3 22 2 11 6 2 15 2ZM8 48h14c1 12-1 20-7 20S7 60 8 48Z" />
          </svg>
        ))}
      </div>
      {children}
    </div>
  )
}

function Statement({ item, defaultOpen }: { item: Experience; defaultOpen: boolean }) {
  const description = [item.description ?? []].flat()

  return (
    <li>
      <details open={defaultOpen} className="group border-b border-foreground/25">
        <summary className="flex cursor-pointer list-none items-start gap-4 py-6 [&::-webkit-details-marker]:hidden">
          <span className="min-w-0 flex-1">
            <span className="block font-type text-sm text-gas">{item.duration}</span>
            <span className="mt-1 block font-display text-2xl leading-tight transition-colors group-hover:text-gas sm:text-[2rem]">
              {item.role}
            </span>
            <span className="mt-1 block text-foreground/80">{item.organization}</span>
          </span>
          <ChevronDown aria-hidden="true" className="mt-7 h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
        </summary>
        <div className="max-w-3xl space-y-4 pb-8 leading-relaxed text-foreground/85">
          {description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {item.responsibilities && (
            <ul className="list-disc space-y-2 pl-5 marker:text-gas">
              {item.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          )}
          {item.technologies && <p className="font-type text-sm">{item.technologies.join(", ")}</p>}
        </div>
      </details>
    </li>
  )
}

export default function Leadership() {
  return (
    <Chapter
      id="leadership"
      title="Experience, or the suspect’s known movements"
      intro="Follow the footprints. The most recent sighting comes first."
      note={"He was here.\nThe ash is still warm."}
      backdrop={<Footprints />}
    >
      <Trail>
        <h3 className="border-b-2 border-foreground/60 pb-3 font-display text-3xl">Internships</h3>
        <ul>
          {internships.map((item, index) => (
            <Statement key={item.organization} item={item} defaultOpen={index < 2} />
          ))}
        </ul>
        <h3 className="mt-16 border-b-2 border-foreground/60 pb-3 font-display text-3xl">Volunteering</h3>
        <ul>
          {volunteering.map((item) => (
            <Statement key={item.organization} item={item} defaultOpen={false} />
          ))}
        </ul>
      </Trail>
    </Chapter>
  )
}
