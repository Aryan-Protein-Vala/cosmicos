"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface UIContextType {
    isWizardOpen: boolean
    setWizardOpen: (open: boolean) => void
    isMobileMenuOpen: boolean
    setMobileMenuOpen: (open: boolean) => void
}

const UIContext = createContext<UIContextType | undefined>(undefined)

export function UIProvider({ children }: { children: ReactNode }) {
    const [isWizardOpen, setWizardOpen] = useState(false)
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <UIContext.Provider
            value={{
                isWizardOpen,
                setWizardOpen,
                isMobileMenuOpen,
                setMobileMenuOpen,
            }}
        >
            {children}
        </UIContext.Provider>
    )
}

export function useUI() {
    const context = useContext(UIContext)
    if (context === undefined) {
        throw new Error("useUI must be used within a UIProvider")
    }
    return context
}
