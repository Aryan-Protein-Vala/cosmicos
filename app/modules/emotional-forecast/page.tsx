import { ModulePageLayout } from "@/components/module-page-layout"
import { EmotionalVisual } from "@/components/visuals/emotional-visual"

export const metadata = {
  title: "Emotional Forecast Module — COSMIC OS",
  description: "Mood before mood. Navigate your inner climate.",
}

export default function EmotionalForecastPage() {
  return (
    <ModulePageLayout
      title="Emotional Forecast Module"
      heroLine="Mood before mood."
      description="Emotions don't arrive from nowhere. They build, accumulate, shift with the tides of your inner world. The Emotional Forecast Module reads the atmospheric pressure of your psyche, predicting the weather of your inner landscape before it arrives."
      whatItReveals="The Module reveals the patterns beneath your moods. It shows the slow build toward emotional peaks, the gradual descent into valleys, and the cyclical nature of your inner weather. You'll see how external events interact with internal cycles, how certain patterns amplify emotions while others moderate them. It maps the climate of your consciousness."
      whyItMatters="Because emotions experienced blind are overwhelming; emotions anticipated are manageable. Knowing that a low period is approaching doesn't prevent it — but it changes how you meet it. You can prepare, adjust expectations, communicate needs, and make decisions that account for the weather rather than being swept away by it."
      howItFeels="Like having an inner meteorologist who speaks your language. Users describe a new relationship with their emotional life — less reactive, more observational. The forecast doesn't prevent storms, but it ends the shock of sudden weather. You become a student of your own inner climate, curious rather than victimized."
      visualElement={<EmotionalVisual />}
    />
  )
}
