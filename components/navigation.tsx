"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { InitializationWizard } from "./initialization-wizard"
import { CosmicLogo } from "./cosmic-logo"
import { useAuth } from "@/contexts/auth-context"
import { useUI } from "@/contexts/ui-context"

const modules = [
  { href: "/modules/life-pattern-graph", label: "Life Pattern Graph" },
  { href: "/modules/prediction-engine", label: "Prediction Engine" },
  { href: "/modules/relationship-dynamics", label: "Relationship Dynamics" },
  { href: "/modules/flow-state-calendar", label: "Flow State Calendar" },
  { href: "/modules/emotional-forecast", label: "Emotional Forecast" },
  { href: "/modules/behavioral-signal", label: "Behavioral Signal" },
]

export function Navigation() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [modulesOpen, setModulesOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const { user, loading } = useAuth()
  const { isWizardOpen, setWizardOpen, isMobileMenuOpen, setMobileMenuOpen } = useUI()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setModulesOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const links = [
    { href: "/", label: "Home" },
    { href: "/#philosophy", label: "Philosophy" },
    { href: "/#journey", label: "Journey" },
  ]

  if (pathname === "/dashboard") {
    return (
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 md:p-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        >
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="text-xs tracking-[0.15em] uppercase">Home</span>
        </Link>
      </nav>
    )
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "bg-background/90 backdrop-blur-md border-b border-border/30" : "bg-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-foreground font-medium tracking-[-0.03em] text-sm lg:text-base hover:opacity-70 transition-opacity"
            >
              <CosmicLogo size="sm" />
              COSMIC OS
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-[11px] tracking-[0.12em] uppercase transition-colors duration-300",
                    pathname === link.href ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}

              {loading ? (
                <div className="ml-4 w-32 h-9 bg-foreground/5 rounded-md animate-pulse" />
              ) : user ? (
                <Link
                  href="/dashboard"
                  className="ml-4 px-4 py-2 text-[11px] tracking-[0.12em] uppercase border border-border/50 rounded-md text-foreground hover:bg-foreground/5 hover:border-foreground/30 transition-all duration-300 cta-glow cursor-pointer"
                >
                  Dashboard
                </Link>
              ) : (
                <button
                  onClick={() => setWizardOpen(true)}
                  className="ml-4 px-4 py-2 text-[11px] tracking-[0.12em] uppercase border border-border/50 rounded-md text-foreground hover:bg-foreground/5 hover:border-foreground/30 transition-all duration-300 cta-glow cursor-pointer"
                >
                  Initialize System
                </button>
              )}
            </div>

            {/* Mobile Search & Menu */}
            <div className="flex items-center gap-4 md:hidden">
              <button
                onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Search"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground p-2 cursor-pointer"
                aria-label="Toggle menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border/30 bg-black/95 backdrop-blur-xl absolute left-0 right-0 px-6 border-b shadow-2xl">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 text-[11px] tracking-[0.12em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}

              <div className="py-3 border-t border-border/20 mt-2">
                <span className="block text-[10px] tracking-[0.15em] uppercase text-muted-foreground/50 mb-2">
                  Modules
                </span>
                {modules.map((module) => (
                  <Link
                    key={module.href}
                    href={module.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 pl-3 text-[11px] tracking-[0.08em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {module.label}
                  </Link>
                ))}
              </div>

              {loading ? (
                <div className="w-full mt-4 h-10 bg-foreground/5 rounded-md animate-pulse" />
              ) : user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full text-center mt-4 py-3 text-[11px] tracking-[0.12em] uppercase border border-border/50 rounded-md text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
                >
                  Dashboard
                </Link>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setWizardOpen(true)
                  }}
                  className="w-full mt-4 py-3 text-[11px] tracking-[0.12em] uppercase border border-border/50 rounded-md text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
                >
                  Initialize System
                </button>
              )}
            </div>
          )}
        </div>
      </nav>

      {/* Initialization Wizard */}
      <InitializationWizard isOpen={isWizardOpen} onClose={() => setWizardOpen(false)} />
    </>
  )
}
