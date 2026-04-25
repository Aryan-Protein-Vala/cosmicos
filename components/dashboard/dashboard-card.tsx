"use client"

interface DashboardCardProps {
    title: string
    score: number
    trend: string
}

export function DashboardCard({ title, score, trend }: DashboardCardProps) {
    return (
        <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="flex justify-between items-start mb-4">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">{title}</h3>
                <div className="px-2 py-1 rounded-full bg-green-500/20 border border-green-500/20 text-[10px] text-green-400">
                    {trend}
                </div>
            </div>

            <div className="flex items-baseline gap-2">
                <span className="text-5xl font-light text-white">{score}</span>
                <span className="text-sm text-white/40">/ 100</span>
            </div>

            <div className="mt-4 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                <div
                    className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${score}%` }}
                />
            </div>

            <p className="mt-4 text-xs text-white/40 font-light">
                Your resonance is increasing. The alignment with current transits is favorable.
            </p>
        </div>
    )
}
