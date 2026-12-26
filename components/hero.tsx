import { Download, Github, Linkedin } from "lucide-react"
import { links } from "@/lib/sections"

export default function Hero() {
  const iconLink = "p-2 text-muted-foreground transition-colors hover:text-foreground"

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="bg-gradient-to-b from-[#1b5e3b] to-background lg:rounded-t-lg"
    >
      <div className="mx-auto max-w-6xl px-4 pb-8 pt-20 sm:px-8 sm:pt-32 lg:pt-40">
        <p className="font-medium">AI/ML Student &amp; Data Science Enthusiast</p>
        <h1
          id="home-title"
          className="mt-3 text-[clamp(3rem,9vw,6.5rem)] font-black leading-[0.95] tracking-tighter"
        >
          Utkarsh Lakhani
        </h1>
        <p className="mt-6 text-white/80 sm:text-lg">Coding intelligent solutions through code and creativity.</p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-primary px-8 py-3 font-bold text-primary-foreground transition hover:scale-[1.03] hover:brightness-110"
          >
            View projects
          </a>
          <a
            href={links.resume}
            download
            className="flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-bold transition hover:scale-[1.03] hover:border-white"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
          <div className="flex">
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
              <Github className="h-6 w-6" />
            </a>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={iconLink}
            >
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
