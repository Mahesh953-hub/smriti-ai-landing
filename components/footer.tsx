"use client"

import { Button } from "@/components/ui/button"

interface FooterProps {
  onLoginClick: () => void
}

export default function Footer({ onLoginClick }: FooterProps) {
  return (
    <section className="py-24 px-6 md:px-8 relative border-t border-border-light">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-light mb-6" style={{ color: "var(--text-primary)" }}>
              Ready to build intelligent memory?
            </h2>
            <p style={{ color: "var(--text-secondary)" }} className="mb-6">
              Start with our free tier. No credit card required.
            </p>
            <Button
              onClick={onLoginClick}
              className="rounded-full px-6 h-10 text-sm font-medium transition-all duration-200"
              style={{
                background: "var(--accent-cyan)",
                color: "#000",
              }}
            >
              Get Started Today
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8">
            {[
              { title: "Product", links: ["Pricing", "Features", "Security"] },
              { title: "Company", links: ["Blog", "Careers", "Contact"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-light mb-3 sm:mb-4 text-sm sm:text-base" style={{ color: "var(--text-primary)" }}>
                  {col.title}
                </h4>
                <ul className="space-y-1 sm:space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href={link === "Contact" ? "https://t.me/SmritiAI" : "#"}
                        target={link === "Contact" ? "_blank" : undefined}
                        rel={link === "Contact" ? "noopener noreferrer" : undefined}
                        className="text-xs sm:text-sm transition-colors flex items-center gap-2"
                        style={{ color: "var(--text-tertiary)" }}
                      >
                        {link === "Contact" && (
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8l-5.39 5.39a1 1 0 01-1.42 0L6.21 10.64" />
                          </svg>
                        )}
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-border-light pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
            © 2025 Smriti AI. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="text-sm transition-colors" style={{ color: "var(--text-tertiary)" }}>
              Privacy
            </a>
            <a href="#" className="text-sm transition-colors" style={{ color: "var(--text-tertiary)" }}>
              Terms
            </a>
            <a href="#" className="text-sm transition-colors" style={{ color: "var(--text-tertiary)" }}>
              Status
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
