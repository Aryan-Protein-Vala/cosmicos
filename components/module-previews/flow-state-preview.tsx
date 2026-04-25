export function FlowStatePreview() {
    const days = [65, 42, 88, 75, 55, 92, 70] // 7 days of productivity

    return (
        <div className="flex items-end justify-center gap-2 h-full">
            {days.map((value, index) => (
                <div key={index} className="flex flex-col items-center gap-1">
                    <div
                        className="w-8 rounded-t transition-all duration-300 hover:opacity-80"
                        style={{
                            height: `${value}%`,
                            background: `linear-gradient(to top, oklch(0.98 0 0 / 0.1), oklch(0.98 0 0 / 0.3))`,
                        }}
                    />
                    <div className="text-[8px] text-muted-foreground/40 uppercase tracking-wider">
                        {["M", "T", "W", "T", "F", "S", "S"][index]}
                    </div>
                </div>
            ))}
        </div>
    )
}
