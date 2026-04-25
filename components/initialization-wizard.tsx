"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { createUserProfile } from "@/lib/firestore"
import { Step1Auth } from "./wizard-steps/step1-auth"
import { Step2Identity } from "./wizard-steps/step2-identity"
import { Step3Intent } from "./wizard-steps/step3-intent"
import { Step4Baseline } from "./wizard-steps/step4-baseline"
import { Step5Permissions } from "./wizard-steps/step5-permissions"
import { Step6Calibration } from "./wizard-steps/step6-calibration"
import { Step7Complete } from "./wizard-steps/step7-complete"

interface InitializationWizardProps {
    isOpen: boolean
    onClose: () => void
}

export function InitializationWizard({ isOpen, onClose }: InitializationWizardProps) {
    const [currentStep, setCurrentStep] = useState(1)
    const [authError, setAuthError] = useState("")
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        name: "",
        dateOfBirth: "",
        timeOfBirth: "",
        locationOfBirth: "",
        pinCode: "",
        intentions: [] as string[],
        baseline: {
            energy: 50,
            focus: 50,
            emotional: 50,
            social: 50,
            sleep: 50,
        },
        permissions: {
            healthData: false,
            calendar: false,
            notifications: false,
            location: false,
            activity: false,
        },
    })


    const router = useRouter()
    const { signUp, user } = useAuth()

    useEffect(() => {
        const loadUserProfile = async () => {
            if (isOpen && user) {
                try {
                    // Dynamic import to avoid SSR issues if any, but standard import is fine here usually.
                    // Using the imported db instance.
                    const { doc, getDoc } = await import("firebase/firestore")
                    const { db } = await import("@/lib/firebase")

                    const docRef = doc(db, "users", user.uid)
                    const docSnap = await getDoc(docRef)

                    if (docSnap.exists()) {
                        const data = docSnap.data()
                        setFormData(prev => ({
                            ...prev,
                            name: data.name || prev.name,
                            dateOfBirth: data.dateOfBirth || prev.dateOfBirth,
                            timeOfBirth: data.timeOfBirth || prev.timeOfBirth,
                            locationOfBirth: data.locationOfBirth || prev.locationOfBirth,
                            intentions: data.intentions || prev.intentions,
                            // Keep other fields as default or merge if needed
                        }))
                        // Skip to step 2 if we have data, or maybe step 6 if we want to auto-calibrate?
                        // For now, just skip auth.
                        if (currentStep === 1) setCurrentStep(2)
                    } else {
                        if (currentStep === 1) setCurrentStep(2)
                    }
                } catch (error) {
                    console.error("Error loading profile:", error)
                }
            }
        }
        loadUserProfile()
    }, [isOpen, user, currentStep])

    if (!isOpen) return null

    const totalSteps = 7
    const progress = (currentStep / totalSteps) * 100

    const handleNext = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(currentStep + 1)
        }
    }

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1)
        }
    }

    const handleCalibration = async (): Promise<boolean> => {
        try {
            const auth = await import("@/lib/firebase").then(m => m.auth)
            let user = auth.currentUser

            // If not logged in, create the user now (Deferred from Step 1)
            if (!user) {
                const result = await signUp(formData.email, formData.password)

                if (!result.success) {
                    setAuthError(result.error || "Failed to create account")
                    return false
                }
                user = auth.currentUser
            }

            if (user) {
                // 1. Create Profile
                await createUserProfile(user.uid, {
                    email: formData.email,
                    name: formData.name,
                    dateOfBirth: formData.dateOfBirth,
                    timeOfBirth: formData.timeOfBirth,
                    locationOfBirth: formData.locationOfBirth,
                    intentions: formData.intentions,
                    baseline: formData.baseline,
                    permissions: formData.permissions,
                })

                // 2. Trigger AI Calibration
                const token = await user.getIdToken()
                const response = await fetch('/api/calibrate', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        userId: user.uid,
                        profileData: formData
                    })
                })

                if (!response.ok) {
                    const errorData = await response.json()
                    console.error("Calibration API Error Details:", errorData)
                    throw new Error(errorData.error || "Calibration API failed")
                }

                return true
            }
            return false
        } catch (error) {
            console.error("Calibration error:", error)
            setAuthError("An error occurred during calibration")
            return false
        }
    }

    const handleFinalize = () => {
        onClose()
        router.push("/dashboard")
    }

    const updateFormData = (data: Partial<typeof formData>) => {
        setFormData((prev) => ({ ...prev, ...data }))
    }

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center animate-[fadeIn_0.3s_ease-out]">
            {/* Backdrop with grain */}
            <div className="absolute inset-0 bg-black/85 backdrop-blur-lg" />
            <div className="grain-overlay" />

            {/* Wizard Container */}
            <div className="relative z-10 w-full max-w-3xl mx-4 h-[90vh] max-h-[700px] flex flex-col">
                {/* Progress Bar */}
                <div className="mb-8 animate-[fadeIn_0.5s_ease-out]">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground/60">
                            System Initialization
                        </span>
                        <span className="text-[9px] tracking-wider text-muted-foreground/60">
                            {currentStep} / {totalSteps}
                        </span>
                    </div>
                    <div className="h-px bg-border/30 overflow-hidden">
                        <div
                            className="h-full bg-foreground/60 transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 border border-border/40 bg-[#0a0a0a]/95 backdrop-blur-xl rounded-lg shadow-2xl overflow-hidden flex flex-col">
                    <div className="flex-1 overflow-y-auto p-8">
                        {currentStep === 1 && (
                            user ? (
                                <div className="flex flex-col items-center justify-center h-full min-h-[300px] animate-pulse">
                                    <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin mb-4" />
                                    <p className="text-sm text-muted-foreground font-light tracking-wide">
                                        Retrieving Cosmic Identity...
                                    </p>
                                </div>
                            ) : (
                                <Step1Auth
                                    data={formData}
                                    onUpdate={updateFormData}
                                    onNext={handleNext}
                                    onComplete={handleFinalize}
                                />
                            )
                        )}
                        {currentStep === 2 && (
                            <Step2Identity
                                data={formData}
                                onUpdate={updateFormData}
                                onNext={handleNext}
                                onBack={handleBack}
                            />
                        )}
                        {currentStep === 3 && (
                            <Step3Intent
                                data={formData}
                                onUpdate={updateFormData}
                                onNext={handleNext}
                                onBack={handleBack}
                            />
                        )}
                        {currentStep === 4 && (
                            <Step4Baseline
                                data={formData}
                                onUpdate={updateFormData}
                                onNext={handleNext}
                                onBack={handleBack}
                            />
                        )}
                        {currentStep === 5 && (
                            <Step5Permissions
                                data={formData}
                                onUpdate={updateFormData}
                                onNext={handleNext}
                                onBack={handleBack}
                            />
                        )}
                        {currentStep === 6 && (
                            <Step6Calibration
                                onComplete={handleNext}
                                performCalibration={handleCalibration}
                            />
                        )}
                        {currentStep === 7 && (
                            <Step7Complete
                                onComplete={handleFinalize}
                            />
                        )}
                    </div>
                </div>

                {/* Close button (only on first step) */}
                {currentStep === 1 && (
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-muted-foreground/60 hover:text-foreground/80 transition-colors cursor-pointer"
                        aria-label="Close"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    )
}
