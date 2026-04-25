"use client"

import { useEffect, useState } from "react"
import { FadeIn } from "@/components/fade-in"

export function DataSourcesSection() {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const sources = [
        { name: "Apple Health", detail: "Sleep → Energy" },
        { name: "Calendar", detail: "Meetings → Stress" },
        { name: "Spotify", detail: "Music → Emotional State" },
        { name: "Weather", detail: "Light Levels → Mood" },
        { name: "Astrology", detail: "Planetary Motion → Transits" },
    ]

    return (
        <section className="py-28 md:py-44">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <FadeIn>
                    <div className="mb-16 text-center">
                        <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">
                            Data Intelligence
                        </span>
                        <h2 className="text-3xl md:text-4xl font-extralight tracking-[-0.03em] text-foreground mt-4 mb-4">
                            How Cosmic OS Understands You
                        </h2>
                        <p className="text-sm text-muted-foreground font-light max-w-2xl mx-auto">
                            Multi-dimensional pattern recognition converging into unified intelligence
                        </p>
                    </div>
                </FadeIn>

                <div className="relative max-w-5xl mx-auto">
                    {/* Diagram */}
                    <div className="relative h-[500px] flex items-center justify-center">
                        {/* Left side - Data Sources */}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-8 z-20" style={{ width: '35%' }}>
                            {sources.map((source, index) => (
                                <FadeIn key={source.name} delay={index * 0.1}>
                                    <div
                                        className="flex items-center gap-3 opacity-0 animate-[slideInRight_0.5s_ease-out_forwards]"
                                        style={{ animationDelay: `${index * 150}ms` }}
                                    >
                                        <div className="flex-1 text-right pr-4">
                                            <div className="text-xs font-normal text-foreground/90">{source.name}</div>
                                            <div className="text-[10px] text-muted-foreground/50">{source.detail}</div>
                                        </div>
                                        <div className="w-2 h-2 rounded-full bg-foreground/40" />
                                    </div>
                                </FadeIn>
                            ))}
                        </div>

                        {/* Center - Cosmic Core */}
                        <div className="relative z-10">
                            <FadeIn delay={0.8}>
                                <div className="relative">
                                    {/* Outer rings */}
                                    <div className="absolute inset-0 w-32 h-32 rounded-full border border-foreground/10 animate-pulse" style={{ animationDuration: "3s" }} />
                                    <div className="absolute inset-2 w-28 h-28 rounded-full border border-foreground/15" />

                                    {/* Core */}
                                    <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-foreground/10 to-foreground/5 backdrop-blur-sm border border-foreground/20 flex items-center justify-center">
                                        <div>
                                            <div className="text-center mb-1">
                                                <div className="text-xs font-normal text-foreground tracking-wider">COSMIC</div>
                                                <div className="text-xs font-light text-foreground/80 tracking-widest">CORE</div>
                                            </div>
                                            <div className="w-4 h-4 mx-auto rounded-full bg-foreground/60 animate-pulse" />
                                        </div>
                                    </div>

                                    {/* Rotating glow */}
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-foreground/[0.05] to-transparent animate-[spin_4s_linear_infinite]" />
                                </div>
                            </FadeIn>
                        </div>

                        {/* Connection lines (SVG) - Animated flowing dashes */}
                        {mounted && (
                            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
                                <defs>
                                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="oklch(0.98 0 0)" stopOpacity="0.2" />
                                        <stop offset="100%" stopColor="oklch(0.98 0 0)" stopOpacity="0.4" />
                                    </linearGradient>
                                </defs>
                                {sources.map((source, index) => {
                                    // Position lines to start from the bullet dots (need to add small offset for the dot width)
                                    const startXPercent = 35.5 // Slightly more to reach the dot
                                    const startYPercent = 22 + (index * 15.5)

                                    return (
                                        <line
                                            key={index}
                                            x1={`${startXPercent}%`}
                                            y1={`${startYPercent}%`}
                                            x2="50%"
                                            y2="50%"
                                            stroke="url(#lineGradient)"
                                            strokeWidth="1.5"
                                            strokeDasharray="8 8"
                                            className="opacity-0"
                                            style={{
                                                animation: `fadeIn 0.5s ease-out ${index * 150 + 400}ms forwards, dashFlow 4s linear infinite ${index * 150 + 400}ms`
                                            }}
                                        />
                                    )
                                })}
                            </svg>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}
