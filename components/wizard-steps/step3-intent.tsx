"use client"

import { useState } from "react"

const intentOptions = [
    { id: "productivity", label: "Productivity", icon: "⚡" },
    { id: "peace", label: "Peace", icon: "🕊️" },
    { id: "clarity", label: "Clarity", icon: "💎" },
    { id: "relationships", label: "Relationships", icon: "💫" },
    { id: "routine", label: "Routine", icon: "🔄" },
    { id: "emotional", label: "Emotional Stability", icon: "🌊" },
]

interface Step3IntentProps {
    data: any
    onUpdate: (data: any) => void
    onNext: () => void
    onBack: () => void
}

export function Step3Intent({ data, onUpdate, onNext, onBack }: Step3IntentProps) {
    const [selected, setSelected] = useState<string[]>(data.intentions || [])

    const toggleIntent = (id: string) => {
        const newSelected = selected.includes(id)
            ? selected.filter((item) => item !== id)
            : [...selected, id]
        setSelected(newSelected)
        onUpdate({ intentions: newSelected })
    }

    const handleContinue = () => {
        if (selected.length > 0) {
            onNext()
        }
    }

    return (
        <div className="animate-[fadeIn_0.4s_ease-out]">
            <div className="mb-10">
                <h2 className="text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground mb-3">
                    Intent Setting
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                    What are you optimizing for?
                </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                {intentOptions.map((option, index) => (
                    <button
                        key={option.id}
                        onClick={() => toggleIntent(option.id)}
                        className={`p-5 border rounded-lg transition-all duration-300 cursor-pointer text-left ${selected.includes(option.id)
                            ? "border-foreground/40 bg-foreground/[0.05] shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                            : "border-border/40 bg-card/20 hover:border-border/60 hover:bg-card/30"
                            } animate-[slideUp_0.4s_ease-out]`}
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <div className="text-2xl mb-2">{option.icon}</div>
                        <div className="text-sm font-normal text-foreground">{option.label}</div>
                    </button>
                ))}
            </div>

            <div className="flex gap-3">
                <button
                    onClick={onBack}
                    className="px-6 py-3 border border-border/50 text-foreground text-sm font-normal rounded-md hover:border-foreground/30 hover:bg-foreground/[0.03] transition-colors cursor-pointer"
                >
                    Back
                </button>
                <button
                    onClick={handleContinue}
                    disabled={selected.length === 0}
                    className="flex-1 py-3 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Continue
                </button>
            </div>
        </div>
    )
}
