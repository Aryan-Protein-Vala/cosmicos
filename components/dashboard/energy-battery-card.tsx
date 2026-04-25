"use client"

import { useEffect, useState } from "react"

export function EnergyBatteryCard({ level = 0 }: { level?: number }) {
    const [mounted, setMounted] = useState(false)
    const energyLevel = level // 0-100

    useEffect(() => {
        setMounted(true)
    }, [])

    const circumference = 2 * Math.PI * 45
    const strokeDashoffset = circumference - (energyLevel / 100) * circumference

    return (
        <div className="module-card group relative h-full min-h-[280px] p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 overflow-hidden">
            {/* Subtle glow for high energy */}
            <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10 h-full flex flex-col">
                <div className="mb-6">
                    <h3 className="text-sm font-normal tracking-[-0.01em] text-foreground mb-1">
                        Energy Battery
                    </h3>
                    <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-light">
                        Current State
                    </p>
                </div>

                <div className="flex-1 flex items-center justify-center">
                    {/* Circular Progress */}
                    <div className="relative w-36 h-36">
                        {/* Background circle */}
                        <svg className="w-full h-full -rotate-90 drop-shadow-[0_0_20px_rgba(255,255,255,0.03)]">
                            <circle
                                cx="72"
                                cy="72"
                                r="45"
                                stroke="oklch(0.18 0 0)"
                                strokeWidth="2"
                                fill="none"
                            />
                            {/* Progress circle */}
                            <circle
                                cx="72"
                                cy="72"
                                r="45"
                                stroke="oklch(0.98 0 0)"
                                strokeWidth="2"
                                fill="none"
                                strokeDasharray={circumference}
                                strokeDashoffset={mounted ? strokeDashoffset : circumference}
                                strokeLinecap="round"
                                className="transition-[stroke-dashoffset] duration-[2000ms] ease-out"
                                style={{
                                    filter: energyLevel > 70 ? "drop-shadow(0 0 3px oklch(0.98 0 0 / 0.3))" : "none",
                                }}
                            />
                        </svg>

                        {/* Center text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-extralight tracking-tighter text-foreground">
                                {mounted ? energyLevel : 0}%
                            </span>
                            <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground/60 mt-1">
                                Charged
                            </span>
                        </div>
                    </div>
                </div>

                {/* Status indicator */}
                <div className="mt-auto flex items-center justify-center gap-2">
                    <div className={`w-1 h-1 rounded-full ${energyLevel > 70 ? "bg-foreground/80 animate-pulse" : "bg-muted-foreground/40"}`} />
                    <span className="text-[9px] tracking-[0.12em] uppercase text-muted-foreground/60">
                        {energyLevel > 70 ? "High Energy" : energyLevel > 40 ? "Moderate" : "Low Energy"}
                    </span>
                </div>
            </div>
        </div>
    )
}
