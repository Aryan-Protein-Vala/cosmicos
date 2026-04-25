"use client"

import type React from "react"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FadeIn } from "@/components/fade-in"
import { Parallax } from "@/components/parallax"
import Link from "next/link"

interface ModulePageLayoutProps {
  title: string
  heroLine: string
  description: string
  whatItReveals: string
  whyItMatters: string
  howItFeels: string
  visualElement?: React.ReactNode
}

export function ModulePageLayout({
  title,
  heroLine,
  description,
  whatItReveals,
  whyItMatters,
  howItFeels,
  visualElement,
}: ModulePageLayoutProps) {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-24 md:pt-44 md:pb-36 relative overflow-hidden">
        <Parallax speed={0.15} className="absolute top-24 right-16 w-80 h-80 opacity-[0.015]">
          <div className="w-full h-full rounded-full border border-foreground/20" />
        </Parallax>

        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <FadeIn>
            <Link
              href="/#modules"
              className="cursor-pointer inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-[10px] tracking-[0.18em] uppercase mb-10 font-light"
            >
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              Back to Modules
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">{title}</span>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="mt-5 text-4xl md:text-5xl lg:text-6xl font-extralight tracking-[-0.04em] text-foreground max-w-3xl leading-[1.1]">
              {heroLine}
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mt-10 text-lg text-muted-foreground font-light leading-relaxed max-w-2xl">{description}</p>
          </FadeIn>
        </div>
      </section>

      {/* Visual Element */}
      {visualElement && (
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <FadeIn>{visualElement}</FadeIn>
          </div>
        </section>
      )}

      {/* What It Reveals */}
      <section className="py-20 md:py-28 border-t border-border/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">01</span>
              <h2 className="mt-4 text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground">
                What It Reveals
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-muted-foreground font-light leading-relaxed text-[15px]">{whatItReveals}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
      <section className="py-20 md:py-28 border-t border-border/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">02</span>
              <h2 className="mt-4 text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground">
                Why It Matters
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-muted-foreground font-light leading-relaxed text-[15px]">{whyItMatters}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* How It Feels */}
      <section className="py-20 md:py-28 border-t border-border/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-light">03</span>
              <h2 className="mt-4 text-2xl md:text-3xl font-extralight tracking-[-0.03em] text-foreground">
                How It Feels to Use It
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="text-muted-foreground font-light leading-relaxed text-[15px]">{howItFeels}</p>
            </FadeIn>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
