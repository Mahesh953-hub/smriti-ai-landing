"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

interface ThemeToggleProps {
  className?: string
}

/**
 * Single source of truth for theme switching. `next-themes` owns the class on
 * <html> and the pre-hydration script, which is what keeps the first paint from
 * flashing the light theme.
 *
 * The icons swap with the `dark:` variant instead of client state, so the button
 * is correct on the very first render (no mount flicker, no hydration mismatch).
 */
export default function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { setTheme } = useTheme()

  const toggle = () => {
    const isDark = document.documentElement.classList.contains("dark")
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`control-surface p-2 rounded-lg transition-colors ${className}`}
      aria-label="Toggle light and dark theme"
      title="Toggle light and dark theme"
    >
      <Sun size={18} className="hidden dark:block" style={{ color: "var(--color-yellow)" }} aria-hidden="true" />
      <Moon size={18} className="block dark:hidden" style={{ color: "var(--color-blue)" }} aria-hidden="true" />
    </button>
  )
}
