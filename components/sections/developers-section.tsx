"use client"

import { useState } from "react"
import Link from "next/link"
import { Copy, Check } from "lucide-react"
import { ILLUSTRATIVE_API_NOTICE } from "@/lib/site"

const codeExamples: Record<string, { code: string; language: string }> = {
  javascript: {
    language: "JavaScript",
    code: `// Illustrative: @smriti/sdk is a planned package, not published yet.
import Smriti from "@smriti/sdk"

const client = new Smriti(process.env.SMRITI_API_KEY)

// Capture interaction context
await client.memory.capture("user-123", {
  action: "query",
  context: userInput,
  timestamp: Date.now()
})

// Retrieve with semantic understanding
const memory = await client.memory.recall("user-123", {
  depth: "full",
  semantic: true
})`,
  },
  python: {
    language: "Python",
    code: `# Illustrative: the smriti package is a planned design, not on PyPI yet.
from smriti import Smriti

client = Smriti(api_key=os.getenv("SMRITI_API_KEY"))

# Capture interaction context
await client.memory.capture("user-123", {
    "action": "query",
    "context": user_input,
    "timestamp": time.time()
})

# Retrieve with semantic understanding
memory = await client.memory.recall("user-123", {
    "depth": "full",
    "semantic": True
})`,
  },
  curl: {
    language: "cURL",
    code: `# Illustrative: api.smriti.ai does not serve traffic yet.
curl -X POST https://api.smriti.ai/v1/memory/capture \\
  -H "Authorization: Bearer SMRITI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "user_id": "user-123",
    "action": "query",
    "context": "user input",
    "timestamp": 1234567890
  }'

curl -X GET "https://api.smriti.ai/v1/memory/recall?user_id=user-123&depth=full" \\
  -H "Authorization: Bearer SMRITI_API_KEY"`,
  },
}

export default function DevelopersSection() {
  const [selectedLang, setSelectedLang] = useState("javascript")
  const [copied, setCopied] = useState(false)

  const capabilities = [
    { label: "Long-term memory", smriti: true, rag: false, vector: false },
    { label: "Behavioral change", smriti: true, rag: false, vector: false },
    { label: "Real-time sync", smriti: true, rag: false, vector: "partial" },
    { label: "Persistence", smriti: true, rag: false, vector: false },
    { label: "Context awareness", smriti: true, rag: "partial", vector: false },
    { label: "Zero latency recall", smriti: true, rag: false, vector: false },
  ]

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeExamples[selectedLang].code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard access can be denied (insecure context, permissions) — fail quietly.
      setCopied(false)
    }
  }

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-8 relative" id="developers">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-light mb-8 md:mb-12" style={{ color: "var(--text-primary)" }}>
          For Developers
        </h2>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl mb-10 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottomColor: "var(--glass-border)", borderBottom: "1px solid" }}>
                <th className="text-left py-4 px-4 font-light" style={{ color: "var(--text-primary)" }}>
                  Capability
                </th>
                <th className="text-center py-4 px-4 font-light" style={{ color: "var(--accent-teal-text)" }}>
                  Smriti Memory
                </th>
                <th className="text-center py-4 px-4 font-light" style={{ color: "var(--accent-pink-text)" }}>
                  Typical RAG
                </th>
                <th className="text-center py-4 px-4 font-light" style={{ color: "var(--accent-yellow-text)" }}>
                  Vector Store
                </th>
              </tr>
            </thead>
            <tbody>
              {capabilities.map((cap, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottomColor: "var(--glass-border)",
                    borderBottom: i < capabilities.length - 1 ? "1px solid" : "none",
                  }}
                >
                  <td className="py-4 px-4" style={{ color: "var(--text-secondary)" }}>
                    {cap.label}
                  </td>
                  <td className="text-center py-4 px-4">
                    {cap.smriti ? (
                      <span style={{ color: "var(--accent-teal-text)" }}>✓</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)" }}>✕</span>
                    )}
                  </td>
                  <td className="text-center py-4 px-4">
                    {cap.rag === true ? (
                      <span style={{ color: "var(--accent-teal-text)" }}>✓</span>
                    ) : cap.rag === "partial" ? (
                      <span style={{ color: "var(--accent-yellow-text)" }}>△</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)" }}>✕</span>
                    )}
                  </td>
                  <td className="text-center py-4 px-4">
                    {cap.vector === true ? (
                      <span style={{ color: "var(--accent-teal-text)" }}>✓</span>
                    ) : cap.vector === "partial" ? (
                      <span style={{ color: "var(--accent-yellow-text)" }}>△</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)" }}>✕</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-sm mb-12 max-w-2xl mx-auto" style={{ color: "var(--text-tertiary)" }}>
          Positioning sketch, not a benchmark: it summarises how typical retrieval stacks and vector stores behave
          today versus the memory layer Smriti specifies.
        </p>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <h3 className="text-xl sm:text-2xl font-light" style={{ color: "var(--text-primary)" }}>
              Implementation
            </h3>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest"
              style={{ color: "var(--accent-pink-text)", border: "1px solid var(--glass-border)" }}
            >
              Planned API
            </span>
          </div>

          <p className="text-sm mb-6 max-w-2xl" style={{ color: "var(--text-tertiary)" }}>
            {ILLUSTRATIVE_API_NOTICE}{" "}
            <Link href="/docs/api-reference" style={{ color: "var(--link)" }}>
              Read the planned API reference
            </Link>
            .
          </p>

          {/* Language selector */}
          <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Code sample language">
            {Object.keys(codeExamples).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={selectedLang === lang}
                onClick={() => setSelectedLang(lang)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: selectedLang === lang ? "var(--action-bg)" : "var(--surface-subtle)",
                  color: selectedLang === lang ? "var(--action-fg)" : "var(--text-secondary)",
                }}
              >
                {codeExamples[lang].language}
              </button>
            ))}
          </div>

          <div className="relative rounded-lg overflow-hidden" style={{ background: "rgba(255, 192, 203, 0.05)" }}>
            <pre
              className="p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed font-mono"
              style={{ color: "var(--text-primary)" }}
            >
              <code>{codeExamples[selectedLang].code}</code>
            </pre>

            {/* Copy button */}
            <button
              type="button"
              onClick={copyCode}
              aria-label={`Copy ${codeExamples[selectedLang].language} example to clipboard`}
              className="absolute top-4 right-4 p-2 rounded transition-all hover:scale-110"
              style={{ background: "var(--surface-subtle)" }}
            >
              {copied ? (
                <Check size={18} style={{ color: "var(--accent-teal-text)" }} aria-hidden="true" />
              ) : (
                <Copy size={18} style={{ color: "var(--accent-teal-text)" }} aria-hidden="true" />
              )}
            </button>
          </div>

          <p role="status" aria-live="polite" className="text-xs mt-3 h-4" style={{ color: "var(--accent-teal-text)" }}>
            {copied ? "Example copied to clipboard" : ""}
          </p>
        </div>
      </div>
    </section>
  )
}
