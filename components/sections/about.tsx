"use client"

import { FadeIn } from "@/components/fade-in"

export function AboutSection() {
  return (
    <section className="py-28 md:py-44">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          <FadeIn direction="left">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-extralight tracking-[-0.03em] text-foreground leading-[1.2]">
              Cosmic logic meets
              <br />
              human behavior.
            </h2>
          </FadeIn>

          <FadeIn direction="right" delay={0.2}>
            <div className="space-y-6">
              <p className="text-muted-foreground font-light leading-relaxed text-[15px]">
                We believe human lives follow invisible patterns.
              </p>
              <p className="text-muted-foreground font-light leading-relaxed text-[15px]">
                Energy cycles. Emotional rhythms. Windows of clarity and momentum.
              </p>
              <p className="text-muted-foreground font-light leading-relaxed text-[15px]">
                COSMIC OS models these patterns across behavior, psychology, and cosmic timelines — to show you the
                deeper architecture of your life.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
