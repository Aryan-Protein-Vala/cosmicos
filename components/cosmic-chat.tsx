"use client"

import { useState, useRef, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"

interface Message {
    id: string
    role: 'user' | 'assistant'
    content: string
}

export function CosmicChat() {
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [isOpen, setIsOpen] = useState(false)
    const [showContext, setShowContext] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const { user } = useAuth()

    // Drag state
    const [position, setPosition] = useState({ x: 0, y: 0 })
    const [isDragging, setIsDragging] = useState(false)
    const dragStartRef = useRef({ x: 0, y: 0 })
    const buttonRef = useRef<HTMLButtonElement>(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        scrollToBottom()
    }, [messages])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value)
    }

    // Pass auth token to API
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!input?.trim() || isLoading) return

        const currentInput = input
        setInput("") // Clear input immediately

        const userMessage: Message = { id: Date.now().toString(), role: 'user', content: currentInput }
        setMessages(prev => [...prev, userMessage])
        setIsLoading(true)

        try {
            const token = await user?.getIdToken()
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content }))
                })
            })

            if (!response.ok) throw new Error("Network response was not ok")

            const reader = response.body?.getReader()
            const decoder = new TextDecoder()

            if (!reader) return

            // Add placeholder for assistant
            const assistantMessageId = (Date.now() + 1).toString()
            setMessages(prev => [...prev, { id: assistantMessageId, role: 'assistant', content: '' }])

            while (true) {
                const { done, value } = await reader.read()
                if (done) break

                const chunk = decoder.decode(value, { stream: true })
                setMessages(prev => prev.map(m =>
                    m.id === assistantMessageId
                        ? { ...m, content: m.content + chunk }
                        : m
                ))
            }
        } catch (error) {
            console.error("Chat error:", error)
            // Optionally add an error message to the chat
        } finally {
            setIsLoading(false)
        }
    }

    const handleMouseDown = (e: React.MouseEvent) => {
        if (isOpen) return // Only drag when minimized (button)
        setIsDragging(true)
        dragStartRef.current = {
            x: e.clientX - position.x,
            y: e.clientY - position.y
        }
    }

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!isDragging) return
            setPosition({
                x: e.clientX - dragStartRef.current.x,
                y: e.clientY - dragStartRef.current.y
            })
        }

        const handleMouseUp = () => {
            setIsDragging(false)
            // Snap to nearest corner logic could go here
        }

        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove)
            window.addEventListener('mouseup', handleMouseUp)
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove)
            window.removeEventListener('mouseup', handleMouseUp)
        }
    }, [isDragging])

    // Prevent hydration mismatch
    if (!mounted) return null

    if (!isOpen) {
        return (
            <button
                ref={buttonRef}
                onMouseDown={handleMouseDown}
                onClick={(e) => {
                    // Prevent click if we were dragging
                    if (isDragging) return
                    setIsOpen(true)
                }}
                style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
                className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-black/90 border border-white/10 text-white flex items-center justify-center shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)] hover:scale-105 transition-transform duration-300 cursor-grab active:cursor-grabbing backdrop-blur-md"
            >
                <div className="absolute inset-0 rounded-full bg-white/5 animate-pulse" />
                <svg className="w-6 h-6 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
            </button>
        )
    }

    return (
        <div className="fixed bottom-6 right-6 z-50 w-[350px] md:w-[400px] h-[600px] max-h-[80vh] flex flex-col bg-black/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] animate-[slideUp_0.3s_ease-out] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 bg-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                    <span className="text-[10px] tracking-[0.2em] uppercase text-white/80 font-medium">
                        Cosmic Oracle
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowContext(!showContext)}
                        className="text-[9px] tracking-wider uppercase text-white/40 hover:text-white transition-colors"
                    >
                        {showContext ? "Hide Context" : "Show Context"}
                    </button>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-white/40 hover:text-white transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Context Panel */}
            {showContext && (
                <div className="p-4 bg-white/5 border-b border-white/10 text-[10px] font-mono text-white/60 max-h-32 overflow-y-auto custom-scrollbar">
                    <p className="mb-2 text-indigo-400">System Context Active:</p>
                    <ul className="list-disc list-inside space-y-1">
                        <li>User Profile Loaded</li>
                        <li>Recent Logs: {isLoading ? "Syncing..." : "Ready"}</li>
                        <li>Astrological Transits: Active</li>
                    </ul>
                </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-center p-4 opacity-60">
                        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                            <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <p className="text-sm text-white/60 font-light tracking-wide">
                            Ask the Oracle about your patterns, energy, or destiny.
                        </p>
                    </div>
                )}

                {messages.map((m) => (
                    <div
                        key={m.id}
                        className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                        <div
                            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm font-light leading-relaxed ${m.role === "user"
                                ? "bg-white text-black"
                                : "bg-white/10 text-white border border-white/10"
                                }`}
                        >
                            {m.content}
                        </div>
                    </div>
                ))}
                {isLoading && messages[messages.length - 1]?.role === 'user' && (
                    <div className="flex justify-start">
                        <div className="bg-white/5 rounded-2xl px-4 py-3 flex items-center gap-1 border border-white/10">
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                            <div className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={onSubmit} className="p-4 border-t border-white/10 bg-white/5">
                <div className="relative flex items-center">
                    <input
                        value={input || ""}
                        onChange={handleInputChange}
                        placeholder="Type your query..."
                        className="w-full bg-black/20 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-white/30 focus:bg-black/40 transition-all pr-12"
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input?.trim()}
                        className="absolute right-2 p-2 rounded-full bg-white text-black disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </form>
        </div>
    )
}
