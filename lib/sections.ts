import { Award, BookOpen, Briefcase, Home, ListMusic, Mail, SlidersHorizontal, User } from "lucide-react"

// Order must match the order the sections are rendered in app/page.tsx
export const sections = [
  { id: "home", name: "Home", icon: Home },
  { id: "about", name: "About", icon: User },
  { id: "skills", name: "Skills", icon: SlidersHorizontal },
  { id: "projects", name: "Projects", icon: ListMusic },
  { id: "research", name: "Writings", icon: BookOpen },
  { id: "achievements", name: "Achievements", icon: Award },
  { id: "leadership", name: "Experience", icon: Briefcase },
  { id: "contact", name: "Contact", icon: Mail },
]

export const links = {
  github: "https://github.com/utkarsh-64",
  linkedin: "https://www.linkedin.com/in/utkarsh-lakhani",
  resume: "/Resume_Utkarsh_Lakhani.pdf",
}
