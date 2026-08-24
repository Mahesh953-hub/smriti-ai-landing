"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useDemoModal } from "@/components/demo-modal-context"
import usePrefersReducedMotion from "@/hooks/use-prefers-reduced-motion"

const heroLines = [
  "Intelligence fades without memory.",
  "Context is intelligence. Memory preserves it.",
  "AI doesn't fail — context does.",
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const openDemo = useDemoModal()
  const animate = !usePrefersReducedMotion()

  useEffect(() => {
    // Respect prefers-reduced-motion: keep the first line instead of rotating.
    if (!animate) return

    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % heroLines.length)
    }, 4500)
    return () => clearInterval(interval)
  }, [animate])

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
        <p className="text-xs tracking-widest uppercase mb-6" style={{ color: "var(--accent-teal-text)" }}>
          Memory Infrastructure
        </p>

        {/* ================= HERO HEADLINE ================= */}
        <h1
          className="
            text-4xl sm:text-5xl md:text-6xl font-light mb-8
            relative
            min-h-[9.5rem] sm:min-h-[10rem] md:min-h-[11.5rem]
          "
          style={{ color: "var(--text-primary)" }}
        >
          {/* The rotating lines are absolutely stacked, so the box needs enough
              height for the longest line to wrap without clipping descenders. */}
          <span
            key={index}
            className="absolute inset-0 flex items-center justify-center text-center px-2"
            style={animate ? { animation: "heroFade 4.5s ease-in-out forwards" } : undefined}
          >
            {heroLines[index]}
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-base mb-10 max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          Smriti enables AI systems to retain, recall, and evolve from interactions. True intelligence requires memory.
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            type="button"
            onClick={openDemo}
            className="rounded-full px-8 py-3 font-medium"
            style={{
              background: "var(--cta-gradient)",
              color: "#fff",
              backgroundSize: "200% 100%",
              animation: animate ? "gradient-shift 4s ease infinite" : undefined,
            }}
          >
            Try the demo
          </button>

          <Button
            asChild
            variant="outline"
            className="rounded-full px-8 py-3"
            style={{ borderColor: "var(--color-pink)", color: "var(--text-primary)" }}
          >
            <Link href="/docs">View Documentation</Link>
          </Button>
        </div>

        <p className="text-xs mt-6" style={{ color: "var(--text-tertiary)" }}>
          Concept demo — no accounts, no hosted API yet.{" "}
          <Link href="/status" style={{ color: "var(--link)" }}>
            See exactly what is running
          </Link>
          .
        </p>

        {/* Scroll indicator */}
        <div className="mt-12 animate-bounce motion-reduce:animate-none flex justify-center">
          <ChevronDown size={22} style={{ color: "var(--accent-teal-text)" }} aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
