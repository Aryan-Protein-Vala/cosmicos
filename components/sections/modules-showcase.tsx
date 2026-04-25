"use client"

import Link from "next/link"
import { FadeIn } from "@/components/fade-in"
import { LifePatternPreview } from "@/components/module-previews/life-pattern-preview"
import { FlowStatePreview } from "@/components/module-previews/flow-state-preview"
import { EmotionalMapPreview } from "@/components/module-previews/emotional-map-preview"
import { PredictionPreview } from "@/components/module-previews/prediction-preview"
import { RelationshipPreview } from "@/components/module-previews/relationship-preview"
import { BehavioralPreview } from "@/components/module-previews/behavioral-preview"

const modules = [
    {
        title: "Life Pattern Graph",
        description: "Your rhythm, decoded.",
        href: "/modules/life-pattern-graph",
        Preview: LifePatternPreview,
    },
    {
        title: "Flow State Calendar",
        description: "Your productivity and energy cycles revealed in real-time patterns.",
        href: "/modules/flow-state-calendar",
        Preview: FlowStatePreview,
    },
    {
        title: "Emotional Forecast Module",
        description: "Mood predictions before they surface, mapped to cosmic timelines.",
        href: "/modules/emotional-forecast",
        Preview: EmotionalMapPreview,
    },
    {
        title: "Prediction Engine",
        description: "Signals before they surface. AI-powered behavioral forecasting.",
        href: "/modules/prediction-engine",
        Preview: PredictionPreview,
    },
    {
        title: "Relationship Dynamics Core",
        description: "Two timelines. One interaction map. Harmony visualization.",
        href: "/modules/relationship-dynamics",
        Preview: RelationshipPreview,
    },
    {
        title: "Behavioral Signal Layer",
        description: "What your patterns say about you. Frequency analysis.",
        href: "/modules/behavioral-signal",
        Preview: BehavioralPreview,
    },
]

export function ModulesShowcase() {
    return (
        <section id="modules" className="py-28 md:py-44">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-16">
                        <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">
                            System Modules
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extralight tracking-[-0.03em] text-foreground mt-4 mb-4">
                            Pattern Recognition Layers
                        </h2>
                        <p className="text-sm text-muted-foreground font-light max-w-2xl">
                            Each module captures a different dimension of your existence, converging into unified intelligence.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-6">
                    {modules.map((module, index) => (
                        <FadeIn key={module.title} delay={index * 0.1}>
                            <Link href={module.href}>
                                <div className="module-card cursor-pointer group p-8 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 h-full flex flex-col">
                                    {/* Preview Visualization */}
                                    <div className="mb-6 h-32 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                                        <module.Preview />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1">
                                        <h3 className="text-foreground font-normal tracking-[-0.01em] text-lg mb-2 group-hover:text-foreground transition-colors">
                                            {module.title}
                                        </h3>
                                        <p className="text-[12px] text-muted-foreground/70 tracking-wide font-light leading-relaxed">
                                            {module.description}
                                        </p>
                                    </div>

                                    {/* CTA */}
                                    <div className="mt-6 flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                                        <span className="text-[9px] tracking-[0.18em] uppercase font-light">Explore Module</span>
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
