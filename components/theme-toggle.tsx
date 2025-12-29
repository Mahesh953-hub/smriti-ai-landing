"use client"

import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ThemeToggleProps {
  isDark: boolean
  onToggle: () => void
}

export default function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  return (
    <Button
      onClick={onToggle}
      variant="ghost"
      size="icon"
      className="fixed top-6 right-6 z-50 rounded-full h-10 w-10 transition-all duration-200 hover:bg-opacity-20"
      style={{
        background: isDark ? "rgba(100, 200, 255, 0.1)" : "rgba(0, 0, 0, 0.1)",
      }}
    >
      {isDark ? <Sun size={20} style={{ color: "var(--accent-cyan)" }} /> : <Moon size={20} />}
    </Button>
  )
}
