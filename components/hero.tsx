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
  const [currentLine, setCurrentLine] = useState(0)
  const [nextLine, setNextLine] = useState(1)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLine((prev) => (prev + 1) % heroLines.length)
      setNextLine((prev) => (prev + 1) % heroLines.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-16 relative">
      {/* Background gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute top-20 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{ background: "var(--color-pink)" }}
        />
        <div
          className="absolute bottom-32 left-1/3 w-80 h-80 rounded-full blur-3xl opacity-10"
          style={{ background: "var(--color-blue)" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-10"
          style={{ background: "var(--color-teal)" }}
        />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <div className="mb-4 md:mb-6 fade-in-up" style={{ color: "var(--color-teal)" }}>
          <p className="text-xs md:text-sm font-mono tracking-widest uppercase">Memory infrastructure</p>
        </div>

        <h1
          className="text-3xl sm:text-5xl md:text-6xl lg:text-6xl font-light leading-tight mb-6 md:mb-8 relative h-16 sm:h-20 md:h-24 overflow-hidden"
          style={{ color: "var(--text-primary)" }}
        >
          <span
            className="inline-block w-full absolute"
            key={`out-${currentLine}`}
            style={{
              animation: "fadeBlurOut 4s ease-in-out forwards",
            }}
          >
            {heroLines[currentLine]}
          </span>
          <span
            className="inline-block w-full absolute"
            key={`in-${nextLine}`}
            style={{
              animation: "fadeBlurIn 4s ease-in-out forwards",
              animationDelay: "0s",
            }}
          >
            {heroLines[nextLine]}
          </span>
        </h1>

        <p
          className="text-sm sm:text-base md:text-base leading-relaxed mb-6 md:mb-10 max-w-2xl mx-auto fade-in-up"
          style={{ color: "var(--text-secondary)", animation: "fadeIn 0.8s ease-out 0.2s forwards" }}
        >
          Smriti enables your AI systems to retain, recall, and evolve from interactions. True intelligence requires
          memory.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-8 md:mb-12 fade-in-up"
          style={{ animation: "fadeIn 0.8s ease-out 0.4s forwards" }}
        >
          <button
            onClick={onLoginClick}
            className="rounded-full px-6 sm:px-8 py-2 md:py-3 h-auto text-sm md:text-base font-medium transition-all duration-200 relative overflow-hidden group"
            style={{
              background: `linear-gradient(90deg, var(--color-teal), var(--color-blue), var(--color-pink))`,
              backgroundSize: "200% 100%",
              color: "#fff",
              animation: "gradient-shift 3s ease infinite",
            }}
          >
            Get Started
          </button>
          <Button
            variant="outline"
            className="rounded-full px-6 sm:px-8 py-2 md:py-3 h-auto text-sm md:text-base font-medium transition-all duration-200 bg-transparent"
            style={{
              borderColor: "var(--color-pink)",
              color: "var(--text-primary)",
            }}
          >
            View Documentation
          </Button>
        </div>

        <div
          className="flex justify-center fade-in-up mt-8 md:mt-10"
          style={{ animation: "fadeIn 0.8s ease-out 0.6s forwards" }}
        >
          <div className="animate-bounce">
            <ChevronDown size={20} className="sm:w-6 sm:h-6" style={{ color: "var(--color-blue)" }} />
          </div>
        </div>
      </div>
    </section>
  )
}
