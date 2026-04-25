export function EmotionalMapPreview() {
    const points = [
        { x: 10, y: 60 },
        { x: 25, y: 45 },
        { x: 40, y: 70 },
        { x: 55, y: 55 },
        { x: 70, y: 75 },
        { x: 85, y: 65 },
    ]

    const pathData = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')

    return (
        <svg
            viewBox="0 0 100 100"
            className="w-full h-full opacity-70"
            preserveAspectRatio="none"
        >
            {/* Gradient background */}
            <defs>
                <linearGradient id="emotional-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.98 0 0)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="oklch(0.98 0 0)" stopOpacity="0" />
                </linearGradient>
            </defs>

            {/* Area under curve */}
            <path
                d={`${pathData} L 85 100 L 10 100 Z`}
                fill="url(#emotional-gradient)"
            />

            {/* Line */}
            <path
                d={pathData}
                fill="none"
                stroke="oklch(0.98 0 0)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.4"
            />

            {/* Dots */}
            {points.map((p, i) => (
                <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r="2"
                    fill="oklch(0.98 0 0)"
                    opacity="0.4"
                />
            ))}
        </svg>
    )
}
