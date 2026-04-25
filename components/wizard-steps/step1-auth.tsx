"use client"

import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"
import { getUserProfile } from "@/lib/firestore"

interface Step1AuthProps {
    data: {
        email: string
        password: string
    }
    onUpdate: (data: Partial<Step1AuthProps["data"]>) => void
    onNext: () => void
    onComplete?: () => void // For direct login to dashboard
}

export function Step1Auth({ data, onUpdate, onNext, onComplete }: Step1AuthProps) {
    const [isLoginMode, setIsLoginMode] = useState(true)
    const [confirmPassword, setConfirmPassword] = useState("")
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [isLoading, setIsLoading] = useState(false)
    const { signIn } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        const newErrors: Record<string, string> = {}
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!data.email) {
            newErrors.email = "Email is required"
        } else if (!emailRegex.test(data.email)) {
            newErrors.email = "Invalid email format"
        }

        if (!data.password) {
            newErrors.password = "Password is required"
        } else if (data.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters"
        }

        // Only validate confirm password in signup mode
        if (!isLoginMode && data.password !== confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match"
        }

        setErrors(newErrors)
        if (Object.keys(newErrors).length > 0) return

        setIsLoading(true)

        try {
            if (isLoginMode) {
                // LOGIN FLOW
                const loginResult = await signIn(data.email, data.password)

                if (loginResult.success) {
                    const auth = await import("@/lib/firebase").then(m => m.auth)
                    const user = auth.currentUser

                    if (user) {
                        const profile = await getUserProfile(user.uid)
                        if (profile) {
                            if (onComplete) {
                                onComplete()
                            } else {
                                window.location.href = "/dashboard"
                            }
                            return
                        }
                    }
                    // User exists but no profile (rare)
                    onNext()
                } else {
                    console.log("Login failed:", loginResult.errorCode)
                    setErrors({ password: "Incorrect password or email" })
                }
            } else {
                // SIGNUP FLOW
                // Just proceed to next step, actual signup happens at end
                onNext()
            }

        } catch (error: any) {
            console.error("Auth error:", error)
            setErrors({ email: "Authentication failed. Please try again." })
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="animate-[fadeIn_0.4s_ease-out]">
            <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground mb-3">
                    {isLoginMode ? "Welcome Back" : "Initialize System"}
                </h2>
                <p className="text-sm text-muted-foreground font-light mb-6">
                    {isLoginMode ? "Access your existing Cosmic OS" : "Begin your calibration journey"}
                </p>

                {/* Toggle */}
                <div className="flex p-1 bg-muted/30 rounded-lg w-full max-w-xs mx-auto mb-6">
                    <button
                        type="button"
                        onClick={() => { setIsLoginMode(true); setErrors({}); }}
                        className={`flex-1 py-2 text-xs font-medium rounded-md transition-all duration-300 ${isLoginMode ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground/70'}`}
                    >
                        Log In
                    </button>
                    <button
                        type="button"
                        onClick={() => { setIsLoginMode(false); setErrors({}); }}
                        className={`flex-1 py-2 text-xs font-medium rounded-md transition-all duration-300 ${!isLoginMode ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground/70'}`}
                    >
                        Sign Up
                    </button>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Email Address
                    </label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => onUpdate({ email: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                        placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                </div>

                {/* Password */}
                <div className="space-y-2">
                    <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                        Password
                    </label>
                    <input
                        type="password"
                        value={data.password}
                        onChange={(e) => onUpdate({ password: e.target.value })}
                        className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                        placeholder={isLoginMode ? "Enter your password" : "Create a password (min 8 chars)"}
                    />
                    {errors.password && <p className="text-xs text-destructive">{errors.password}</p>}
                </div>

                {/* Confirm Password - only for signup */}
                {!isLoginMode && (
                    <div className="space-y-2 animate-[fadeIn_0.3s_ease-out]">
                        <label className="block text-[11px] tracking-[0.1em] uppercase text-muted-foreground">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-3 bg-background border border-border/50 rounded-md text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-foreground/30 transition-colors"
                            placeholder="Re-enter password"
                        />
                        {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword}</p>}
                    </div>
                )}

                <div className="pt-6">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-3 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Processing..." : (isLoginMode ? "Access System" : "Continue Setup")}
                    </button>
                </div>
            </form>
        </div>
    )
}
