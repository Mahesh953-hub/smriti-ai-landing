import { render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"
import { DemoModalProvider } from "@/components/demo-modal-context"
import Hero from "@/components/hero"
import HowItWorks from "@/components/sections/how-it-works"

/** Replaces jsdom's always-false matchMedia for the duration of a test. */
function stubReducedMotion(matches: boolean) {
  const listeners = new Set<() => void>()

  vi.stubGlobal("matchMedia", (query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
    addListener: (listener: () => void) => listeners.add(listener),
    removeListener: (listener: () => void) => listeners.delete(listener),
    dispatchEvent: () => false,
  }))
}

describe("prefers-reduced-motion", () => {
  afterEach(() => vi.unstubAllGlobals())

  it("drops the hero headline animation when reduced motion is requested", () => {
    stubReducedMotion(true)
    render(
      <DemoModalProvider>
        <Hero />
      </DemoModalProvider>,
    )

    const headline = screen.getByRole("heading", { level: 1 })
    const rotating = headline.querySelector("span")

    expect(rotating).not.toBeNull()
    expect(rotating?.style.animation).toBe("")
    expect(screen.getByRole("button", { name: /try the demo/i }).style.animation).toBe("")
  })

  it("keeps the animation when motion is allowed", () => {
    stubReducedMotion(false)
    render(
      <DemoModalProvider>
        <Hero />
      </DemoModalProvider>,
    )

    const rotating = screen.getByRole("heading", { level: 1 }).querySelector("span")
    expect(rotating?.style.animation).toContain("heroFade")
  })

  it("never observes or scrolls the carousel under reduced motion", () => {
    stubReducedMotion(true)
    const observe = vi.fn()
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = observe
        unobserve = vi.fn()
        disconnect = vi.fn()
        takeRecords = vi.fn(() => [])
      },
    )

    render(<HowItWorks />)

    expect(observe).not.toHaveBeenCalled()
    expect(screen.getByRole("region", { name: /memory layers/i })).toBeInTheDocument()
  })
})
