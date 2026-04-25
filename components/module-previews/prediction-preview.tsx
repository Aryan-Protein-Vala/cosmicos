export function PredictionPreview() {
    const predictions = [
        { time: "14:00" },
        { time: "16:30" },
        { time: "19:00" },
    ]

    return (
        <div className="flex flex-col gap-2 justify-center w-full px-4">
            {predictions.map((pred, index) => (
                <div
                    key={index}
                    className="flex items-center gap-3 text-[10px] opacity-70"
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground/30" />
                    <span className="text-muted-foreground/60 tracking-wider font-light">
                        {pred.time}
                    </span>
                    <div className="flex-1 h-px bg-border/30" />
                </div>
            ))}
        </div>
    )
}
