"use client"

import { useEffect, useState } from "react"
import { FadeIn } from "@/components/fade-in"

const taglines = [
  "Your Life. Decoded.",
  "Patterns beneath your patterns.",
  "Predictive by design.",
  "Behavior × Cosmic Timelines.",
  "The next evolution of self-understanding.",
]

export function TaglineStrip() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % taglines.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section id="tagline" className="py-28 md:py-36 border-y border-border/20">
      <FadeIn>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="relative h-8 overflow-hidden">
            {taglines.map((tagline, index) => (
              <p
                key={tagline}
                className={`absolute inset-0 flex items-center justify-center text-[11px] md:text-sm tracking-[0.25em] uppercase text-muted-foreground font-light transition-all duration-1000 ease-out ${
                  index === currentIndex ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {tagline}
              </p>
            ))}
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
