export function LifePatternPreview() {
    // Create a wave/rhythm pattern visualization
    const points = []
    for (let i = 0; i <= 100; i += 5) {
        const y = 50 + Math.sin(i / 10) * 20 + Math.sin(i / 15) * 10
        points.push({ x: i, y })
    }

    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <svg
                viewBox="0 0 100 100"
                className="w-full h-24 opacity-70"
                preserveAspectRatio="xMidYMid meet"
            >
                {/* Wave pattern showing rhythm */}
                <path
                    d={pathData}
                    fill="none"
                    stroke="oklch(0.98 0 0)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.4"
                />

                {/* Dots at key points */}
                {points
                    .filter((_, i) => i % 4 === 0)
                    .map((p, i) => (
                        <circle
                            key={i}
                            cx={p.x}
                            cy={p.y}
                            r="1.5"
                            fill="oklch(0.98 0 0)"
                            opacity="0.3"
                        />
                    ))}
            </svg>
        </div>
    )
}
