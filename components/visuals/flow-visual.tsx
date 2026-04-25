"use client"

import { useEffect, useState } from "react"

export function FlowVisual() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="relative w-full h-64 md:h-80 border border-border/30 bg-card/10 overflow-hidden p-8">
      <div className="grid grid-cols-7 gap-1.5 h-full items-end">
        {Array.from({ length: 28 }).map((_, i) => {
          const intensity = Math.sin((i / 28) * Math.PI * 2) * 0.5 + 0.5
          const height = 15 + intensity * 65
          return (
            <div key={i} className="flex flex-col justify-end items-center gap-1 h-full">
              <div
                className="w-full bg-foreground/8 transition-all duration-700"
                style={{
                  height: mounted ? `${height}%` : "0%",
                  transitionDelay: `${i * 30}ms`,
                }}
              />
              {i % 7 === 0 && (
                <span className="text-[8px] text-muted-foreground/60 font-light">{Math.floor(i / 7) + 1}w</span>
              )}
            </div>
          )
        })}
      </div>
      <div className="absolute bottom-4 left-4 text-[9px] tracking-[0.25em] uppercase text-muted-foreground font-light">
        Energy Cycles
      </div>
    </div>
  )
}
