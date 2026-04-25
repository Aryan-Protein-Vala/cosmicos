"use client"

import { useEffect, useState } from "react"

export function BehavioralVisual() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const layers = [
    { label: "Identity", size: 100 },
    { label: "Patterns", size: 75 },
    { label: "Signals", size: 50 },
    { label: "Core", size: 25 },
  ]

  return (
    <div className="relative w-full h-64 md:h-80 border border-border/30 bg-card/10 overflow-hidden flex items-center justify-center">
      <div className="relative w-64 h-64">
        {layers.map((layer, i) => (
          <div
            key={layer.label}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/8 flex items-center justify-center transition-all duration-1000"
            style={{
              width: mounted ? layer.size * 2.2 : 0,
              height: mounted ? layer.size * 2.2 : 0,
              opacity: mounted ? 1 : 0,
              transitionDelay: `${i * 150}ms`,
            }}
          >
            {i === layers.length - 1 && (
              <span className="text-[8px] tracking-[0.2em] uppercase text-muted-foreground/40 font-light">
                {layer.label}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-4 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-light">
        Signal Architecture
      </div>
    </div>
  )
}
