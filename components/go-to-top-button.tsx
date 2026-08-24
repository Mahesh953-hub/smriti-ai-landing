"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export default function GoToTopButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 300)
    }
    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return isVisible ? (
    <button
      onClick={scrollToTop}
      className="fixed bottom-8 right-8 z-40 p-3 rounded-full transition-all duration-200 hover:scale-110"
      style={{
        background: "var(--action-bg)",
        color: "var(--action-fg)",
      }}
      aria-label="Go to top"
    >
      <ArrowUp size={20} />
    </button>
  ) : null
}
