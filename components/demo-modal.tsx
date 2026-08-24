"use client"

import { useCallback, useEffect, useRef } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { DEMO_CHAT_NOTICE, site } from "@/lib/site"

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

const FOCUSABLE = 'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])'

/**
 * Replaces the previous fake login form. Smriti has no auth backend, so instead
 * of accepting any credentials and pretending to sign the visitor in, this
 * dialog says what the demo is and links straight to it.
 */
export default function DemoModal({ isOpen, onClose }: DemoModalProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const primaryActionRef = useRef<HTMLAnchorElement>(null)
  const previouslyFocused = useRef<HTMLElement | null>(null)

  const handleKeyDown = useCallback((event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !panelRef.current) return

    // Keep focus inside the dialog while it is open.
    const focusable = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement

    if (event.shiftKey && active === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && active === last) {
      event.preventDefault()
      first.focus()
    }
  }, [])

  useEffect(() => {
    if (!isOpen) return

    previouslyFocused.current = document.activeElement as HTMLElement | null
    document.body.style.overflow = "hidden"
    primaryActionRef.current?.focus()

    // Escape is bound on the document so it works even if focus has escaped the
    // panel (e.g. the browser UI or an iframe took it).
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleEscape)

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
      previouslyFocused.current?.focus()
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={onClose} aria-hidden="true" />

      <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onKeyDown={handleKeyDown}>
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          aria-describedby="demo-modal-description"
          className="glass-panel w-full max-w-md p-8 relative"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="hover-surface absolute top-4 right-4 p-2 rounded-lg transition-colors"
          >
            <X size={20} aria-hidden="true" />
          </button>

          <div className="mb-6">
            <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "var(--accent-yellow-text)" }}>
              Demo
            </p>
            <h2
              id="demo-modal-title"
              className="text-2xl font-serif font-light mb-2"
              style={{ color: "var(--text-primary)" }}
            >
              Open the Smriti demo
            </h2>
            <p id="demo-modal-description" style={{ color: "var(--text-secondary)" }} className="text-sm leading-relaxed">
              There is nothing to sign in to yet — Smriti has no accounts, no API keys and no backend. {DEMO_CHAT_NOTICE}
            </p>
          </div>

          <ul className="space-y-2 mb-8">
            {[
              "See the intended memory-first interaction model",
              "Nothing you type is stored or sent anywhere",
              "Read the memory model and planned API in the docs",
            ].map((item) => (
              <li key={item} className="flex gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                <span aria-hidden="true" className="mt-2 h-1 w-1 flex-shrink-0 rounded-full" style={{ background: "var(--color-teal)" }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-3">
            <Link
              ref={primaryActionRef}
              href="/chat"
              onClick={onClose}
              className="block w-full text-center rounded-lg py-2.5 text-sm font-medium transition-all duration-200"
              style={{ background: "var(--action-bg)", color: "var(--action-fg)" }}
            >
              Open demo preview
            </Link>
            <Link
              href="/docs"
              onClick={onClose}
              className="block w-full text-center rounded-lg py-2.5 text-sm font-medium transition-all duration-200"
              style={{ border: "1px solid var(--color-pink)", color: "var(--text-primary)" }}
            >
              Read the docs
            </Link>
          </div>

          <p className="text-xs mt-6 text-center" style={{ color: "var(--text-tertiary)" }}>
            Want to be told when it is real?{" "}
            <a href={site.telegram} target="_blank" rel="noopener noreferrer" style={{ color: "var(--link)" }}>
              Say hello on Telegram
            </a>
            .
          </p>
        </div>
      </div>
    </>
  )
}
