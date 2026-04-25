"use client"

import { FadeIn } from "@/components/fade-in"

const archetypes = [
    {
        name: "The Founder",
        subtitle: "Building at the edge of chaos",
        useCase: "Schedules investor calls during high-charisma windows detected by the system",
        prediction: "Peak Energy: Tomorrow 2-4 PM",
        insight: "Avoid conflict-prone hours before board meetings",
    },
    {
        name: "The Student",
        subtitle: "Optimizing for deep focus",
        useCase: "Studies during predicted flow state windows when cognitive clarity peaks",
        prediction: "Focus Peak: 6-8 AM Daily",
        insight: "Sleep patterns correlate with exam performance",
    },
    {
        name: "The Designer",
        subtitle: "Creating in the flow",
        useCase: "Blocks creative work when energy aligns with inspiration cycles",
        prediction: "Creative Window: Tuesday Evenings",
        insight: "Mood tracking reveals inspiration patterns",
    },
    {
        name: "The Creator",
        subtitle: "Content in the cosmos",
        useCase: "Posts content during audience energy peaks for maximum resonance",
        prediction: "Audience Engagement: 7 PM Spike",
        insight: "Emotional state affects content resonance",
    },
    {
        name: "The Executive",
        subtitle: "Leading with precision",
        useCase: "Schedules difficult conversations strategically based on stress windows",
        prediction: "Low-Stress Window: Friday Mornings",
        insight: "Decision quality drops after 4 PM",
    },
]

export function ArchetypesSection() {
    return (
        <section className="py-28 md:py-44 bg-gradient-to-b from-background via-background to-card/20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-16 text-center">
                        <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">
                            Who Uses Cosmic OS
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extralight tracking-[-0.03em] text-foreground mt-4 mb-4">
                            Built for Pattern-Seekers
                        </h2>
                        <p className="text-sm text-muted-foreground font-light max-w-2xl mx-auto">
                            Different people, same intelligence layer. See yourself in the system.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {archetypes.map((archetype, index) => (
                        <FadeIn key={archetype.name} delay={index * 0.08}>
                            <div className="module-card p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 h-full flex flex-col">
                                {/* Header */}
                                <div className="mb-4">
                                    <h3 className="text-foreground font-normal tracking-[-0.01em] text-base mb-1">
                                        {archetype.name}
                                    </h3>
                                    <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground/60 font-light">
                                        {archetype.subtitle}
                                    </p>
                                </div>

                                {/* Use Case */}
                                <p className="text-[11px] text-muted-foreground/70 font-light leading-relaxed mb-4">
                                    {archetype.useCase}
                                </p>

                                {/* Divider */}
                                <div className="my-4 h-px bg-border/20" />

                                {/* Insights */}
                                <div className="space-y-2 mt-auto">
                                    <div className="flex items-start gap-2">
                                        <div className="w-1 h-1 rounded-full bg-foreground/30 mt-1.5 flex-shrink-0" />
                                        <p className="text-[10px] text-muted-foreground/60 font-light">
                                            {archetype.prediction}
                                        </p>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <div className="w-1 h-1 rounded-full bg-foreground/30 mt-1.5 flex-shrink-0" />
                                        <p className="text-[10px] text-muted-foreground/60 font-light">
                                            {archetype.insight}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}
