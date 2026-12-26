import { Award, Globe, Star, Trophy } from "lucide-react"
import { Cover, Section } from "@/components/section"

const achievements = [
  {
    title: "Youth Exchange Program",
    event: "International program, Russia",
    description:
      "Selected for an international youth exchange program in Russia to participate in a course on Geospatial Technology and AI.",
    icon: Globe,
    color: "#8c1932",
  },
  {
    title: "Grand Finalist",
    event: "New India Vibrant Hackathon 2023",
    description:
      "Achieved grand finalist status in a national-level hackathon, showcasing innovative solutions and technical excellence among thousands of participants.",
    icon: Trophy,
    color: "#7a4a00",
  },
  {
    title: "Finalist",
    event: "Entrepreneurship Summit, BITS Pilani Goa Campus",
    description:
      "Selected as finalist in prestigious entrepreneurial competition, demonstrating business acumen and innovative thinking in technology solutions.",
    icon: Award,
    color: "#1e3264",
  },
  {
    title: "Meritorious Scholarship",
    event: "Academic Excellence Recognition",
    description:
      "Awarded meritorious scholarship for achieving 4th rank in both Semester 1 and 2, recognizing consistent academic performance and dedication.",
    icon: Star,
    color: "#006450",
  },
]

export default function Achievements() {
  return (
    <Section
      id="achievements"
      title="Achievements"
      description="Recognition for academics, innovation and competitive work."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {achievements.map((achievement) => (
          <div key={achievement.title} className="rounded-md bg-card p-5">
            <Cover icon={achievement.icon} color={achievement.color} className="h-20 w-20" />
            <h3 className="mt-5 text-lg font-bold">{achievement.title}</h3>
            <p className="text-sm font-medium">{achievement.event}</p>
            <p className="mt-3 text-sm text-muted-foreground">{achievement.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
