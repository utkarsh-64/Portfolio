import { BadgeCheck, Code, Library, Monitor, Users, Wrench } from "lucide-react"
import { Chip, Section } from "@/components/section"

const skillCategories = [
  { name: "Languages", icon: Code, skills: ["Python", "SQL"] },
  {
    name: "Libraries",
    icon: Library,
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
  { name: "Tools", icon: Wrench, skills: ["GitHub", "MySQL", "Power BI", "Excel", "VectorDBs (Pinecone)"] },
  { name: "Platforms", icon: Monitor, skills: ["Windows", "Linux", "GCP", "Streamlit Cloud"] },
  {
    name: "Certifications",
    icon: BadgeCheck,
    skills: [
      "SQL Advanced (HackerRank)",
      "Accenture Data Analytics (Forage)",
      "OCI (Foundation)",
      "NCA (Foundation)",
    ],
  },
  {
    name: "Soft Skills",
    icon: Users,
    skills: [
      "Problem Solving",
      "Cross-functional Collaboration",
      "Communication & Presentation",
      "Attention to Detail",
    ],
  },
]

export default function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      description="Languages, libraries, tools and certifications, plus the soft skills that tie them together."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map(({ name, icon: Icon, skills }) => (
          <div key={name} className="rounded-md bg-card p-5">
            <h3 className="flex items-center gap-3 font-bold">
              <Icon className="h-5 w-5 text-primary" />
              {name}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="flex">
                  <Chip>{skill}</Chip>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
