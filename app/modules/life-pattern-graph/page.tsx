import { ModulePageLayout } from "@/components/module-page-layout"
import { AbstractGraph } from "@/components/visuals/abstract-graph"

export const metadata = {
  title: "Life Pattern Graph — COSMIC OS",
  description: "Your rhythm, decoded. Visualize the patterns that shape your existence.",
}

export default function LifePatternGraphPage() {
  return (
    <ModulePageLayout
      title="Life Pattern Graph"
      heroLine="Your rhythm, decoded."
      description="Every life has a pulse — a series of peaks, valleys, and plateaus that repeat in ways invisible to the conscious mind. The Life Pattern Graph makes these rhythms visible, translating the chaos of daily existence into a coherent visual language."
      whatItReveals="The Life Pattern Graph illuminates the hidden cadence of your existence. It reveals when you naturally rise into momentum and when you inevitably retreat into reflection. You'll see the patterns you've been living but never noticed — the seasonal shifts in motivation, the monthly cycles of creativity, the weekly rhythms of energy that have quietly shaped every decision you've made."
      whyItMatters="Because you cannot optimize what you cannot see. Most people fight against their natural rhythms, pushing when their system is asking to rest, retreating when opportunity aligns. The Graph doesn't just show you who you've been — it shows you the architecture of who you're becoming. Understanding your pattern is the first step to working with it, not against it."
      howItFeels="Like seeing the blueprint of a building you've lived in your whole life. Suddenly, the unexplained makes sense. The difficult weeks weren't failures — they were valleys in a larger wave. The moments of clarity weren't random — they were peaks in a pattern you now recognize. Users describe it as both humbling and empowering: humbling to see how patterned they are, empowering to finally understand it."
      visualElement={<AbstractGraph />}
    />
  )
}
