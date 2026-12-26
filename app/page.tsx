import SiteNav from "@/components/site-nav"
import PlayerBar from "@/components/player-bar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Research from "@/components/research"
import Achievements from "@/components/achievements"
import Leadership from "@/components/leadership"
import Contact from "@/components/contact"

export default function Portfolio() {
  return (
    <div className="lg:p-2 lg:pb-[88px] lg:pl-[288px]">
      <SiteNav />

      <main className="bg-background lg:rounded-lg">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Research />
        <Achievements />
        <Leadership />
        <Contact />
      </main>

      <PlayerBar />
    </div>
  )
}
