"use client"

import { useEffect, useState } from "react"
import { Parallax } from "@/components/parallax"
import { FadeIn } from "@/components/fade-in"
import { CosmicLogo } from "@/components/cosmic-logo"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToNext = () => {
    const nextSection = document.getElementById("tagline")
    nextSection?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-background via-background to-background" />

      {/* Parallax floating elements */}
      <Parallax speed={0.2} className="absolute top-1/4 left-1/4 w-64 h-64 opacity-[0.015]">
        <div className="w-full h-full rounded-full border border-foreground/20" />
      </Parallax>
      <Parallax speed={0.4} className="absolute bottom-1/3 right-1/4 w-96 h-96 opacity-[0.01]">
        <div className="w-full h-full rounded-full border border-foreground/20" />
      </Parallax>
      <Parallax speed={0.6} className="absolute top-1/2 right-1/3 w-48 h-48 opacity-[0.02]">
        <div className="w-full h-full rounded-full border border-foreground/10" />
      </Parallax>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <FadeIn delay={0.1} direction="none">
          <div className="flex justify-center mb-4">
            <CosmicLogo size="lg" />
          </div>
        </FadeIn>

        <FadeIn delay={0.2} direction="none">
          <span className="inline-block text-[10px] tracking-[0.35em] uppercase text-muted-foreground mb-8 font-light">
            Life Operating System
          </span>
        </FadeIn>

        <FadeIn delay={0.4} direction="up">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight tracking-[-0.04em] text-foreground mb-6 text-balance leading-[1.1]">
            The Operating System
            <br />
            for Your Life.
          </h1>
        </FadeIn>

        <FadeIn delay={0.6} direction="up">
          <p className="text-base md:text-lg text-muted-foreground font-light tracking-wide max-w-2xl mx-auto mb-14 text-pretty leading-relaxed">
            Pattern recognition for human behavior, mood, energy, emotion, and destiny.
          </p>
        </FadeIn>

        <FadeIn delay={0.8} direction="up">
          <button
            onClick={scrollToNext}
            className="cta-glow cursor-pointer inline-flex items-center gap-3 px-8 py-4 border border-border/60 text-foreground text-[10px] tracking-[0.18em] uppercase transition-all duration-500 hover:border-foreground/40 hover:bg-foreground/[0.03] font-light"
          >
            Enter the System
            <svg className="w-4 h-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <FadeIn delay={1.4} direction="up">
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-muted-foreground/20 to-transparent" />
        </FadeIn>
      </div>
    </section>
  )
}
