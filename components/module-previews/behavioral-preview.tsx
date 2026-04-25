export function BehavioralPreview() {
    const behaviors = [
        { label: "Focus", value: 75 },
        { label: "Social", value: 45 },
        { label: "Active", value: 88 },
        { label: "Rest", value: 60 },
    ]

    return (
        <div className="flex items-end justify-center gap-3 h-full px-4">
            {behaviors.map((behavior, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                    <div className="relative w-6">
                        <div className="w-full h-20 flex items-end">
                            <div
                                className="w-full rounded-t transition-all duration-300"
                                style={{
                                    height: `${behavior.value}%`,
                                    background: `linear-gradient(to top, oklch(0.98 0 0 / 0.1), oklch(0.98 0 0 / 0.3))`,
                                }}
                            />
                        </div>
                    </div>
                    <span className="text-[7px] text-muted-foreground/40 uppercase tracking-wider">
                        {behavior.label}
                    </span>
                </div>
            ))}
        </div>
    )
}
