"use client"

interface Log {
    id: string
    date: any // Firestore timestamp
    energyLevel?: number
    clarityScore?: number
    mood?: string
    summary?: string
}

interface RecentLogsCardProps {
    logs: Log[]
}

export function RecentLogsCard({ logs }: RecentLogsCardProps) {
    return (
        <div className="h-full bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-medium text-white/60 uppercase tracking-wider">Recent Signals</h3>
                <button className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors">View All</button>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                {logs.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                        <p className="text-xs">No signals recorded yet.</p>
                    </div>
                ) : (
                    logs.map((log) => (
                        <div key={log.id} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-xs text-white/80 font-medium">
                                    {log.date?.toDate ? log.date.toDate().toLocaleDateString() : 'Unknown Date'}
                                </span>
                                <div className="flex gap-2">
                                    {log.energyLevel && (
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300">
                                            E: {log.energyLevel}
                                        </span>
                                    )}
                                    {log.clarityScore && (
                                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300">
                                            C: {log.clarityScore}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <p className="text-xs text-white/40 line-clamp-2 font-light">
                                {log.summary || "No summary available for this entry."}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
