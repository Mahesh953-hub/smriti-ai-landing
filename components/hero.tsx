"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

interface HeroProps {
  onLoginClick: () => void
}

const heroLines = [
  "Intelligence fades without memory.",
  "Context is intelligence. Memory preserves it.",
  "AI doesn't fail — context does.",
]

export default function Hero({ onLoginClick }: HeroProps) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % heroLines.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative">
      {/* Background gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-32 right-1/4 w-96 h-96 blur-3xl opacity-15"
          style={{ background: "var(--color-pink)" }}
        />
        <div
          className="absolute bottom-32 left-1/3 w-80 h-80 blur-3xl opacity-10"
          style={{ background: "var(--color-blue)" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-3xl">
        {/* Eyebrow */}
        <p
          className="text-xs tracking-widest uppercase mb-6"
          style={{ color: "var(--color-teal)" }}
        >
          Memory Infrastructure
        </p>

        {/* ================= HERO HEADLINE ================= */}
        <h1
          className="
            text-4xl sm:text-5xl md:text-6xl font-light mb-8
            relative overflow-hidden
            min-h-[4.5rem] sm:min-h-[6rem] md:min-h-[7.5rem]
          "
          style={{ color: "var(--text-primary)" }}
        >
          {/* 
            FIX #1:
            - Replaced `h-24` with responsive `min-h-*`
            - Prevents serif glyph clipping on mobile
          */}
          <span
            key={index}
            className="absolute inset-0 flex items-center justify-center text-center px-2"
            style={{
              animation: "heroFade 4.5s ease-in-out forwards",
            }}
          >
            {/* 
              FIX #2:
              - Added `px-2` so long lines don’t touch edges
              - Prevents visual cropping on narrow screens
            */}
            {heroLines[index]}
          </span>
        </h1>

        {/* Subtext */}
        <p
          className="text-base mb-10 max-w-2xl mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          Smriti enables AI systems to retain, recall, and evolve from interactions.
          True intelligence requires memory.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={onLoginClick}
            className="rounded-full px-8 py-3 font-medium"
            style={{
              background: `linear-gradient(90deg, var(--color-teal), var(--color-blue), var(--color-pink))`,
              color: "#fff",
              backgroundSize: "200% 100%",
              animation: "gradient-shift 4s ease infinite",
            }}
          >
            Get Started
          </button>

          <Button
            variant="outline"
            className="rounded-full px-8 py-3"
            style={{
              borderColor: "var(--color-pink)",
              color: "var(--text-primary)",
            }}
          >
            View Documentation
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 animate-bounce flex justify-center">
          <ChevronDown size={22} style={{ color: "var(--color-blue)" }} />
        </div>
      </div>
    </section>
  )
}
