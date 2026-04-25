"use client"

import { useEffect, useState } from "react"

export function CognitiveClarityCard({ score = 0 }: { score?: number }) {
    const [mounted, setMounted] = useState(false)
    const clarityScore = score // 0-100
    const trend = "up" // "up" or "down"

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <div className="module-card group relative h-full min-h-[280px] p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 overflow-hidden">
            {/* Animated gradient pulse */}
            <div className={`absolute inset-0 bg-gradient-to-tr from-foreground/[0.04] to-transparent opacity-0 ${mounted ? "animate-[pulse_4s_ease-in-out_infinite]" : ""}`} />

            <div className="relative z-10 h-full flex flex-col">
                <div className="mb-6">
                    <h3 className="text-sm font-normal tracking-[-0.01em] text-foreground mb-1">
                        Cognitive Clarity
                    </h3>
                    <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-light">
                        Mental State
                    </p>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center">
                    {/* Main state indicator */}
                    <div className={`mb-8 ${mounted ? "animate-[fadeIn_1s_ease-out]" : "opacity-0"}`}>
                        <div className="text-6xl md:text-7xl font-extralight tracking-tighter text-foreground mb-2">
                            {clarityScore > 75 ? "High" : clarityScore > 40 ? "Medium" : "Low"}
                        </div>
                        <div className="flex items-center justify-center gap-2">
                            {/* Trend arrow */}
                            <svg
                                className={`w-4 h-4 transition-transform duration-700 ${trend === "up" ? "rotate-0" : "rotate-180"} ${mounted ? "opacity-100" : "opacity-0"}`}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={1.5}
                                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                                />
                            </svg>
                            <span className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground/60">
                                {trend === "up" ? "Improving" : "Declining"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Subtle pulse indicator */}
                <div className="flex items-center justify-center gap-3">
                    <div className="relative">
                        <div className="w-2 h-2 rounded-full bg-foreground/60" />
                        <div className="absolute inset-0 w-2 h-2 rounded-full bg-foreground/40 animate-ping" />
                    </div>
                    <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground/50">
                        Real-time
                    </span>
                </div>
            </div>
        </div>
    )
}
