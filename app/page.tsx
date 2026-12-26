import SuspectGate from "@/components/suspect-gate"
import SiteHeader from "@/components/site-header"
import Lantern from "@/components/lantern"
import { CluesProvider } from "@/components/clues"
import FogBank from "@/components/fog-bank"
import Hero from "@/components/hero"
import DataQuote from "@/components/data-quote"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import Research from "@/components/research"
import Achievements from "@/components/achievements"
import Leadership from "@/components/leadership"
import Contact from "@/components/contact"

export default function Portfolio() {
  return (
    <CluesProvider>
      <SuspectGate>
        <Lantern />
        <SiteHeader />
        <main className="relative overflow-x-clip">
          <Hero />
          <FogBank className="fog-bank-low" />
          <DataQuote />
          <FogBank />
          <About />
          <FogBank />
          <Skills />
          <FogBank />
          <Projects />
          <FogBank />
          <Research />
          <FogBank />
          <Achievements />
          <FogBank />
          <Leadership />
          <FogBank />
          <Contact />
        </main>
      </SuspectGate>
    </CluesProvider>
  )
}
