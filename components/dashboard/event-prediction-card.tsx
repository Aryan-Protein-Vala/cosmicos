"use client"

import { useEffect, useState } from "react"

const predictions = [
    { time: "14:00", event: "Conflict Window", type: "warning", timeUntil: "2h 15m" },
    { time: "16:30", event: "Peak Focus Period", type: "positive", timeUntil: "4h 45m" },
    { time: "19:00", event: "Social Energy High", type: "neutral", timeUntil: "7h 15m" },
]

export function EventPredictionCard({ logs = [] }: { logs?: any[] }) {
    const [mounted, setMounted] = useState(false)

    // Get predictions from the latest log, or use mock data
    const latestLog = logs[0]
    const dynamicPredictions = latestLog?.predictions && latestLog.predictions.length > 0
        ? latestLog.predictions
        : predictions

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <div className="module-card group relative h-full min-h-[280px] p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 overflow-hidden">
            {/* Subtle animated gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 animate-[shimmer_3s_ease-in-out_infinite]" />

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                    <div>
                        <h3 className="text-sm font-normal tracking-[-0.01em] text-foreground mb-1">
                            Prediction Engine
                        </h3>
                        <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-light">
                            Upcoming Events
                        </p>
                    </div>
                    <div className="px-2 py-1 border border-border/30 rounded text-[8px] tracking-[0.15em] uppercase text-muted-foreground/60">
                        AI Powered
                    </div>
                </div>

                <div className="space-y-4">
                    {dynamicPredictions.map((prediction, index) => (
                        <div
                            key={index}
                            className={`group/item flex items-start gap-4 p-3 border border-border/20 rounded bg-background/40 hover:bg-background/60 hover:border-border/40 transition-all duration-300 ${mounted ? "animate-[slideInRight_0.5s_ease-out]" : "opacity-0"}`}
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Icon */}
                            <div className="flex-shrink-0 mt-1">
                                {prediction.type === "warning" && (
                                    <svg className="w-4 h-4 text-muted-foreground/60 group-hover/item:text-foreground/60 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                )}
                                {prediction.type === "positive" && (
                                    <svg className="w-4 h-4 text-muted-foreground/60 group-hover/item:text-foreground/60 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                )}
                                {prediction.type === "neutral" && (
                                    <svg className="w-4 h-4 text-muted-foreground/60 group-hover/item:text-foreground/60 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-3 mb-1">
                                    <p className="text-sm font-normal text-foreground group-hover/item:text-foreground transition-colors">
                                        {prediction.event}
                                    </p>
                                    <span className="flex-shrink-0 text-[10px] tracking-[0.1em] uppercase text-muted-foreground/60">
                                        {prediction.time}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                                    <span className="text-[9px] tracking-[0.12em] uppercase text-muted-foreground/50">
                                        in {prediction.timeUntil}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
