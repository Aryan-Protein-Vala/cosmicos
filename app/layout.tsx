"use client"

import type React from "react"
import { Inter, JetBrains_Mono } from "next/font/google"
import { ScrollToTop } from "@/components/scroll-to-top"
import { CommandPalette } from "@/components/command-palette"
import { CommandPaletteHint } from "@/components/command-palette-hint"
import { Navigation } from "@/components/navigation"
import { CosmicChat } from "@/components/cosmic-chat"
import { AuthProvider } from "@/contexts/auth-context"
import { UIProvider } from "@/contexts/ui-context"
import { WizardWrapper } from "@/components/wizard-wrapper"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <title>COSMIC OS — The Operating System for Your Life</title>
        <meta name="description" content="Pattern recognition for human behavior, mood, energy, emotion, and destiny. The next evolution of self-understanding." />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#0f0f0f" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        suppressHydrationWarning
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <div className="grain-overlay" aria-hidden="true" />
        <AuthProvider>
          <UIProvider>
            <CommandPalette />
            <Navigation />
            <CommandPaletteHint />
            <main className="min-h-screen">
              {children}
            </main>
          </UIProvider>
        </AuthProvider>
      </body>
    </html>
  )
}
