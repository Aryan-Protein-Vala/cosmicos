import { useEffect, useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useUI } from "@/contexts/ui-context"
import { db } from "@/lib/firebase"
import { collection, query, where, getDocs, limit } from "firebase/firestore"
import { FadeIn } from "@/components/fade-in"

export function DailyBriefing() {
    const { user } = useAuth()
    const { setWizardOpen } = useUI()
    const [todayLog, setTodayLog] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const checkTodayLog = async () => {
            if (!user) return

            const startOfDay = new Date()
            startOfDay.setHours(0, 0, 0, 0)

            const q = query(
                collection(db, "users", user.uid, "dailyLogs"),
                where("date", ">=", startOfDay),
                limit(1)
            )

            const snapshot = await getDocs(q)
            if (!snapshot.empty) {
                setTodayLog(snapshot.docs[0].data())
            }
            setLoading(false)
        }

        checkTodayLog()
    }, [user])

    if (loading) return null

    return (
        <FadeIn>
            <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-background/50 to-background/30 border border-border/40 backdrop-blur-sm">
                <div className="flex items-start justify-between gap-6">
                    <div>
                        <h2 className="text-lg font-light text-foreground mb-2">
                            System Status: <span className={todayLog ? "text-green-400" : "text-amber-400"}>
                                {todayLog ? "Nominal" : "Calibration Required"}
                            </span>
                        </h2>
                        <p className="text-sm text-muted-foreground font-light leading-relaxed max-w-xl">
                            {todayLog
                                ? todayLog.summary || "System is running optimally. Peak creativity expected at 11:00 AM based on your current energy trajectory."
                                : "Daily biometric and astrological data missing. Please calibrate to ensure prediction accuracy."
                            }
                        </p>
                    </div>

                    {!todayLog && (
                        <div className="flex items-center gap-2 text-xs text-muted-foreground font-light">
                            <kbd className="px-2 py-1 text-[10px] tracking-wider bg-background/50 border border-border/30 rounded text-muted-foreground/80">⌘K</kbd>
                            <span>to calibrate</span>
                        </div>
                    )}
                </div>
            </div>
        </FadeIn>
    )
}
