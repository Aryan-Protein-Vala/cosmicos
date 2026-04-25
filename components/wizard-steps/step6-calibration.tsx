"use client"

import { useEffect, useState } from "react"
import { Progress } from "@/components/ui/progress"

const calibrationSteps = [
    "Mapping energy patterns...",
    "Analyzing behavioral signals...",
    "Syncing cosmic timeline...",
    "Initializing prediction engine...",
    "Calibrating system core...",
]

interface Step6CalibrationProps {
    onComplete: () => void
}

export function Step6Calibration({ onComplete, performCalibration }: { onComplete: () => void, performCalibration: () => Promise<boolean> }) {
    const [progress, setProgress] = useState(0)
    const [status, setStatus] = useState<'calibrating' | 'success' | 'error'>('calibrating')
    const [currentStep, setCurrentStep] = useState(0)

    useEffect(() => {
        let mounted = true

        const runCalibration = async () => {
            // Start fake progress
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 90) return 90 // Hold at 90% until done
                    return prev + 1
                })
            }, 100)

            try {
                const success = await performCalibration()

                if (mounted) {
                    clearInterval(interval)
                    if (success) {
                        setProgress(100)
                        setStatus('success')
                        setTimeout(onComplete, 800)
                    } else {
                        setStatus('error')
                    }
                }
            } catch (e) {
                if (mounted) setStatus('error')
            }
        }

        runCalibration()

        return () => {
            mounted = false
        }
    }, [])

    useEffect(() => {
        const stepIndex = Math.floor((progress / 100) * calibrationSteps.length)
        setCurrentStep(Math.min(stepIndex, calibrationSteps.length - 1))
    }, [progress])

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] animate-[fadeIn_0.4s_ease-out]">
            {/* Cosmic Animation */}
            <div className="relative mb-12">
                <div className={`w-32 h-32 rounded-full border border-foreground/20 flex items-center justify-center ${status === 'error' ? 'border-destructive/50' : ''}`}>
                    <div className="w-24 h-24 rounded-full border border-foreground/30 flex items-center justify-center animate-pulse">
                        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${status === 'error' ? 'from-destructive/20 to-destructive/10' : 'from-foreground/10 to-foreground/5'} flex items-center justify-center`}>
                            {status === 'calibrating' && <div className="w-3 h-3 rounded-full bg-foreground/60 animate-ping" />}
                            {status === 'success' && <div className="w-3 h-3 rounded-full bg-green-500" />}
                            {status === 'error' && <div className="w-3 h-3 rounded-full bg-destructive" />}
                        </div>
                    </div>
                </div>
                {status === 'calibrating' && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-foreground/[0.02] to-transparent animate-[spin_3s_linear_infinite]" />
                )}
            </div>

            <h2 className="text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground mb-3 text-center">
                {status === 'calibrating' && "Calibrating System"}
                {status === 'success' && "Calibration Complete"}
                {status === 'error' && "Calibration Failed"}
            </h2>

            <p className="text-sm text-muted-foreground/60 font-light mb-8 text-center min-h-[20px]">
                {status === 'calibrating' && calibrationSteps[currentStep]}
                {status === 'success' && "System ready for initialization"}
                {status === 'error' && "Unable to connect to Cosmic Core"}
            </p>

            {status === 'error' ? (
                <button
                    onClick={() => window.location.reload()}
                    className="px-6 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-md text-xs transition-colors"
                >
                    Retry Connection
                </button>
            ) : (
                <div className="w-full max-w-md">
                    <Progress value={progress} className="h-1" />
                    <div className="flex justify-between mt-2">
                        <span className="text-[10px] tracking-wider uppercase text-muted-foreground/50">0%</span>
                        <span className="text-[10px] tracking-wider uppercase text-muted-foreground/50">{Math.round(progress)}%</span>
                        <span className="text-[10px] tracking-wider uppercase text-muted-foreground/50">100%</span>
                    </div>
                </div>
            )}
        </div>
    )
}
