"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Moon, Sun } from "lucide-react"

interface NavbarProps {
  onLoginClick: () => void
  onThemeToggle: () => void
  isDark: boolean
}

export default function Navbar({ onLoginClick, onThemeToggle, isDark }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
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
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled ? "glass-panel mx-2 sm:mx-4 top-4 left-2 sm:left-4 right-2 sm:right-4 max-w-none" : "w-full"
        }`}
      >
        <div
          className={`px-4 sm:px-6 py-4 flex items-center justify-between flex-wrap gap-3 sm:gap-0 ${!isScrolled ? "max-w-none" : ""}`}
        >
          {/* Logo */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <div className="w-8 sm:w-9 h-8 sm:h-9 rounded-xl bg-gradient-to-br from-pink-400/50 to-blue-500/30 flex items-center justify-center flex-shrink-0">
              <span className="text-xs sm:text-sm font-serif font-light" style={{ color: "var(--color-teal)" }}>
                Σ
              </span>
            </div>
            <span
              className="font-serif text-base sm:text-lg font-light tracking-wide hidden sm:inline"
              style={{ color: "var(--text-primary)" }}
            >
              Smriti
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 md:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs sm:text-sm transition-colors duration-200 hover:opacity-100"
                style={{ color: "var(--text-secondary)" }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side: Theme + Login */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              onClick={onThemeToggle}
              className="p-1.5 sm:p-2 rounded-lg transition-all duration-200 flex items-center justify-center flex-shrink-0"
              style={{
                background: "rgba(255, 255, 255, 0.1)",
                color: "var(--text-primary)",
              }}
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun size={18} className="sm:w-5 sm:h-5" style={{ color: "var(--color-yellow)" }} />
              ) : (
                <Moon size={18} className="sm:w-5 sm:h-5" style={{ color: "var(--color-blue)" }} />
              )}
            </button>

            <Button
              onClick={onLoginClick}
              className="rounded-full px-4 sm:px-6 h-8 sm:h-9 text-xs sm:text-sm font-medium transition-all duration-200 flex-shrink-0"
              style={{
                background: "var(--color-teal)",
                color: "#fff",
              }}
            >
              Login
            </Button>
          </div>
        </div>
      </nav>

      <div className="h-16 sm:h-20" />
    </>
  )
}
