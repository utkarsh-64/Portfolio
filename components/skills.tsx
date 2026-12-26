import { Brain, Code, Users, Wrench } from "lucide-react"
import { Section } from "@/components/section"

const skillCategories = [
  {
    name: "Programming",
    icon: Code,
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 },
      { name: "R", level: 75 },
      { name: "Java", level: 50 },
      { name: "C", level: 70 },
      { name: "HTML", level: 65 },
    ],
  },
  {
    name: "ML/AI Frameworks",
    icon: Brain,
    skills: [
      { name: "Scikit-learn", level: 85 },
      { name: "TensorFlow", level: 60 },
      { name: "NLTK", level: 60 },
      { name: "PySpark", level: 75 },
    ],
  },
  {
    name: "Tools & Platforms",
    icon: Wrench,
    skills: [
      { name: "GitHub", level: 80 },
      { name: "PowerBI", level: 85 },
      { name: "Tableau", level: 80 },
      { name: "GCP", level: 75 },
      { name: "Streamlit", level: 70 }
    ],
  },
  // {
  //   name: "Databases",
  //   icon: Database,
  //   skills: [
  //     { name: "PostgreSQL", level: 85 },
  //     { name: "MySQL", level: 90 },
  //     { name: "SQLite", level: 85 },
  //   ],
  // },
  {
    name: "Soft Skills",
    icon: Users,
    skills: [
      // { name: "Leadership", level: 90 },
      // { name: "Public Speaking", level: 85 },
      { name: "Event Management", level: 88 },
      { name: "Time Management", level: 85 },
      { name: "Writing", level: 80 },
    ],
  },
]

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      description="Programming languages, ML frameworks, tools and the soft skills that tie them together."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {skillCategories.map(({ name, icon: Icon, skills }) => (
          <div key={name} className="rounded-md bg-card p-5">
            <h3 className="flex items-center gap-3 font-bold">
              <Icon className="h-5 w-5 text-muted-foreground" />
              {name}
            </h3>
            <ul className="mt-4 space-y-3">
              {skills.map((skill) => (
                <li key={skill.name} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3 text-sm">
                  <span>{skill.name}</span>
                  <span aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-[#4d4d4d]">
                    <span className="block h-full rounded-full bg-primary" style={{ width: `${skill.level}%` }} />
                  </span>
                  <span className="text-right tabular-nums text-muted-foreground">{skill.level}%</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
