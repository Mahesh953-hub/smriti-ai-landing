"use client"

import { useRef, useEffect, useState } from "react"
import useAutoScroll from "@/hooks/use-auto-scroll"
import usePrefersReducedMotion from "@/hooks/use-prefers-reduced-motion"

const depthStatements = [
  "Memory requires understanding, not just storage.",
  "Context shapes intelligence at every level.",
  "Evolution happens in the depths of memory.",
  "Smriti bridges the gap between raw data and genuine understanding.",
  "Persistence is the foundation of learning.",
  "Depth perception requires layered insight.",
]

/** Keeps the depth effect legible: text never fades or blurs past readability. */
const MIN_OPACITY = 0.55
const MAX_BLUR_PX = 1.2

export default function ResearchSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const prefersReducedMotion = usePrefersReducedMotion()

  useAutoScroll(containerRef, { axis: "y", step: 1, intervalMs: 30 })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollHeight = container.scrollHeight - container.clientHeight
      setScrollProgress(scrollHeight > 0 ? container.scrollTop / scrollHeight : 0)
    }

    handleScroll()
    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="py-16 md:py-32 px-4 sm:px-6 md:px-8 relative" id="research">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-light mb-6 md:mb-16" style={{ color: "var(--text-primary)" }}>
          Research &amp; Philosophy
        </h2>

        <div
          ref={containerRef}
          tabIndex={0}
          role="region"
          aria-label="Research statements, scrollable"
          className="relative h-72 sm:h-96 md:h-[500px] rounded-2xl overflow-y-scroll overflow-x-hidden border focus-visible:outline-2 focus-visible:outline-offset-4"
          style={{
            borderColor: "var(--glass-border)",
            perspective: "1000px",
            WebkitOverflowScrolling: "touch",
            outlineColor: "var(--accent-teal-text)",
          }}
        >
          <div className="relative">
            {[...depthStatements, ...depthStatements, ...depthStatements].map((statement, i) => {
              const layerIndex = i % depthStatements.length
              const depth = scrollProgress * depthStatements.length
              const distance = Math.abs(layerIndex - depth)
              const zIndex = Math.floor(40 - distance * 5)
              const opacity = Math.max(MIN_OPACITY, 1 - distance * 0.12)
              const scale = Math.max(0.9, 1 - distance * 0.05)
              // Blur is decorative; cap it (and drop it for reduced motion) so the
              // statements stay readable at every scroll position.
              const blur = prefersReducedMotion ? 0 : Math.min(MAX_BLUR_PX, distance * 0.4)

              return (
                <div
                  key={i}
                  className="px-4 sm:px-8 md:px-12 py-6 sm:py-8 glass-panel rounded-xl transition-all duration-300 mb-4"
                  style={{
                    zIndex,
                    opacity,
                    transform: `scale(${scale})`,
                    filter: blur > 0 ? `blur(${blur}px)` : undefined,
                  }}
                  aria-hidden={i >= depthStatements.length}
                >
                  <p className="text-base sm:text-lg md:text-2xl font-light leading-relaxed" style={{ color: "var(--text-primary)" }}>
                    {statement}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quote section */}
        <div className="glass-panel p-6 sm:p-8 md:p-12 mt-8 md:mt-16">
          <blockquote className="italic text-sm sm:text-base md:text-lg leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            &ldquo;Memory infrastructure is the missing piece between raw intelligence and genuine AI systems that
            actually remember you, your preferences, and the context of every interaction.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  )
}
