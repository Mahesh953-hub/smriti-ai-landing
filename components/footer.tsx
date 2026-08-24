"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useDemoModal } from "@/components/demo-modal-context"
import { copyrightYear, DEMO_NOTICE, legalLinks, site } from "@/lib/site"

interface FooterLink {
  label: string
  href: string
  /** External links render as a plain anchor with a target/rel pair. */
  external?: boolean
}

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#product" },
      { label: "How it works", href: "/#how-it-works" },
      { label: "For developers", href: "/#developers" },
      { label: "Docs", href: "/docs" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Status", href: "/status" },
      { label: "Contact", href: site.telegram, external: true },
    ],
  },
]

export default function Footer() {
  const openDemo = useDemoModal()

  return (
    <footer className="py-24 px-6 md:px-8 relative border-t border-border-light">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-6" style={{ color: "var(--text-primary)" }}>
              Ready to build intelligent memory?
            </h2>
            <p style={{ color: "var(--text-secondary)" }} className="mb-6">
              Smriti is an open concept demo. Explore the interaction model and the memory design — there is no signup,
              no credit card and nothing to install.
            </p>
            <Button
              onClick={openDemo}
              className="rounded-full px-6 h-10 text-sm font-medium transition-all duration-200"
              style={{ background: "var(--action-bg)", color: "var(--action-fg)" }}
            >
              Try the demo
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="font-light mb-3 sm:mb-4 text-sm sm:text-base" style={{ color: "var(--text-primary)" }}>
                  {col.title}
                </h3>
                <ul className="space-y-1 sm:space-y-2">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs sm:text-sm transition-colors flex items-center gap-2"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-5.39 5.39a1 1 0 01-1.42 0L6.21 10.64" />
                          </svg>
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-xs sm:text-sm transition-colors"
                          style={{ color: "var(--text-tertiary)" }}
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed mb-8 max-w-3xl" style={{ color: "var(--text-tertiary)" }}>
          {DEMO_NOTICE}
        </p>

        <div className="border-t border-border-light pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
            © {copyrightYear} {site.name}. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm transition-colors" style={{ color: "var(--text-tertiary)" }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
