"use client"

import { useEffect, useState } from "react"

export function RelationshipPulseCard({ harmonyLevel = 75 }: { harmonyLevel?: number }) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <div className="module-card group relative h-full min-h-[280px] p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 overflow-hidden">
            {/* Subtle pulse gradient */}
            <div className="absolute inset-0 bg-gradient-to-bl from-foreground/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10 h-full flex flex-col">
                <div className="mb-6">
                    <h3 className="text-sm font-normal tracking-[-0.01em] text-foreground mb-1">
                        Relationship Pulse
                    </h3>
                    <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-light">
                        Connection Harmony
                    </p>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center">
                    {/* Avatar connections */}
                    <div className="relative mb-8">
                        <div className="flex items-center gap-8">
                            {/* Avatar 1 */}
                            <div className={`relative ${mounted ? "animate-[fadeIn_0.8s_ease-out]" : "opacity-0"}`}>
                                <div className="w-12 h-12 rounded-full border border-border/40 bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center">
                                    <span className="text-[10px] font-light text-muted-foreground">You</span>
                                </div>
                                {/* Heartbeat pulse */}
                                <div className="absolute -top-1 -right-1">
                                    <div className="relative w-3 h-3">
                                        <div className="w-3 h-3 rounded-full bg-foreground/60 animate-ping absolute" />
                                        <div className="w-3 h-3 rounded-full bg-foreground relative" />
                                    </div>
                                </div>
                            </div>

                            {/* Connection line */}
                            <div className="relative">
                                <svg width="60" height="4" className={mounted ? "opacity-100" : "opacity-0"}>
                                    <line
                                        x1="0"
                                        y1="2"
                                        x2="60"
                                        y2="2"
                                        stroke="oklch(0.98 0 0)"
                                        strokeWidth="1"
                                        strokeDasharray="4 4"
                                        className="animate-[dash_2s_linear_infinite]"
                                    />
                                </svg>
                            </div>

                            {/* Avatar 2 */}
                            <div className={`relative ${mounted ? "animate-[fadeIn_0.8s_ease-out_0.2s_forwards]" : "opacity-0"}`}>
                                <div className="w-12 h-12 rounded-full border border-border/40 bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center">
                                    <span className="text-[10px] font-light text-muted-foreground">Them</span>
                                </div>
                                {/* Heartbeat pulse */}
                                <div className="absolute -top-1 -right-1">
                                    <div className="relative w-3 h-3">
                                        <div className="w-3 h-3 rounded-full bg-foreground/60 animate-ping absolute animation-delay-300" />
                                        <div className="w-3 h-3 rounded-full bg-foreground relative" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Harmony percentage */}
                    <div className={`text-center ${mounted ? "animate-[fadeIn_1s_ease-out_0.4s_forwards]" : "opacity-0"}`}>
                        <div className="text-4xl font-extralight tracking-tighter text-foreground mb-1">
                            {harmonyLevel}%
                        </div>
                        <div className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground/60">
                            Harmony
                        </div>
                    </div>
                </div>

                {/* Status */}
                <div className="flex items-center justify-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-foreground/60 animate-pulse" />
                    <span className="text-[9px] tracking-[0.12em] uppercase text-muted-foreground/60">
                        Synchronized
                    </span>
                </div>
            </div>
        </div>
    )
}
