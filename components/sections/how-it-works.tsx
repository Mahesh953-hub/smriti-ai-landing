"use client"

import { useRef, useEffect, useState } from "react"

export default function HowItWorks() {
  const layers = [
    {
      title: "Surface",
      description: "Immediate interactions and current context",
      depth: 1,
    },
    {
      title: "Active Memory",
      description: "Recently accessed knowledge remains accessible",
      depth: 2,
    },
    {
      title: "Deep Memory",
      description: "Historical patterns shape understanding",
      depth: 3,
    },
    {
      title: "Foundation",
      description: "Core knowledge that persists forever",
      depth: 4,
    },
  ]

  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft
      const scrollWidth = container.scrollWidth - container.clientWidth
      const progress = scrollLeft / scrollWidth
      setScrollProgress(progress)
    }

    // Auto-animate scroll
    const autoScroll = () => {
      if (container) {
        container.scrollLeft += 2
      }
    }

    const scrollInterval = setInterval(autoScroll, 50)
    container.addEventListener("scroll", handleScroll)

    return () => {
      clearInterval(scrollInterval)
      container.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <section className="py-16 md:py-32 px-4 sm:px-6 md:px-8 relative overflow-visible" id="how-it-works">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-2xl sm:text-3xl md:text-5xl font-light mb-6 md:mb-16"
          style={{ color: "var(--text-primary)" }}
        >
          Memory Layers
        </h2>

        <div
          ref={containerRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 scroll-smooth rounded-xl"
          style={{
            scrollBehavior: "smooth",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {[...layers, ...layers, ...layers].map((layer, i) => {
            const baseOpacity = 0.7 + Math.sin(i * 0.5 + scrollProgress * Math.PI) * 0.3
            const scale = 0.9 + Math.sin(i * 0.3 + scrollProgress * Math.PI) * 0.1

            return (
              <div
                key={i}
                className="flex-shrink-0 w-72 sm:w-80 md:w-96 glass-panel p-5 sm:p-8 rounded-2xl transition-all duration-300"
                style={{
                  opacity: baseOpacity,
                  transform: `scale(${scale})`,
                  minWidth: "280px",
                }}
              >
                <div className="flex items-start gap-3 sm:gap-4">
                  <div
                    className="text-2xl sm:text-3xl md:text-4xl font-serif font-light flex-shrink-0"
                    style={{ color: `hsl(${180 + (i % 4) * 40}, 70%, 50%)` }}
                  >
                    {(i % 4) + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-base sm:text-lg md:text-xl font-light mb-2 truncate"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {layer.title}
                    </h3>
                    <p className="text-xs sm:text-sm line-clamp-2" style={{ color: "var(--text-secondary)" }}>
                      {layer.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <p className="text-center mt-6 md:mt-8 text-xs sm:text-sm" style={{ color: "var(--text-tertiary)" }}>
          Scroll horizontally to explore deeper layers of memory
        </p>
      </div>
    </section>
  )
}
