"use client"



import { ProtectedRoute } from "@/components/protected-route"
import { FadeIn } from "@/components/fade-in"
import { EmotionalCurveCard } from "@/components/dashboard/emotional-curve-card"
import { EnergyBatteryCard } from "@/components/dashboard/energy-battery-card"
import { CognitiveClarityCard } from "@/components/dashboard/cognitive-clarity-card"
import { EventPredictionCard } from "@/components/dashboard/event-prediction-card"
import { RelationshipPulseCard } from "@/components/dashboard/relationship-pulse-card"
import { SystemAlertsCard } from "@/components/dashboard/system-alerts-card"
import { DailyBriefing } from "@/components/dashboard/daily-briefing"
import { useEffect, useState, useLayoutEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { db } from "@/lib/firebase"
import { collection, doc, limit, onSnapshot, orderBy, query } from "firebase/firestore"

import { DashboardChat } from "@/components/dashboard/dashboard-chat"
import { KundliCard } from "@/components/dashboard/kundli-card"
import { DashboardCard } from "@/components/dashboard/dashboard-card" // Assuming this is a new component
import { RecentLogsCard } from "@/components/dashboard/recent-logs-card" // Assuming this is a new component

export default function DashboardPage() {
  const { user } = useAuth()
  const [userProfile, setUserProfile] = useState<any>(null)
  const [dailyLogs, setDailyLogs] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useLayoutEffect(() => {
    // Force scroll to top on mount and disable auto-restoration
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
    }
  }, [])

  useEffect(() => {
    if (!user) return

    // Subscribe to profile
    const unsubProfile = onSnapshot(doc(db, "users", user.uid), (doc) => {
      if (doc.exists()) {
        setUserProfile(doc.data())
      }
    })

    // Subscribe to logs
    const q = query(collection(db, "users", user.uid, "dailyLogs"), orderBy("date", "desc"), limit(7))
    const unsubLogs = onSnapshot(q, (snapshot) => {
      const logsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setDailyLogs(logsData)
      setLoading(false)
      // Ensure scroll is at top after content loads
      if (typeof window !== 'undefined') {
        window.scrollTo(0, 0)
      }
    })

    return () => {
      unsubProfile()
      unsubLogs()
    }
  }, [user])


  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-black text-white p-6 md:p-8" style={{ paddingTop: '160px' }}>
        <div className="max-w-7xl mx-auto space-y-6">
          <FadeIn>
            <div className="mb-12">
              <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">
                Life Operating System
              </span>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-extralight tracking-[-0.04em] text-foreground mt-3 mb-3">
                Dashboard
              </h1>
              <p className="text-sm text-muted-foreground font-light">
                Your life patterns decoded in real-time
              </p>
            </div>
          </FadeIn>

          <DailyBriefing />

          {/* Original Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-fr mb-8">
            <FadeIn delay={0.1}>
              <EmotionalCurveCard data={dailyLogs} />
            </FadeIn>

            <FadeIn delay={0.15}>
              <EnergyBatteryCard level={dailyLogs[0]?.energyLevel || 0} />
            </FadeIn>

            <FadeIn delay={0.2}>
              <CognitiveClarityCard score={dailyLogs[0]?.clarityScore || 0} />
            </FadeIn>

            <FadeIn delay={0.25} className="md:col-span-2">
              <EventPredictionCard logs={dailyLogs} />
            </FadeIn>

            <FadeIn delay={0.3}>
              <RelationshipPulseCard harmonyLevel={dailyLogs[0]?.relationshipHarmony || 75} />
            </FadeIn>

            <FadeIn delay={0.35} className="md:col-span-2 lg:col-span-3">
              <SystemAlertsCard alerts={dailyLogs[0]?.alerts || []} />
            </FadeIn>
          </div>

          {/* New Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 h-[600px]">
            {/* Kundli Chart */}
            <FadeIn delay={0.4} className="h-full">
              <KundliCard data={userProfile?.kundli} />
            </FadeIn>

            {/* Oracle Chat */}
            <FadeIn delay={0.45} className="h-full">
              <DashboardChat />
            </FadeIn>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}
