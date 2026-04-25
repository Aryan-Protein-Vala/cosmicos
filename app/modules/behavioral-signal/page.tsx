import { ModulePageLayout } from "@/components/module-page-layout"
import { BehavioralVisual } from "@/components/visuals/behavioral-visual"

export const metadata = {
  title: "Behavioral Signal Layer — COSMIC OS",
  description: "What your patterns say about you. Decode your subconscious signals.",
}

export default function BehavioralSignalPage() {
  return (
    <ModulePageLayout
      title="Behavioral Signal Layer"
      heroLine="What your patterns say about you."
      description="Your behavior speaks a language you don't consciously understand. Every pattern, every habit, every recurring choice carries information about who you are beneath the surface. The Behavioral Signal Layer decodes this language, translating subconscious signals into conscious awareness."
      whatItReveals="The Layer reveals the story your patterns are telling. It surfaces the unconscious decisions that repeat across contexts, the hidden preferences that shape your choices, and the deep architecture of your identity that manifests in everyday behavior. You'll see not just what you do, but what your doing reveals about who you are."
      whyItMatters="Because self-awareness is the foundation of self-direction. You cannot change patterns you don't see; you cannot leverage strengths you don't know you have; you cannot address blind spots you're blind to. The Signal Layer doesn't judge your patterns — it illuminates them, giving you the information you need to decide what to keep and what to evolve."
      howItFeels="Like meeting yourself for the first time with adult eyes. Users describe moments of recognition — seeing themselves clearly, perhaps for the first time, without the filters of self-narrative. It can be confronting, but users consistently report it as liberating. Knowing who you actually are is the first step to becoming who you want to be."
      visualElement={<BehavioralVisual />}
    />
  )
}
