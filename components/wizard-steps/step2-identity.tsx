"use client"

import { useState } from "react"

interface Step2IdentityProps {
    data: {
        name: string
        dateOfBirth: string
        timeOfBirth: string
        locationOfBirth: string
        pinCode: string
    }
    onUpdate: (data: Partial<Step2IdentityProps["data"]>) => void
    onNext: () => void
    onBack: () => void
}

export function Step2Identity({ data, onUpdate, onNext, onBack }: Step2IdentityProps) {
    const [errors, setErrors] = useState<Record<string, string>>({})

    const validateForm = () => {
        const newErrors: Record<string, string> = {}

        if (!data.name.trim()) newErrors.name = "Name is required"
        if (!data.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required"
        if (!data.timeOfBirth) newErrors.timeOfBirth = "Time of birth is required"
        if (!data.locationOfBirth.trim()) newErrors.locationOfBirth = "Location is required"
        if (!data.pinCode.trim()) newErrors.pinCode = "Pin code is required"

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (validateForm()) {
            onNext()
        }
    }

    return (
        <div className="animate-[fadeIn_0.4s_ease-out]">
            <div className="mb-10">
                <h2 className="text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground mb-3">
                    Identity Input
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                    Cosmic coordinates required for system calibration
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Full Name
                    </label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => onUpdate({ name: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                        placeholder="Enter your name"
                    />
                    {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
                </div>

                {/* Date of Birth */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Date of Birth
                    </label>
                    <input
                        type="date"
                        value={data.dateOfBirth}
                        onChange={(e) => onUpdate({ dateOfBirth: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                    />
                    {errors.dateOfBirth && <p className="text-xs text-destructive">{errors.dateOfBirth}</p>}
                </div>

                {/* Time of Birth */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Time of Birth
                    </label>
                    <input
                        type="time"
                        value={data.timeOfBirth}
                        onChange={(e) => onUpdate({ timeOfBirth: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                    />
                    {errors.timeOfBirth && <p className="text-xs text-destructive">{errors.timeOfBirth}</p>}
                </div>

                {/* Location of Birth */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Location of Birth
                    </label>
                    <input
                        type="text"
                        value={data.locationOfBirth}
                        onChange={(e) => onUpdate({ locationOfBirth: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                        placeholder="City, Country"
                    />
                    {errors.locationOfBirth && <p className="text-xs text-destructive">{errors.locationOfBirth}</p>}
                </div>

                {/* Pin Code */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Pin Code
                    </label>
                    <input
                        type="text"
                        value={data.pinCode}
                        onChange={(e) => onUpdate({ pinCode: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                        placeholder="Enter pin code"
                    />
                    {errors.pinCode && <p className="text-xs text-destructive">{errors.pinCode}</p>}
                </div>

                <div className="flex gap-4 pt-6">
                    <button
                        type="button"
                        onClick={onBack}
                        className="flex-1 py-3 border border-border/50 text-foreground text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/5 transition-all duration-300 cursor-pointer"
                    >
                        Back
                    </button>
                    <button
                        type="submit"
                        className="flex-1 py-3 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer"
                    >
                        Continue
                    </button>
                </div>
            </form>
        </div>
    )
}
