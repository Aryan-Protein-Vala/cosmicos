import { ModulePageLayout } from "@/components/module-page-layout"
import { PredictionVisual } from "@/components/visuals/prediction-visual"

export const metadata = {
  title: "Prediction Engine — COSMIC OS",
  description: "Signals before they surface. Anticipate what's coming.",
}

export default function PredictionEnginePage() {
  return (
    <ModulePageLayout
      title="Prediction Engine"
      heroLine="Signals before they surface."
      description="The future doesn't arrive unannounced. It sends signals — subtle shifts in pattern, tiny deviations from baseline, quiet tremors before the earthquake. The Prediction Engine reads these signals, giving you advance notice of what's coming."
      whatItReveals="The Prediction Engine surfaces the early warning signs that precede major shifts. It detects the behavioral drift that occurs days before a mood change, the subtle energy patterns that forecast productive windows, and the relationship dynamics that signal upcoming tension or harmony. It doesn't predict the unpredictable — it reveals the predictable that you've been missing."
      whyItMatters="Because preparation changes everything. A storm you see coming is just weather; a storm that catches you off guard is a disaster. The same event, different outcome — all because of foreknowledge. The Prediction Engine gives you the luxury of preparation, the power of anticipation, and the confidence that comes from never being completely blindsided by your own life."
      howItFeels="Like gaining a sixth sense you didn't know you were missing. Users report a strange calm — not because life becomes predictable, but because they now see the signals they once ignored. The anxiety of uncertainty decreases as the patterns of probability become visible. You stop being surprised by yourself."
      visualElement={<PredictionVisual />}
    />
  )
}
