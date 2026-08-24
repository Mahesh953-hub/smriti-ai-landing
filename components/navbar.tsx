"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import DemoBadge from "@/components/demo-badge"
import ThemeToggle from "@/components/theme-toggle"
import { useDemoModal } from "@/components/demo-modal-context"
import { homeSectionLinks } from "@/lib/site"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const openDemo = useDemoModal()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  /** Closes the panel and returns focus to the button that opened it. */
  const closeMenu = useCallback(() => {
    setMobileOpen(false)
    toggleRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!mobileOpen) return

    // Move focus into the panel, and close on Escape.
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu()
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [closeMenu, mobileOpen])

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        aria-label="Main"
        className={`fixed z-40 transition-all duration-500 ${
          isScrolled ? "top-4 left-4 right-4 glass-panel rounded-2xl" : "top-0 left-0 right-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4">
          {/* ---------- Logo ---------- */}
          <Link href="/" className="flex items-center gap-3" aria-label="Smriti home">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400/40 to-blue-500/30 flex items-center justify-center">
              <span className="font-serif text-sm" style={{ color: "var(--color-teal)" }} aria-hidden="true">
                Σ
              </span>
            </span>
            <span className="font-serif text-lg hidden sm:block" style={{ color: "var(--text-primary)" }}>
              Smriti
            </span>
            <DemoBadge />
          </Link>

          {/* ---------- Desktop Nav ---------- */}
          <div className="hidden lg:flex items-center gap-8">
            {homeSectionLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm transition-opacity hover:opacity-100"
                style={{ color: "var(--text-secondary)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ---------- Right Controls ---------- */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* No auth backend exists, so this opens the demo instead of a login form. */}
            <Button
              onClick={openDemo}
              className="hidden sm:inline-flex rounded-full px-6 h-9 text-sm"
              style={{ background: "var(--action-bg)", color: "var(--action-fg)" }}
            >
              Open demo
            </Button>

            {/* Disclosure button for the mobile panel below. */}
            <button
              ref={toggleRef}
              type="button"
              onClick={() => (mobileOpen ? closeMenu() : setMobileOpen(true))}
              className="lg:hidden p-2"
              aria-label="Menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={22} style={{ color: "var(--text-primary)" }} aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/*
        ================= MOBILE NAV PANEL =================
        A disclosure, not a modal: it does not claim `aria-modal`, so it does not
        owe the assistive-tech contract that goes with it (focus trap, inert
        background, scroll lock). It still moves focus in on open, closes on
        Escape or an outside click, and restores focus to the toggle.
      */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm" onClick={closeMenu} aria-hidden="true" />

          <div id="mobile-menu" className="fixed top-4 left-4 right-4 z-50 glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="font-serif text-lg">Smriti</span>
              <button ref={closeRef} type="button" onClick={closeMenu} aria-label="Close menu" className="p-1">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-4">
              {homeSectionLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base"
                  style={{ color: "var(--text-primary)" }}
                >
                  {link.label}
                </Link>
              ))}

              <Button
                onClick={() => {
                  setMobileOpen(false)
                  openDemo()
                }}
                className="sm:hidden mt-2 rounded-full px-6 h-10 text-sm"
                style={{ background: "var(--action-bg)", color: "var(--action-fg)" }}
              >
                Open demo
              </Button>
            </nav>
          </div>
        </>
      )}

      {/* Spacer */}
      <div className="h-20" />
    </>
  )
}
