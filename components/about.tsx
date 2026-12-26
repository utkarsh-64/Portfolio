import { GraduationCap } from "lucide-react"
import { Cover, Section } from "@/components/section"

const educationData = [
  {
    degree: "B.Tech in AI/ML",
    institution: "Symbiosis Institute of Technology, Pune",
    gpa: "8.60",
    duration: "July 2023 – Present",
    color: "#1e3264",
  },
  {
    degree: "Diploma in Data Science",
    institution: "Indian Institute of Technology Madras",
    gpa: "8.05",
    duration: "Jan 2023 – Jan 2026",
    color: "#8c1932",
  },
]

export default function About() {
  return (
    <Section
      id="about"
      title="About"
      description="A passionate AI/ML student developer with a diploma in data science, focused on building intelligent solutions."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {educationData.map((edu) => (
          <div key={edu.degree} className="flex items-center gap-4 rounded-md bg-card p-4">
            <Cover icon={GraduationCap} color={edu.color} className="h-16 w-16 sm:h-20 sm:w-20" />
            <div className="min-w-0">
              <h3 className="font-bold sm:text-lg">{edu.degree}</h3>
              <p className="text-sm text-muted-foreground">{edu.institution}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {edu.duration} • GPA <span className="font-semibold text-foreground">{edu.gpa}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
