"use client"

import { useEffect, useState } from "react"
import { Line, LineChart, ResponsiveContainer, YAxis } from "recharts"

const emotionalData = [
    { day: "Mon", value: 65 },
    { day: "Tue", value: 72 },
    { day: "Wed", value: 58 },
    { day: "Thu", value: 78 },
    { day: "Fri", value: 85 },
    { day: "Sat", value: 82 },
    { day: "Sun", value: 75 },
]

export function EmotionalCurveCard({ data = [] }: { data?: any[] }) {
    const [mounted, setMounted] = useState(false)

    // Transform logs to chart data (reverse to show oldest to newest)
    const chartData = data.length > 0
        ? [...data].reverse().map(log => ({
            day: new Date(log.date?.seconds * 1000).toLocaleDateString("en-US", { weekday: "short" }),
            value: log.moodScore
        }))
        : emotionalData

    useEffect(() => {
        setMounted(true)
    }, [])

    return (
        <div className="module-card group relative h-full min-h-[280px] p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 overflow-hidden">
            {/* Subtle gradient backdrop */}
            <div className="absolute inset-0 bg-gradient-to-br from-foreground/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h3 className="text-sm font-normal tracking-[-0.01em] text-foreground mb-1">
                            Emotional Curve
                        </h3>
                        <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-light">
                            7-Day Pattern
                        </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse" />
                        <span className="text-[9px] tracking-wider uppercase text-muted-foreground/60">Live</span>
                    </div>
                </div>

                {mounted && (
                    <div className="h-40 -mx-2 opacity-0 animate-[fadeIn_0.8s_ease-out_0.3s_forwards]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={chartData}>
                                <YAxis hide domain={[0, 100]} />
                                <Line
                                    type="monotone"
                                    dataKey="value"
                                    stroke="oklch(0.98 0 0)"
                                    strokeWidth={1.5}
                                    dot={false}
                                    animationDuration={1500}
                                    animationEasing="ease-out"
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                )}

                <div className="mt-4 flex items-center justify-between text-[10px] tracking-[0.1em] uppercase">
                    <span className="text-muted-foreground/50">Mon</span>
                    <span className="text-muted-foreground/50">Sun</span>
                </div>
            </div>
        </div>
    )
}
