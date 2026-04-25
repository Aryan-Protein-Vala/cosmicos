"use client"

import { useState, useRef, useEffect } from "react"
import { toast } from "sonner"
import { useAuth } from "@/contexts/auth-context"

export function VoiceInput({ onComplete }: { onComplete?: () => void }) {
    const [isRecording, setIsRecording] = useState(false)
    const [isProcessing, setIsProcessing] = useState(false)
    const mediaRecorderRef = useRef<MediaRecorder | null>(null)
    const chunksRef = useRef<Blob[]>([])
    const { user } = useAuth()

    const startRecording = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
            mediaRecorderRef.current = new MediaRecorder(stream)
            chunksRef.current = []

            mediaRecorderRef.current.ondataavailable = (e) => {
                if (e.data.size > 0) {
                    chunksRef.current.push(e.data)
                }
            }

            mediaRecorderRef.current.onstop = async () => {
                const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" })
                await processAudio(audioBlob)
                stream.getTracks().forEach(track => track.stop())
            }

            mediaRecorderRef.current.start()
            setIsRecording(true)
        } catch (error) {
            console.error("Error accessing microphone:", error)
            toast.error("Could not access microphone")
        }
    }

    const stopRecording = () => {
        if (mediaRecorderRef.current && isRecording) {
            mediaRecorderRef.current.stop()
            setIsRecording(false)
        }
    }

    const processAudio = async (audioBlob: Blob) => {
        setIsProcessing(true)
        try {
            const formData = new FormData()
            formData.append("file", audioBlob)

            const token = await user?.getIdToken()
            const response = await fetch("/api/journal/process", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            })

            if (!response.ok) throw new Error("Processing failed")

            const data = await response.json()
            toast.success("Journal entry processed", {
                description: "Your cosmic patterns have been updated."
            })

            if (onComplete) onComplete()
        } catch (error) {
            console.error("Error processing audio:", error)
            toast.error("Failed to process journal entry")
        } finally {
            setIsProcessing(false)
        }
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={isProcessing}
                className={`relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${isRecording
                    ? "bg-red-500/20 text-red-500 scale-110"
                    : "bg-foreground/5 text-foreground hover:bg-foreground/10"
                    } ${isProcessing ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
            >
                {isProcessing ? (
                    <div className="w-6 h-6 border-2 border-foreground/30 border-t-foreground rounded-full animate-spin" />
                ) : isRecording ? (
                    <div className="w-6 h-6 rounded bg-current animate-pulse" />
                ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                )}

                {/* Recording Ripple */}
                {isRecording && (
                    <span className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" />
                )}
            </button>

            <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground/60 text-center max-w-[200px]">
                {isProcessing ? "Analyzing Patterns..." : isRecording ? "Listening..." : "Tap to record your thoughts, dreams, or energy state"}
            </p>
        </div>
    )
}
