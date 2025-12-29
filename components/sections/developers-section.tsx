"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"

const codeExamples: Record<string, { code: string; language: string }> = {
  javascript: {
    language: "JavaScript",
    code: `import Smriti from "@smriti/sdk"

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
    code: `from smriti import Smriti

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
    code: `curl -X POST https://api.smriti.ai/v1/memory/capture \\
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

  const copyCode = () => {
    navigator.clipboard.writeText(codeExamples[selectedLang].code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
                <th className="text-center py-4 px-4 font-light" style={{ color: "var(--color-teal)" }}>
                  Smriti Memory
                </th>
                <th className="text-center py-4 px-4 font-light" style={{ color: "var(--color-pink)" }}>
                  Typical RAG
                </th>
                <th className="text-center py-4 px-4 font-light" style={{ color: "var(--color-yellow)" }}>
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
                      <span style={{ color: "var(--color-teal)" }}>✓</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)" }}>✕</span>
                    )}
                  </td>
                  <td className="text-center py-4 px-4">
                    {cap.rag === true ? (
                      <span style={{ color: "var(--color-teal)" }}>✓</span>
                    ) : cap.rag === "partial" ? (
                      <span style={{ color: "var(--color-yellow)" }}>△</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)" }}>✕</span>
                    )}
                  </td>
                  <td className="text-center py-4 px-4">
                    {cap.vector === true ? (
                      <span style={{ color: "var(--color-teal)" }}>✓</span>
                    ) : cap.vector === "partial" ? (
                      <span style={{ color: "var(--color-yellow)" }}>△</span>
                    ) : (
                      <span style={{ color: "var(--text-tertiary)" }}>✕</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-center text-sm mb-12" style={{ color: "var(--text-tertiary)" }}>
          Instant clarity. Quiet confidence. Makes competitors look weak without trash talk.
        </p>

        <div className="glass-panel p-6 sm:p-8 rounded-2xl">
          <h3 className="text-xl sm:text-2xl font-light mb-6" style={{ color: "var(--text-primary)" }}>
            Implementation
          </h3>

          {/* Language selector */}
          <div className="flex flex-wrap gap-2 mb-6">
            {Object.keys(codeExamples).map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: selectedLang === lang ? "var(--color-teal)" : "rgba(255,255,255,0.05)",
                  color: selectedLang === lang ? "#fff" : "var(--text-secondary)",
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
              onClick={copyCode}
              className="absolute top-4 right-4 p-2 rounded transition-all hover:scale-110"
              style={{
                background: "rgba(0, 188, 212, 0.2)",
              }}
            >
              {copied ? (
                <Check size={18} style={{ color: "var(--color-teal)" }} />
              ) : (
                <Copy size={18} style={{ color: "var(--color-teal)" }} />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
