"use client"

import { useRef, useEffect, useState } from "react"

export default function ResearchSection() {
  const depthStatements = [
    "Memory requires understanding, not just storage.",
    "Context shapes intelligence at every level.",
    "Evolution happens in the depths of memory.",
    "Smriti bridges the gap between raw data and genuine understanding.",
    "Persistence is the foundation of learning.",
    "Depth perception requires layered insight.",
  ]

  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const scrollHeight = container.scrollHeight - container.clientHeight
      const progress = scrollTop / scrollHeight
      setScrollProgress(progress)
    }

    // Auto-animate scroll with loop
    const autoScroll = setInterval(() => {
      if (container) {
        container.scrollTop += 1
        if (container.scrollTop >= container.scrollHeight - container.clientHeight) {
          container.scrollTop = 0
        }
      }
    }, 30)

    container.addEventListener("scroll", handleScroll)
    return () => {
      clearInterval(autoScroll)
      container.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <section className="py-16 md:py-32 px-4 sm:px-6 md:px-8 relative" id="research">
      <div className="max-w-4xl mx-auto">
        <h2
          className="text-2xl sm:text-3xl md:text-5xl font-light mb-6 md:mb-16"
          style={{ color: "var(--text-primary)" }}
        >
          Research & Philosophy
        </h2>

        <div
          ref={containerRef}
          className="relative h-72 sm:h-96 md:h-[500px] rounded-2xl overflow-y-scroll overflow-x-hidden border"
          style={{
            borderColor: "var(--glass-border)",
            perspective: "1000px",
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
          }}
        >
          <div className="relative">
            {[...depthStatements, ...depthStatements, ...depthStatements].map((statement, i) => {
              const layerIndex = i % depthStatements.length
              const depth = scrollProgress * 6
              const distance = Math.abs(layerIndex - depth)
              const zIndex = Math.floor(40 - distance * 5)
              const opacity = Math.max(0.3, 1 - distance * 0.2)
              const scale = Math.max(0.8, 1 - distance * 0.1)
              const blur = Math.max(0, distance * 3)

              return (
                <div
                  key={i}
                  className="px-4 sm:px-8 md:px-12 py-6 sm:py-8 glass-panel rounded-xl transition-all duration-300 mb-4"
                  style={{
                    zIndex: zIndex,
                    opacity: opacity,
                    transform: `scale(${scale})`,
                    filter: `blur(${blur}px)`,
                    perspective: "1000px",
                  }}
                >
                  <p
                    className="text-base sm:text-lg md:text-2xl font-light leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {statement}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Quote section */}
        <div className="glass-panel p-6 sm:p-8 md:p-12 mt-8 md:mt-16">
          <p
            className="italic text-sm sm:text-base md:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            "Memory infrastructure is the missing piece between raw intelligence and genuine AI systems that actually
            remember you, your preferences, and the context of every interaction."
          </p>
        </div>
      </div>
    </section>
  )
}
