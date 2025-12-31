"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Menu, X } from "lucide-react"

interface NavbarProps {
  onLoginClick: () => void
  onThemeToggle: () => void
  isDark: boolean
}

export default function Navbar({ onLoginClick, onThemeToggle, isDark }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false) // ✅ FIX: mobile menu state

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Product", href: "#product" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Research", href: "#research" },
    { label: "Developers", href: "#developers" },
    { label: "Blog", href: "#blog" },
    { label: "Docs", href: "/docs" },
  ]

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed z-40 transition-all duration-500 ${
          isScrolled
            ? "top-4 left-4 right-4 glass-panel rounded-2xl"
            : "top-0 left-0 right-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-4">
          {/* ---------- Logo ---------- */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400/40 to-blue-500/30 flex items-center justify-center">
              <span className="font-serif text-sm" style={{ color: "var(--color-teal)" }}>
                Σ
              </span>
            </div>
            <span className="font-serif text-lg hidden sm:block" style={{ color: "var(--text-primary)" }}>
              Smriti
            </span>
          </div>

          {/* ---------- Desktop Nav ---------- */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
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
            {/* Theme toggle */}
            <button
              onClick={onThemeToggle}
              className="p-2 rounded-lg"
              style={{ background: "rgba(255,255,255,0.1)" }}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun size={18} style={{ color: "var(--color-yellow)" }} />
              ) : (
                <Moon size={18} style={{ color: "var(--color-blue)" }} />
              )}
            </button>

            {/* Login */}
            <Button
              onClick={onLoginClick}
              className="rounded-full px-6 h-9 text-sm"
              style={{ background: "var(--color-teal)", color: "#fff" }}
            >
              Login
            </Button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2"
              aria-label="Open menu"
            >
              <Menu size={22} style={{ color: "var(--text-primary)" }} />
            </button>
          </div>
        </div>
      </nav>

      {/* ================= MOBILE NAV OVERLAY ================= */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">
          <div className="absolute top-4 left-4 right-4 glass-panel rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="font-serif text-lg">Smriti</span>
              <button onClick={() => setMobileOpen(false)}>
                <X size={20} />
              </button>
            </div>

            {/* ✅ FIX: nav links now visible on mobile */}
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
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
            </div>
          </div>
        </div>
      )}

      {/* Spacer */}
      <div className="h-20" />
    </>
  )
}
