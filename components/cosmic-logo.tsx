"use client"

import { cn } from "@/lib/utils"

interface CosmicLogoProps {
  size?: "sm" | "md" | "lg" | "hero"
  className?: string
}

export function CosmicLogo({ size = "md", className }: CosmicLogoProps) {
  const sizes = {
    sm: "w-6 h-6",
    md: "w-10 h-10",
    lg: "w-16 h-16",
    hero: "w-24 h-24",
  }

  return (
    <svg viewBox="0 0 100 100" className={cn(sizes[size], className)} fill="none">
      {/* Core sphere with concentric rings */}
      <circle cx="50" cy="50" r="16" className="stroke-foreground/50" strokeWidth="1" />
      <circle cx="50" cy="50" r="11" className="stroke-foreground/40" strokeWidth="0.75" />
      <circle cx="50" cy="50" r="6" className="stroke-foreground/30" strokeWidth="0.5" />
      <circle cx="50" cy="50" r="2.5" className="fill-foreground/70" />

      {/* Primary orbital ring - tilted ellipse */}
      <ellipse
        cx="50"
        cy="50"
        rx="38"
        ry="14"
        className="stroke-foreground/45"
        strokeWidth="0.75"
        transform="rotate(-25 50 50)"
      />

      {/* Orbital nodes - pattern signal points */}
      <circle cx="16" cy="38" r="2" className="fill-foreground/60" />
      <circle cx="84" cy="62" r="2" className="fill-foreground/60" />
      <circle cx="50" cy="36" r="1.5" className="fill-foreground/50" />

      {/* Scattered signal points */}
      <circle cx="22" cy="18" r="1" className="fill-foreground/30" />
      <circle cx="80" cy="24" r="0.8" className="fill-foreground/25" />
      <circle cx="76" cy="82" r="1" className="fill-foreground/30" />
      <circle cx="28" cy="78" r="0.8" className="fill-foreground/25" />
      <circle cx="90" cy="45" r="0.6" className="fill-foreground/20" />
      <circle cx="10" cy="55" r="0.6" className="fill-foreground/20" />
    </svg>
  )
}
