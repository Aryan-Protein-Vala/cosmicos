"use client"

import { useEffect, useState } from "react"

export function CommandPaletteHint() {
    const [mounted, setMounted] = useState(false)
    const [isMac, setIsMac] = useState(false)

    useEffect(() => {
        setMounted(true)
        setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0)
    }, [])

    if (!mounted) return null

    return (
        <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
            <div className="module-card px-4 py-2 border border-border/30 bg-card/80 backdrop-blur-sm">
                <div className="flex items-center gap-2 text-[10px] tracking-[0.1em] uppercase text-muted-foreground/60 font-light">
                    <kbd className="px-1.5 py-0.5 bg-foreground/5 border border-border/30 rounded text-[9px]">
                        {isMac ? '⌘' : 'CTRL'}
                    </kbd>
                    <span className="text-muted-foreground/40">+</span>
                    <kbd className="px-1.5 py-0.5 bg-foreground/5 border border-border/30 rounded text-[9px]">
                        K
                    </kbd>
                    <span className="ml-2 text-muted-foreground/50">Command Palette</span>
                </div>
            </div>
        </div>
    )
}
