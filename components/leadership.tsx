"use client"

import { useState } from "react"
import { Blocks, Briefcase, ChevronDown, Users } from "lucide-react"
import { Chip, Collapse, Cover, Section } from "@/components/section"
import { cn } from "@/lib/utils"

const experiences = [
  {
    role: "Student Intern",
    organization: "Microsoft & SAP - AICTE Internship",
    location: "Remote",
    duration: "Jan 2025 - Feb 2025",
    description: [
      "Participating in TechSaksham program focusing on cutting-edge AI technologies",
      "Developing independent AI projects under expert mentorship from industry leaders",
      "Acquiring industry-recognized credentials through structured learning program",
      "Collaborating with peers on innovative solutions for real-world challenges",
    ],
    responsibilities:["Developing an ML based solution for the problem statement"],
    technologies: ["AI/ML", "Python", "streamlit", "Data Science", "Huggingface"],
    current: true,
  },
  // {
  //   role: "Documentation Team Head",
  //   organization: "Symbitech Techfest",
  //   duration: "Jan 2025 - Feb 2025",
  //   type: "",
  //   description:
  //     "Leading the documentation team for one of the premier technical festivals, overseeing content creation and team coordination.",
  //   responsibilities: [
  //     "Managing documentation team and workflow",
  //     "Coordinating with multiple technical teams",
  //     "Ensuring quality and consistency in documentation",
  //     "Leading content strategy and implementation",
  //   ],
  //   current: true,
  // },
  {
    role: "Technical Community Member",
    organization: "Google Developer Student Club",
    duration: "Sept 2024 - Present",
    type: "",
    description:
      "Active member of GDSC contributing to technical workshops, community events, and collaborative learning initiatives.",
    responsibilities: [
      "Participating in technical workshops and events",
      "Contributing to community projects",
      "Mentoring junior developers",
      "Organizing coding sessions and hackathons",
    ],
    current: true,
  },
  {
    role: "Events Team Member",
    organization: "Cyber Blockchain Club",
    duration: "Nov 2024 - Present",
    type: "",
    description: "Contributing to blockchain and cybersecurity events, workshops, and educational initiatives.",
    responsibilities: [
      "Organizing blockchain workshops",
      "Coordinating cybersecurity events",
      "Managing event logistics and execution",
      "Engaging with industry professionals",
    ],
    current: true,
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

const covers = [
  { icon: Briefcase, color: "#27566b" },
  { icon: Users, color: "#1e3264" },
  { icon: Blocks, color: "#8c1932" },
]

export default function Leadership() {
  const [expandedItems, setExpandedItems] = useState<number[]>([])

  const toggleExpanded = (index: number) => {
    setExpandedItems((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))
  }

  return (
    <Section
      id="leadership"
      title="Experience"
      description="Internships, technical communities and leadership roles."
    >
      <ul className="-mx-2 sm:-mx-4">
        {experiences.map((item, index) => {
          const open = expandedItems.includes(index)
          const description = Array.isArray(item.description) ? item.description : [item.description]

          return (
            <li
              key={`${item.role}-${item.organization}`}
              className={cn("rounded-md transition-colors hover:bg-white/10", open && "bg-white/5")}
            >
              <div className="relative flex items-center gap-3 p-2 sm:gap-4 sm:px-4">
                <Cover {...covers[index % covers.length]} />
                <div className="min-w-0 flex-1">
                  <h3 className={cn("font-medium leading-snug", open && "text-primary")}>
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-controls={`experience-${index}`}
                      onClick={() => toggleExpanded(index)}
                      className="text-left after:absolute after:inset-0 after:rounded-md"
                    >
                      {item.role}
                    </button>
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.organization}</p>
                  <p className="text-sm text-muted-foreground md:hidden">{item.duration}</p>
                </div>
                <span className="hidden shrink-0 text-sm text-muted-foreground md:block">{item.duration}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-5 w-5 shrink-0 text-muted-foreground transition-transform",
                    open && "rotate-180",
                  )}
                />
              </div>

              <Collapse id={`experience-${index}`} open={open}>
                <div className="max-w-3xl space-y-4 px-2 pb-5 pt-2 text-sm text-muted-foreground sm:pl-20 sm:pr-8">
                  {description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  <div>
                    <h4 className="mb-2 font-semibold text-foreground">Key responsibilities</h4>
                    <ul className="list-disc space-y-1 pl-4 marker:text-primary">
                      {item.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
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
    </Section>
  )
}
