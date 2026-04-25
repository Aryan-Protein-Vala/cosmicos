"use client"

import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { useAuth } from "@/contexts/auth-context"
import { useUI } from "@/contexts/ui-context"

interface CommandItemType {
    name: string
    icon: string
    action: string
    shortcut?: string
}

interface CommandGroupType {
    group: string
    items: CommandItemType[]
}

const commands: CommandGroupType[] = [
    {
        group: "Navigation",
        items: [
            { name: "Open Life Dashboard", icon: "dashboard", action: "/dashboard", shortcut: "D" },
            { name: "View Modules", icon: "grid", action: "/#modules", shortcut: "M" },
            { name: "Philosophy", icon: "book", action: "/#philosophy", shortcut: "P" },
            { name: "Journey", icon: "map", action: "/#journey", shortcut: "J" },
        ],
    },
    {
        group: "Modules",
        items: [
            { name: "Open Life Pattern Graph", icon: "activity", action: "/modules/life-pattern-graph" },
            { name: "Open Prediction Engine", icon: "zap", action: "/modules/prediction-engine" },
            { name: "Open Relationship Module", icon: "users", action: "/modules/relationship-dynamics" },
            { name: "Flow State Calendar", icon: "calendar", action: "/modules/flow-state-calendar" },
            { name: "Emotional Forecast", icon: "heart", action: "/modules/emotional-forecast" },
            { name: "Behavioral Signals", icon: "activity", action: "/modules/behavioral-signal" },
        ],
    },
    {
        group: "System",
        items: [
            { name: "Start Calibration", icon: "settings", action: "calibration" },
            { name: "System Settings", icon: "sliders", action: "/settings" },
            { name: "Log Out", icon: "logout", action: "logout" },
        ],
    },
]

const getIcon = (type: string) => {
    switch (type) {
        case "dashboard":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            )
        case "grid":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            )
        case "book":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            )
        case "map":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
            )
        case "zap":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            )
        case "users":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        case "calendar":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            )
        case "heart":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            )
        case "activity":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
            )
        case "settings":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            )
        case "sliders":
            return (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
            )
        default:
            return null
    }
}

export function CommandPalette() {
    const [open, setOpen] = useState(false)
    const router = useRouter()
    const { signOut } = useAuth()
    const { setWizardOpen } = useUI()

    const runCommand = useCallback((command: () => unknown) => {
        setOpen(false)
        command()
    }, [])

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        if ((e.metaKey || e.ctrlKey) && e.key === "k") {
            console.log("⌘+K detected")
            e.preventDefault()
            setOpen((prev) => !prev)
        }
        if (e.key === "Escape") {
            e.preventDefault()
            setOpen(false)
        }
    }, [])

    useEffect(() => {
        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [handleKeyDown])

    // Shortcuts for navigation
    useEffect(() => {
        const handleShortcuts = (e: KeyboardEvent) => {
            // Only trigger if no input is focused and command palette is NOT open
            if (
                document.activeElement?.tagName === "INPUT" ||
                document.activeElement?.tagName === "TEXTAREA" ||
                open
            ) {
                return
            }

            switch (e.key.toUpperCase()) {
                case "D":
                    router.push("/dashboard")
                    break
                case "M":
                    {
                        const element = document.getElementById("modules")
                        element?.scrollIntoView({ behavior: "smooth" })
                    }
                    break
                case "P":
                    {
                        const element = document.getElementById("philosophy")
                        element?.scrollIntoView({ behavior: "smooth" })
                    }
                    break
                case "J":
                    {
                        const element = document.getElementById("journey")
                        element?.scrollIntoView({ behavior: "smooth" })
                    }
                    break
            }
        }

        document.addEventListener("keydown", handleShortcuts)
        return () => document.removeEventListener("keydown", handleShortcuts)
    }, [open, router])

    const handleSelect = (action: string) => {
        setOpen(false)

        if (action === "calibration") {
            setWizardOpen(true)
            setOpen(false)
            return
        }

        if (action === "logout") {
            signOut()
            router.push("/")
            return
        }

        if (action.startsWith("/#")) {
            // Scroll to section
            const element = document.getElementById(action.slice(2))
            element?.scrollIntoView({ behavior: "smooth" })
        } else {
            // Navigate to route
            router.push(action)
        }
    }

    if (!open) return null

    return (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-[20vh] animate-[fadeIn_0.2s_ease-out]">
            {/* Backdrop with grain */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
                onClick={() => setOpen(false)}
            />
            <div className="grain-overlay" />

            {/* Command Dialog */}
            <div className="relative z-10 w-full max-w-2xl mx-4 animate-[slideUp_0.3s_ease-out]">
                <Command className="border border-border/40 bg-[#0a0a0a]/95 backdrop-blur-xl rounded-lg shadow-2xl overflow-hidden">
                    <div className="border-b border-border/30 px-4 py-3">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full bg-foreground/60 animate-pulse" />
                                <span className="text-[9px] tracking-[0.15em] uppercase text-muted-foreground/60">
                                    Command Palette
                                </span>
                            </div>
                            <kbd className="ml-auto px-2 py-0.5 text-[9px] tracking-wider uppercase bg-background/50 border border-border/30 rounded text-muted-foreground/60">
                                ESC
                            </kbd>
                        </div>
                        <CommandInput
                            placeholder="Search commands..."
                            className="border-0 bg-transparent text-sm placeholder:text-muted-foreground/40 focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>

                    <CommandList className="max-h-[400px] overflow-y-auto p-2">
                        <CommandEmpty className="py-8 text-center">
                            <p className="text-sm text-muted-foreground/60">No commands found</p>
                        </CommandEmpty>

                        {commands.map((group) => (
                            <CommandGroup
                                key={group.group}
                                heading={group.group}
                                className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:tracking-[0.15em] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-muted-foreground/50 [&_[cmdk-group-heading]]:font-light [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2"
                            >
                                {group.items.map((item) => (
                                    <CommandItem
                                        key={item.name}
                                        onSelect={() => handleSelect(item.action)}
                                        className="group/item flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded hover:bg-foreground/[0.05] transition-colors duration-200 aria-selected:bg-foreground/[0.08]"
                                    >
                                        <div className="text-muted-foreground/60 group-hover/item:text-foreground/60 transition-colors">
                                            {getIcon(item.icon)}
                                        </div>
                                        <span className="flex-1 text-sm text-foreground/90 group-hover/item:text-foreground transition-colors">
                                            {item.name}
                                        </span>
                                        {item.shortcut && (
                                            <kbd className="px-1.5 py-0.5 text-[9px] tracking-wider bg-background/50 border border-border/30 rounded text-muted-foreground/50">
                                                {item.shortcut}
                                            </kbd>
                                        )}
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        ))}

                        {/* New System commands */}
                        <CommandGroup heading="System" className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:tracking-[0.15em] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:text-muted-foreground/50 [&_[cmdk-group-heading]]:font-light [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2">
                            <CommandItem onSelect={() => runCommand(() => setWizardOpen(true))} className="group/item flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded hover:bg-foreground/[0.05] transition-colors duration-200 aria-selected:bg-foreground/[0.08]">
                                <div className="mr-2 flex h-4 w-4 items-center justify-center">
                                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
                                </div>
                                <span className="flex-1 text-sm text-foreground/90 group-hover/item:text-foreground transition-colors">Start Calibration</span>
                            </CommandItem>
                            <CommandItem onSelect={() => runCommand(() => router.push("/settings"))} className="group/item flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded hover:bg-foreground/[0.05] transition-colors duration-200 aria-selected:bg-foreground/[0.08]">
                                <div className="mr-2 flex h-4 w-4 items-center justify-center">
                                    <div className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                                </div>
                                <span className="flex-1 text-sm text-foreground/90 group-hover/item:text-foreground transition-colors">System Settings</span>
                            </CommandItem>
                            <CommandItem onSelect={() => runCommand(() => {
                                // Trigger voice input modal (requires global state or event)
                                // For now, we'll navigate to dashboard where the briefing component handles it
                                router.push("/dashboard")
                            })} className="group/item flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded hover:bg-foreground/[0.05] transition-colors duration-200 aria-selected:bg-foreground/[0.08]">
                                <div className="mr-2 flex h-4 w-4 items-center justify-center">
                                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                </div>
                                <span className="flex-1 text-sm text-foreground/90 group-hover/item:text-foreground transition-colors">Log Status</span>
                            </CommandItem>
                            <CommandItem onSelect={() => runCommand(() => {
                                // Simulate future logic
                                // For MVP, we'll just show a toast
                                // In a real app, this would open a date picker
                            })} className="group/item flex items-center gap-3 px-3 py-2.5 cursor-pointer rounded hover:bg-foreground/[0.05] transition-colors duration-200 aria-selected:bg-foreground/[0.08]">
                                <div className="mr-2 flex h-4 w-4 items-center justify-center">
                                    <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                                </div>
                                <span className="flex-1 text-sm text-foreground/90 group-hover/item:text-foreground transition-colors">Simulate Future</span>
                            </CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </div>
        </div>
    )
}
