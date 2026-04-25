import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { TaglineStrip } from "@/components/sections/tagline-strip"
import { AboutSection } from "@/components/sections/about"
import { DataSourcesSection } from "@/components/sections/data-sources-section"
import { ModulesShowcase } from "@/components/sections/modules-showcase"
import { ArchetypesSection } from "@/components/sections/archetypes-section"
import { PhilosophySection } from "@/components/sections/philosophy"
import { JourneySection } from "@/components/sections/journey"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <TaglineStrip />
      <AboutSection />
      <DataSourcesSection />
      <ModulesShowcase />
      <ArchetypesSection />
      <PhilosophySection />
      <JourneySection />
      <Footer />
    </main>
  )
}
