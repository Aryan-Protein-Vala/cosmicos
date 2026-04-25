"use client"

import { Switch } from "@/components/ui/switch"

const permissions = [
    { key: "healthData", label: "Health Data", description: "Sleep, activity, biometrics" },
    { key: "calendar", label: "Calendar Access", description: "Events, meetings, scheduling" },
    { key: "notifications", label: "Notifications", description: "Insights and predictions" },
    { key: "location", label: "Location Services", description: "Environmental context" },
    { key: "activity", label: "Activity Tracking", description: "Movement and behavior patterns" },
]

interface Step5PermissionsProps {
    data: {
        permissions: {
            healthData: boolean
            calendar: boolean
            notifications: boolean
            location: boolean
            activity: boolean
        }
    }
    onUpdate: (data: Partial<Step5PermissionsProps["data"]>) => void
    onNext: () => void
    onBack: () => void
}

export function Step5Permissions({ data, onUpdate, onNext, onBack }: Step5PermissionsProps) {
    const handleToggle = (key: string) => {
        onUpdate({
            permissions: {
                ...data.permissions,
                [key]: !data.permissions[key],
            },
        })
    }

    return (
        <div className="animate-[fadeIn_0.4s_ease-out]">
            <div className="mb-10">
                <h2 className="text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground mb-3">
                    Permissions
                </h2>
                <p className="text-sm text-muted-foreground font-light">
                    Grant access for optimal pattern recognition
                </p>
            </div>

            <div className="space-y-4 mb-8">
                {permissions.map((permission, index) => (
                    <div
                        key={permission.key}
                        className="flex items-start justify-between p-4 border border-border/30 rounded-lg bg-background/30 hover:bg-background/50 transition-colors animate-[slideUp_0.4s_ease-out]"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <div className="flex-1">
                            <div className="text-sm font-normal text-foreground mb-1">
                                {permission.label}
                            </div>
                            <div className="text-[11px] text-muted-foreground/60 font-light">
                                {permission.description}
                            </div>
                        </div>
                        <Switch
                            checked={data.permissions[permission.key]}
                            onCheckedChange={() => handleToggle(permission.key)}
                        />
                    </div>
                ))}
            </div>

            <div className="flex gap-3">
                <button
                    onClick={onBack}
                    className="px-6 py-3 border border-border/50 text-foreground text-sm font-normal rounded-md hover:border-foreground/30 hover:bg-foreground/[0.03] transition-colors cursor-pointer"
                >
                    Back
                </button>
                <button
                    onClick={onNext}
                    className="flex-1 py-3 bg-foreground text-background text-sm font-normal tracking-[-0.01em] rounded-md hover:bg-foreground/90 transition-all duration-300 cta-glow cursor-pointer"
                >
                    Continue
                </button>
            </div>
        </div>
    )
}
