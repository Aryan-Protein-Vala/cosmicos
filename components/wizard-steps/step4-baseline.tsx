"use client"

import { Slider } from "@/components/ui/slider"

const baselineMetrics = [
    { key: "energy", label: "Energy Level", color: "oklch(0.769 0.188 70.08)" },
    { key: "focus", label: "Focus", color: "oklch(0.6 0.118 184.704)" },
    { key: "emotional", label: "Emotional State", color: "oklch(0.645 0.246 16.439)" },
    { key: "social", label: "Social Load", color: "oklch(0.488 0.243 264.376)" },
    { key: "sleep", label: "Sleep Quality", color: "oklch(0.696 0.17 162.48)" },
]

interface Step4BaselineProps {
    data: {
        baseline: {
            energy: number
            focus: number
            emotional: number
            social: number
            sleep: number
        }
    }
    onUpdate: (data: Partial<Step4BaselineProps["data"]>) => void
    onNext: () => void
    onBack: () => void
}

export function Step4Baseline({ data, onUpdate, onNext, onBack }: Step4BaselineProps) {
    const handleSliderChange = (key: string, value: number[]) => {
        onUpdate({
            baseline: {
                ...data.baseline,
                [key]: value[0],
            },
        })
    }

    return (
        <div className="animate-[fadeIn_0.4s_ease-out]">
            <div className="mb-10">
                <h2 className="text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground mb-3">
                    Baseline Scan
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                    Capture your current state
                </p>
            </div>

            <div className="space-y-8 mb-8">
                {baselineMetrics.map((metric, index) => (
                    <div
                        key={metric.key}
                        className="animate-[slideUp_0.4s_ease-out]"
                        style={{ animationDelay: `${index * 60}ms` }}
                    >
                        <div className="flex items-center justify-between mb-3">
                            <label className="text-sm font-normal text-foreground">
                                {metric.label}
                            </label>
                            <span className="text-2xl font-extralight text-foreground tabular-nums">
                                {data.baseline[metric.key]}
                            </span>
                        </div>
                        <Slider
                            value={[data.baseline[metric.key]]}
                            onValueChange={(value) => handleSliderChange(metric.key, value)}
                            min={0}
                            max={100}
                            step={1}
                            className="w-full"
                        />
                        <div className="flex justify-between mt-1">
                            <span className="text-[10px] tracking-wider uppercase text-muted-foreground/50">
                                Low
                            </span>
                            <span className="text-[10px] tracking-wider uppercase text-muted-foreground/50">
                                High
                            </span>
                        </div>
                    </div>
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
                    onClick={onNext}
                    className="flex-1 py-3 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer"
                >
                    Continue
                </button>
            </div>
        </div>
    )
}
