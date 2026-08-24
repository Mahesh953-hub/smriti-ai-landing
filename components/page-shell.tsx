import type React from "react"
import Link from "next/link"
import DemoBadge from "@/components/demo-badge"
import ThemeToggle from "@/components/theme-toggle"
import { copyrightYear, DEMO_NOTICE, legalLinks, site } from "@/lib/site"

const shellLinks = [
  { label: "Home", href: "/" },
  { label: "Docs", href: "/docs" },
  { label: "Blog", href: "/blog" },
  { label: "Status", href: "/status" },
]

interface PageShellProps {
  /** Small label above the title, e.g. "Documentation". */
  eyebrow?: string
  title: string
  description?: string
  /** Rendered under the description — used for dates, reading time, status pills. */
  meta?: React.ReactNode
  children: React.ReactNode
}

/**
 * Shared chrome for the standalone content pages (docs, blog, legal, status)
 * so every route has working navigation instead of dead-ending.
 */
export default function PageShell({ eyebrow, title, description, meta, children }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-4">
        <div className="glass-panel rounded-2xl max-w-5xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-3">
          <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400/40 to-blue-500/30 flex items-center justify-center">
              <span className="font-serif text-sm" style={{ color: "var(--color-teal)" }} aria-hidden="true">
                Σ
              </span>
            </span>
            <span className="font-serif text-lg hidden sm:block" style={{ color: "var(--text-primary)" }}>
              {site.shortName}
            </span>
            <DemoBadge />
          </Link>

          <nav aria-label="Site" className="flex items-center gap-4 sm:gap-6">
            {shellLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm hover:opacity-80" style={{ color: "var(--text-secondary)" }}>
                {link.label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main id="main" className="flex-1 px-6 md:px-8 py-14 md:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="mb-10 md:mb-14">
            {eyebrow ? (
              <p className="text-xs tracking-widest uppercase mb-4" style={{ color: "var(--accent-teal-text)" }}>
                {eyebrow}
              </p>
            ) : null}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-light mb-4" style={{ color: "var(--text-primary)" }}>
              {title}
            </h1>
            {description ? (
              <p className="text-base sm:text-lg" style={{ color: "var(--text-secondary)" }}>
                {description}
              </p>
            ) : null}
            {meta ? <div className="mt-4">{meta}</div> : null}
          </div>

          {children}
        </div>
      </main>

      <footer className="px-6 md:px-8 py-10 border-t" style={{ borderColor: "var(--border-light)" }}>
        <div className="max-w-3xl mx-auto space-y-4">
          <p className="text-xs leading-relaxed" style={{ color: "var(--text-tertiary)" }}>
            {DEMO_NOTICE}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                {link.label}
              </Link>
            ))}
            <a
              href={site.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm"
              style={{ color: "var(--text-tertiary)" }}
            >
              Contact
            </a>
            <span className="text-sm" style={{ color: "var(--text-tertiary)" }}>
              © {copyrightYear} {site.name}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
