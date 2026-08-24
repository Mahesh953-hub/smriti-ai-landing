"use client"

import { useEffect, useRef, type RefObject } from "react"
import usePrefersReducedMotion from "@/hooks/use-prefers-reduced-motion"

interface AutoScrollOptions {
  axis?: "x" | "y"
  /** Pixels moved per tick. */
  step?: number
  intervalMs?: number
  /** How long to wait after the last user interaction before resuming. */
  resumeDelayMs?: number
}

/**
 * Gentle auto-scroll for the marketing carousels.
 *
 * Unlike the original `setInterval` version this:
 *  - never runs when the user prefers reduced motion,
 *  - only runs while the element is on screen (IntersectionObserver),
 *  - pauses on hover / touch / wheel / keyboard focus so it stops fighting
 *    manual scrolling, then resumes after a short idle delay,
 *  - reverses at the ends instead of snapping back to the start.
 */
export default function useAutoScroll(
  ref: RefObject<HTMLElement | null>,
  { axis = "x", step = 2, intervalMs = 50, resumeDelayMs = 2500 }: AutoScrollOptions = {},
): void {
  const prefersReducedMotion = usePrefersReducedMotion()
  const pausedRef = useRef(false)
  const visibleRef = useRef(false)
  const directionRef = useRef(1)

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion) return

    let resumeTimer: ReturnType<typeof setTimeout> | undefined
    // Hover and focus are tracked separately: leaving with the pointer must not
    // resume the drift while the carousel still has keyboard focus, and vice versa.
    let hovered = false
    let focused = false

    const pause = () => {
      if (resumeTimer) clearTimeout(resumeTimer)
      pausedRef.current = true
    }

    const scheduleResume = () => {
      if (resumeTimer) clearTimeout(resumeTimer)
      if (hovered || focused) return

      resumeTimer = setTimeout(() => {
        if (hovered || focused) return
        pausedRef.current = false
      }, resumeDelayMs)
    }

    /** One-off interactions (wheel, tap, arrow keys) pause, then resume when idle. */
    const pauseThenResume = () => {
      pause()
      scheduleResume()
    }

    const handleMouseEnter = () => {
      hovered = true
      pause()
    }

    const handleMouseLeave = () => {
      hovered = false
      scheduleResume()
    }

    const handleFocusIn = () => {
      focused = true
      pause()
    }

    const handleFocusOut = () => {
      focused = false
      scheduleResume()
    }

    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries.some((entry) => entry.isIntersecting)
      },
      { threshold: 0.1 },
    )
    observer.observe(element)

    const interval = setInterval(() => {
      if (pausedRef.current || !visibleRef.current) return

      if (axis === "x") {
        const max = element.scrollWidth - element.clientWidth
        if (max <= 0) return
        const next = element.scrollLeft + step * directionRef.current
        if (next >= max) directionRef.current = -1
        else if (next <= 0) directionRef.current = 1
        element.scrollLeft = Math.min(max, Math.max(0, next))
      } else {
        const max = element.scrollHeight - element.clientHeight
        if (max <= 0) return
        const next = element.scrollTop + step * directionRef.current
        if (next >= max) directionRef.current = -1
        else if (next <= 0) directionRef.current = 1
        element.scrollTop = Math.min(max, Math.max(0, next))
      }
    }, intervalMs)

    element.addEventListener("mouseenter", handleMouseEnter)
    element.addEventListener("mouseleave", handleMouseLeave)
    element.addEventListener("focusin", handleFocusIn)
    element.addEventListener("focusout", handleFocusOut)
    element.addEventListener("touchstart", pauseThenResume, { passive: true })
    element.addEventListener("pointerdown", pauseThenResume)
    element.addEventListener("wheel", pauseThenResume, { passive: true })
    element.addEventListener("keydown", pauseThenResume)

    return () => {
      if (resumeTimer) clearTimeout(resumeTimer)
      clearInterval(interval)
      observer.disconnect()
      element.removeEventListener("mouseenter", handleMouseEnter)
      element.removeEventListener("mouseleave", handleMouseLeave)
      element.removeEventListener("focusin", handleFocusIn)
      element.removeEventListener("focusout", handleFocusOut)
      element.removeEventListener("touchstart", pauseThenResume)
      element.removeEventListener("pointerdown", pauseThenResume)
      element.removeEventListener("wheel", pauseThenResume)
      element.removeEventListener("keydown", pauseThenResume)
    }
  }, [axis, intervalMs, prefersReducedMotion, ref, resumeDelayMs, step])
}
