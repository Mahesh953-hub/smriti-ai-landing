"use client"

import { useSyncExternalStore } from "react"

const QUERY = "(prefers-reduced-motion: reduce)"

function subscribe(onChange: () => void) {
  const query = window.matchMedia(QUERY)
  query.addEventListener("change", onChange)
  return () => query.removeEventListener("change", onChange)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

/** Server render assumes motion is allowed; the client corrects it on hydration. */
function getServerSnapshot() {
  return false
}

/**
 * Shared reduced-motion preference, used by the hero headline rotation and the
 * auto-scrolling carousels. `useSyncExternalStore` keeps it hydration-safe
 * without a mount effect or extra state.
 */
export default function usePrefersReducedMotion(): boolean {
  // `subscribe` is module-level, so it is already referentially stable.
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
