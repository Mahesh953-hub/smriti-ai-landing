"use client"

import { ChevronRight } from "lucide-react"
import Link from "next/link"

export default function DocsPage() {
  const sections = [
    {
      title: "Getting Started",
      items: ["Installation", "Configuration", "First API Call", "Authentication"],
    },
    {
      title: "Core Concepts",
      items: ["Memory Architecture", "Context & Semantics", "Persistence Models", "Recall & Retrieval"],
    },
    {
      title: "API Reference",
      items: ["Memory API", "Storage API", "Recall API", "Webhooks"],
    },
    {
      title: "SDKs & Libraries",
      items: ["Python SDK", "Node.js SDK", "JavaScript SDK", "REST API"],
    },
  ]

  return (
    <div className="min-h-screen py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-light mb-4" style={{ color: "var(--text-primary)" }}>
            Documentation
          </h1>
          <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
            Complete guide to building with Smriti Memory Infrastructure
          </p>
        </div>

        {/* Documentation Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24">
          {sections.map((section, i) => (
            <div key={i} className="space-y-4">
              <h2 className="text-2xl font-light" style={{ color: "var(--text-primary)" }}>
                {section.title}
              </h2>
              <div className="space-y-3">
                {section.items.map((item, j) => (
                  <div
                    key={j}
                    className="flex items-center gap-3 py-2 px-3 rounded-lg transition-colors duration-200 cursor-pointer hover:bg-white/5"
                  >
                    <ChevronRight size={18} style={{ color: "var(--color-teal)" }} />
                    <span style={{ color: "var(--text-secondary)" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="glass-panel p-12 rounded-3xl text-center">
          <h2 className="text-3xl font-light mb-4" style={{ color: "var(--text-primary)" }}>
            Need More Help?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
            Our documentation covers the essentials. For advanced use cases, implementation strategies, or integration
            support:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="mailto:support@smriti.ai"
              className="px-8 py-3 rounded-full font-medium transition-all duration-200 inline-block"
              style={{
                background: "var(--color-teal)",
                color: "#fff",
              }}
            >
              Contact Us
            </Link>
            <Link
              href="/"
              className="px-8 py-3 rounded-full font-medium transition-all duration-200 inline-block"
              style={{
                borderColor: "var(--color-pink)",
                border: "1px solid",
                color: "var(--text-primary)",
              }}
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
