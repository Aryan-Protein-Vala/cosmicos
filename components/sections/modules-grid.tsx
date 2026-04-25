"use client"

import Link from "next/link"
import { FadeIn } from "@/components/fade-in"

const modules = [
  {
    title: "Life Pattern Graph",
    subtitle: "Your rhythm, decoded.",
    href: "/modules/life-pattern-graph",
  },
  {
    title: "Prediction Engine",
    subtitle: "Signals before they surface.",
    href: "/modules/prediction-engine",
  },
  {
    title: "Relationship Dynamics Core",
    subtitle: "Two timelines. One interaction map.",
    href: "/modules/relationship-dynamics",
  },
  {
    title: "Flow State Calendar",
    subtitle: "Your productivity and energy cycles revealed.",
    href: "/modules/flow-state-calendar",
  },
  {
    title: "Emotional Forecast Module",
    subtitle: "Mood before mood.",
    href: "/modules/emotional-forecast",
  },
  {
    title: "Behavioral Signal Layer",
    subtitle: "What your patterns say about you.",
    href: "/modules/behavioral-signal",
  },
]

export function ModulesGrid() {
  return (
    <section id="modules" className="py-28 md:py-44">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">
            System Modules
          </span>
        </FadeIn>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((module, index) => (
            <FadeIn key={module.title} delay={index * 0.08}>
              <Link href={module.href}>
                <div className="module-card cursor-pointer group p-8 border border-border/40 bg-card/20 hover:bg-card/40 transition-all duration-500 h-full">
                  <h3 className="text-foreground font-normal tracking-[-0.01em] text-[15px] mb-2 group-hover:text-foreground transition-colors">
                    {module.title}
                  </h3>
                  <p className="text-[11px] text-muted-foreground tracking-wide font-light">{module.subtitle}</p>
                  <div className="mt-8 flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="text-[9px] tracking-[0.18em] uppercase font-light">Explore</span>
                    <svg
                      className="w-3 h-3 transition-transform group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
