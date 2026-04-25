"use client"

import { useState, useEffect } from "react"

interface Step7CompleteProps {
    onComplete: () => void
    isCalibrating?: boolean
}

export function Step7Complete({ onComplete }: { onComplete: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center animate-[fadeIn_0.6s_ease-out]">
            {/* Success Animation */}
            <div className="relative mb-8">
                <div className="w-20 h-20 rounded-full border-2 border-foreground/20 flex items-center justify-center animate-[fadeIn_0.8s_ease-out]">
                    <svg
                        className="w-10 h-10 text-foreground animate-[slideUp_0.5s_ease-out_0.3s_both]"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-foreground/[0.05] to-transparent animate-[spin_2s_linear_infinite]" />
            </div>

            <h2 className="text-3xl md:text-4xl font-extralight tracking-[-0.04em] text-foreground mb-4">
                System Initialized
            </h2>

            <p className="text-base text-muted-foreground font-light mb-3 max-w-md">
                Your Cosmic OS is now calibrated and ready
            </p>

            <div className="p-4 border border-border/30 rounded-lg bg-background/30 mb-10 max-w-md">
                <p className="text-[11px] text-muted-foreground/70 font-light leading-relaxed">
                    <span className="text-foreground/80 font-normal">First Insight:</span> Your energy patterns suggest optimal focus windows between 9-11 AM. Schedule deep work accordingly.
                </p>
            </div>

            <button
                onClick={onComplete}
                className="px-12 py-4 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer"
            >
                Enter Cosmic OS
            </button>

            <p className="text-[10px] tracking-[0.12em] uppercase text-muted-foreground/50 mt-6">
                Welcome to the system
            </p>
        </div>
    )
}
