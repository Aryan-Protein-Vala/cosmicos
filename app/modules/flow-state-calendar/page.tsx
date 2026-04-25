import { ModulePageLayout } from "@/components/module-page-layout"
import { FlowVisual } from "@/components/visuals/flow-visual"

export const metadata = {
  title: "Flow State Calendar — COSMIC OS",
  description: "Your pace is a pattern. Discover your natural productivity rhythms.",
}

export default function FlowStateCalendarPage() {
  return (
    <ModulePageLayout
      title="Flow State Calendar"
      heroLine="Your pace is a pattern."
      description="Flow isn't random. The state of effortless productivity, the zone where hours disappear and work emerges fully formed — it has patterns. The Flow State Calendar maps when your system is primed for deep work and when it's better suited for rest or routine."
      whatItReveals="The Calendar reveals your natural productivity architecture. It shows which days carry momentum energy and which are better for reflection. It identifies your creative peaks, your administrative valleys, and the transition periods between them. You'll see why some weeks feel impossibly productive while others resist all effort — it's not discipline, it's design."
      whyItMatters="Because working against your natural rhythm is expensive. Every hour spent forcing focus during a rest cycle costs three hours of recovery. Every creative session scheduled during an analytical peak wastes the sharpest tools in your kit. The Calendar doesn't add hours to your day — it helps you use the hours you have for what they're actually designed for."
      howItFeels="Like finally having permission to work the way your body always wanted to. Users report less guilt about rest periods, more confidence in productive periods, and a strange peace that comes from alignment. You stop fighting yourself and start collaborating with your own architecture."
      visualElement={<FlowVisual />}
    />
  )
}
