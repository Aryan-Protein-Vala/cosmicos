"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { getUserProfile, updateUserProfile, UserProfile } from "@/lib/firestore"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FadeIn } from "@/components/fade-in"

export default function SettingsPage() {
    const { user } = useAuth()
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState("")
    const [formData, setFormData] = useState({
        name: "",
        dateOfBirth: "",
        timeOfBirth: "",
        locationOfBirth: "",
    })

    useEffect(() => {
        async function loadProfile() {
            if (user) {
                const profile = await getUserProfile(user.uid)
                if (profile) {
                    setFormData({
                        name: profile.name || "",
                        dateOfBirth: profile.dateOfBirth || "",
                        timeOfBirth: profile.timeOfBirth || "",
                        locationOfBirth: profile.locationOfBirth || "",
                    })
                }
            }
            setLoading(false)
        }
        loadProfile()
    }, [user])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user) return

        setSaving(true)
        setMessage("")

        const result = await updateUserProfile(user.uid, formData)

        if (result.success) {
            setMessage("Settings saved successfully")
        } else {
            setMessage("Failed to save settings")
        }
        setSaving(false)
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-background">
            <Navigation />

            <div className="pt-32 pb-24 md:pt-44 md:pb-36 max-w-2xl mx-auto px-6 lg:px-8">
                <FadeIn>
                    <h1 className="text-3xl md:text-4xl font-extralight tracking-[-0.04em] text-foreground mb-2">
                        System Settings
                    </h1>
                    <p className="text-muted-foreground font-light mb-12">
                        Manage your cosmic profile and preferences
                    </p>
                </FadeIn>

                <FadeIn delay={0.1}>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Identity Section */}
                        <div className="space-y-6 p-6 border border-border/30 bg-card/10 rounded-lg">
                            <h2 className="text-sm tracking-[0.15em] uppercase text-muted-foreground font-light mb-6">
                                Identity Calibration
                            </h2>

                            <div className="space-y-2">
                                <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                                        Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        value={formData.dateOfBirth}
                                        onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                                        Time of Birth
                                    </label>
                                    <input
                                        type="time"
                                        value={formData.timeOfBirth}
                                        onChange={(e) => setFormData({ ...formData, timeOfBirth: e.target.value })}
                                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                                    Location of Birth
                                </label>
                                <input
                                    type="text"
                                    value={formData.locationOfBirth}
                                    onChange={(e) => setFormData({ ...formData, locationOfBirth: e.target.value })}
                                    className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                                />
                            </div>
                        </div>

                        {message && (
                            <div className={`text-sm ${message.includes("success") ? "text-green-500" : "text-red-500"}`}>
                                {message}
                            </div>
                        )}

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={saving}
                                className="px-8 py-3 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer disabled:opacity-50"
                            >
                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>
                </FadeIn>
            </div>

            <Footer />
        </main>
    )
}
