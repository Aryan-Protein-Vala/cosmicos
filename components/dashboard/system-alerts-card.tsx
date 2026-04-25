"use client"

import { useEffect, useState } from "react"

const systemAlerts = [
    {
        icon: "sleep",
        primary: "Low Sleep",
        consequence: "Decreased Focus",
        severity: "medium",
    },
    {
        icon: "energy",
        primary: "High Energy Window",
        consequence: "Optimal for Creative Work",
        severity: "positive",
    },
    {
        icon: "social",
        primary: "Social Fatigue Detected",
        consequence: "Recovery Time Recommended",
        severity: "low",
    },
    {
        icon: "pattern",
        primary: "New Pattern Identified",
        consequence: "Productivity Peaks at 10 AM",
        severity: "info",
    },
]

export function SystemAlertsCard({ alerts = systemAlerts }: { alerts?: any[] }) {
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    const getIcon = (type: string) => {
        switch (type) {
            case "sleep":
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                )
            case "energy":
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                )
            case "social":
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                )
            default:
                return (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                )
        }
    }

    return (
        <div className="module-card group relative h-full min-h-[200px] p-6 border border-border/40 bg-card/20 hover:bg-card/30 transition-all duration-500 overflow-hidden">
            {/* Subtle shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                    <div>
                        <h3 className="text-sm font-normal tracking-[-0.01em] text-foreground mb-1">
                            System Alerts
                        </h3>
                        <p className="text-[10px] tracking-[0.1em] uppercase text-muted-foreground font-light">
                            AI Insights
                        </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse" />
                        <span className="text-[9px] tracking-wider uppercase text-muted-foreground/60">
                            {alerts.length} Active
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {alerts.map((alert, index) => (
                        <div
                            key={index}
                            className={`group/alert flex items-start gap-3 p-3 border border-border/20 rounded bg-background/30 hover:bg-background/50 hover:border-border/30 transition-all duration-300 ${mounted ? "animate-[slideUp_0.5s_ease-out]" : "opacity-0"}`}
                            style={{ animationDelay: `${index * 80}ms` }}
                        >
                            {/* Icon */}
                            <div className="flex-shrink-0 mt-0.5 text-muted-foreground/60 group-hover/alert:text-foreground/60 transition-colors">
                                {getIcon(alert.icon)}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-normal text-foreground mb-0.5">
                                    {alert.primary}
                                </p>
                                <div className="flex items-center gap-2">
                                    <svg className="w-3 h-3 flex-shrink-0 text-muted-foreground/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                    <p className="text-[10px] text-muted-foreground/60 font-light">
                                        {alert.consequence}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
