"use client"

import { FadeIn } from "@/components/fade-in"

export function PhilosophySection() {
  return (
    <section id="philosophy" className="py-28 md:py-44 border-y border-border/20">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extralight tracking-[-0.04em] text-foreground mb-16">
            Humans are not random.
          </h2>
        </FadeIn>

        <div className="space-y-5">
          <FadeIn delay={0.15}>
            <p className="text-muted-foreground font-light text-lg tracking-wide">Your emotions have seasons.</p>
          </FadeIn>
          <FadeIn delay={0.25}>
            <p className="text-muted-foreground font-light text-lg tracking-wide">Your mind has cycles.</p>
          </FadeIn>
          <FadeIn delay={0.35}>
            <p className="text-muted-foreground font-light text-lg tracking-wide">Your relationships have patterns.</p>
          </FadeIn>
          <FadeIn delay={0.45}>
            <p className="text-muted-foreground font-light text-lg tracking-wide">
              Your life has a hidden architecture.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.65}>
          <p className="mt-16 text-foreground font-normal tracking-wide text-lg">COSMIC OS reveals it.</p>
        </FadeIn>
      </div>
    </section>
  )
}
