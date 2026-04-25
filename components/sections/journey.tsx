"use client"

import { FadeIn } from "@/components/fade-in"

const milestones = [
  {
    year: "2021",
    title: "Concept Born",
    description: "The idea of mapping human patterns to cosmic timelines emerges.",
  },
  {
    year: "2022",
    title: "Pattern Research",
    description: "Deep analysis of behavioral cycles across thousands of data points.",
  },
  { year: "2023", title: "Engine Development", description: "Core prediction algorithms refined and tested." },
  { year: "2024", title: "Beta Launch", description: "First users experience the system." },
  { year: "2025", title: "COSMIC OS", description: "The full operating system for life is released." },
]

export function JourneySection() {
  return (
    <section id="journey" className="py-28 md:py-44 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light block mb-1">
            The Journey
          </span>
          <h2 className="mt-4 text-2xl md:text-3xl lg:text-4xl font-extralight tracking-[-0.03em] text-foreground">
            The Evolution of a Life Engine.
          </h2>
        </FadeIn>

        <div className="mt-20 relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-foreground/20 -translate-x-1/2 hidden md:block" />

          <div className="space-y-16 md:space-y-0">
            {milestones.map((milestone, index) => (
              <FadeIn key={milestone.year} delay={index * 0.12} direction={index % 2 === 0 ? "left" : "right"}>
                <div
                  className={`md:flex items-center gap-12 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } ${index > 0 ? "md:mt-20" : ""}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <span className="text-[10px] tracking-[0.25em] text-muted-foreground font-light">
                      {milestone.year}
                    </span>
                    <h3 className="mt-2 text-foreground font-normal text-[15px]">{milestone.title}</h3>
                    <p className="mt-3 text-sm text-muted-foreground font-light max-w-sm leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                  <div className="hidden md:block w-2.5 h-2.5 rounded-full bg-background border border-foreground/40 relative z-10" />
                  <div className="flex-1" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
