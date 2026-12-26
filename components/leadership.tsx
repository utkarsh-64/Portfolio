"use client"

import { useState } from "react"
import { Briefcase, ChevronDown, Users, type LucideIcon } from "lucide-react"
import { Chip, Collapse, Cover, Section } from "@/components/section"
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

function ExperienceList({ items, icon, color }: { items: Experience[]; icon: LucideIcon; color: string }) {
  const [expandedItems, setExpandedItems] = useState<string[]>([])

  const toggleExpanded = (id: string) => {
    setExpandedItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  return (
    <ul className="-mx-2 mt-2 sm:-mx-4">
      {items.map((item) => {
        const id = `experience-${item.organization.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`
        const open = expandedItems.includes(id)
        const description = [item.description ?? []].flat()

        return (
          <li key={id} className={cn("rounded-md transition-colors hover:bg-white/10", open && "bg-white/5")}>
            <div className="relative flex items-center gap-3 p-2 sm:gap-4 sm:px-4">
              <Cover icon={icon} color={color} />
              <div className="min-w-0 flex-1">
                <h4 className={cn("font-medium leading-snug", open && "text-primary")}>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={id}
                    onClick={() => toggleExpanded(id)}
                    className="text-left after:absolute after:inset-0 after:rounded-md"
                  >
                    {item.role}
                  </button>
                </h4>
                <p className="text-sm text-muted-foreground">{item.organization}</p>
                <p className="text-sm text-muted-foreground md:hidden">{item.duration}</p>
              </div>
              <span className="hidden shrink-0 text-sm text-muted-foreground md:block">{item.duration}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn("h-5 w-5 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")}
              />
            </div>

            <Collapse id={id} open={open}>
              <div className="max-w-3xl space-y-4 px-2 pb-5 pt-2 text-sm text-muted-foreground sm:pl-20 sm:pr-8">
                {description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {item.responsibilities && (
                  <ul className="list-disc space-y-1 pl-4 marker:text-primary">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility}>{responsibility}</li>
                    ))}
                  </ul>
                )}
                {item.technologies && (
                  <div className="flex flex-wrap gap-2 text-foreground">
                    {item.technologies.map((tech) => (
                      <Chip key={tech}>{tech}</Chip>
                    ))}
                  </div>
                )}
              </div>
            </Collapse>
          </li>
        )
      })}
    </ul>
  )
}

export default function Leadership() {
  return (
    <Section
      id="leadership"
      title="Experience"
      description="Internships, technical communities and leadership roles."
    >
      <h3 className="text-lg font-bold">Internships</h3>
      <ExperienceList items={internships} icon={Briefcase} color="#27566b" />
      <h3 className="mt-8 text-lg font-bold">Volunteering</h3>
      <ExperienceList items={volunteering} icon={Users} color="#1e3264" />
    </Section>
  )
}
