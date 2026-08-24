import "@testing-library/jest-dom/vitest"
import { cleanup } from "@testing-library/react"
import { afterEach, vi } from "vitest"

/**
 * jsdom ships a `matchMedia` stub (`matches: false`) but does not implement
 * `IntersectionObserver` (used by `next/link` prefetching and the carousels).
 *
 * We re-install `matchMedia` so individual tests can stub it with `vi.stubGlobal`
 * without breaking automatic cleanup: a `vi.unstubAllGlobals()` will restore this
 * default rather than deleting the property.
 *
 * Both are installed with `defineProperty` rather than `vi.stubGlobal` to keep
 * that restore contract.
 */
Object.defineProperty(window, "matchMedia", {
  writable: true,
  configurable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }),
})

class MockIntersectionObserver implements IntersectionObserver {
  readonly root = null
  readonly rootMargin = ""
  readonly thresholds: ReadonlyArray<number> = []
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
  takeRecords = vi.fn(() => [])
}

Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
})

afterEach(() => cleanup())
