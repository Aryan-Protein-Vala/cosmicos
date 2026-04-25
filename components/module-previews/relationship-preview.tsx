export function RelationshipPreview() {
    return (
        <div className="flex items-center justify-center gap-8 h-full">
            {/* Node 1 */}
            <div className="relative">
                <div className="w-10 h-10 rounded-full border border-foreground/20 bg-foreground/5 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-foreground/40" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3">
                    <div className="w-3 h-3 rounded-full bg-foreground/20 animate-ping absolute" />
                    <div className="w-3 h-3 rounded-full bg-foreground/40 relative" />
                </div>
            </div>

            {/* Connection */}
            <svg width="40" height="4" className="opacity-60">
                <line
                    x1="0"
                    y1="2"
                    x2="40"
                    y2="2"
                    stroke="oklch(0.98 0 0)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                />
            </svg>

            {/* Node 2 */}
            <div className="relative">
                <div className="w-10 h-10 rounded-full border border-foreground/20 bg-foreground/5 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-foreground/40" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3">
                    <div className="w-3 h-3 rounded-full bg-foreground/20 animate-ping absolute animation-delay-300" />
                    <div className="w-3 h-3 rounded-full bg-foreground/40 relative" />
                </div>
            </div>
        </div>
    )
}
