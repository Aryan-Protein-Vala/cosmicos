"use client"

import { useUI } from "@/contexts/ui-context"
import { InitializationWizard } from "@/components/initialization-wizard"

export function WizardWrapper() {
    const { isWizardOpen, setWizardOpen } = useUI()

    // Debug log to verify component mounting and state
    if (isWizardOpen) {
        console.log("🔮 WizardWrapper: Wizard is OPEN")
    }

    return (
        <InitializationWizard
            isOpen={isWizardOpen}
            onClose={() => {
                console.log("🔮 WizardWrapper: Closing Wizard")
                setWizardOpen(false)
            }}
        />
    )
}
