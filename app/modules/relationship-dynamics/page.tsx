import { ModulePageLayout } from "@/components/module-page-layout"
import { RelationshipVisual } from "@/components/visuals/relationship-visual"

export const metadata = {
  title: "Relationship Dynamics Core — COSMIC OS",
  description: "Two timelines. One interaction map. Understand the patterns between people.",
}

export default function RelationshipDynamicsPage() {
  return (
    <ModulePageLayout
      title="Relationship Dynamics Core"
      heroLine="Two timelines. One interaction map."
      description="Every relationship is a collision of patterns. Two separate rhythms, two distinct cycles, two individual architectures — meeting, merging, sometimes clashing. The Relationship Dynamics Core maps how your pattern interacts with another's."
      whatItReveals="The Core reveals the hidden mechanics of your connections. It shows the seasons of compatibility — windows when your rhythms align and periods when they naturally diverge. You'll see the chemistry windows, the conflict triggers, and the optimal timing for important conversations. It maps not just who you are together, but when you are best together."
      whyItMatters="Because most relationship problems aren't about the relationship — they're about timing. The fight that destroys trust might have been a productive conversation two days earlier. The proposal that falls flat might have been perfectly received in a different window. Understanding relational dynamics isn't about changing who you are — it's about knowing when to be who you are."
      howItFeels="Like suddenly understanding a language you'd only been guessing at. Users describe moments of revelation: seeing why certain conversations always go wrong, understanding why some periods feel effortlessly connected while others feel like pushing through resistance. It doesn't make relationships perfect — it makes them visible."
      visualElement={<RelationshipVisual />}
    />
  )
}
