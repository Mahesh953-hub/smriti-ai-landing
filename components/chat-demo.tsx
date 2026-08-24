"use client"

import { useRef, useState, type FormEvent } from "react"
import Link from "next/link"
import { ArrowLeft, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import DemoBadge from "@/components/demo-badge"
import ThemeToggle from "@/components/theme-toggle"
import { DEMO_CHAT_NOTICE } from "@/lib/site"

interface Message {
  role: "user" | "assistant"
  content: string
}

/**
 * Scripted replies. There is no model, no API and no storage behind this page —
 * the copy says so explicitly rather than implying a working assistant.
 */
const scriptedReplies = [
  "Scripted reply — no model is running. In the design, this turn would land in Surface memory with a pointer back to the interaction that produced it.",
  "Still scripted. If you mentioned this preference again in a later session, Smriti would promote it from Active to Deep memory instead of re-asking.",
  "Also scripted. Deep memory would store a dated summary of this thread, not the raw transcript — see the memory model in the docs.",
]

const suggestions = [
  "Show me how memory layers work",
  "What would you remember from this chat?",
  "Why not just use a vector store?",
]

/** Clearly fictional sample, kept so the empty state shows the intended shape. */
const exampleMemory = {
  title: "Example memory · illustrative only",
  date: "Sample data",
  description:
    "Prefers TypeScript examples and short answers. Working on a plugin that syncs notes between two tools. Consolidated from 4 interactions — this entry is fictional sample content, not a real recorded memory.",
  layer: "Deep memory",
}

export default function ChatDemo() {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const replyIndex = useRef(0)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed) return

    const reply = scriptedReplies[replyIndex.current % scriptedReplies.length]
    replyIndex.current += 1

    setMessages((current) => [...current, { role: "user", content: trimmed }, { role: "assistant", content: reply }])
    setInputValue("")
  }

  return (
    <div
      className="h-[100dvh] overflow-hidden flex flex-col"
      style={{
        background:
          "linear-gradient(135deg, var(--gradient-bg-start), var(--gradient-bg-mid) 50%, var(--gradient-bg-end))",
      }}
    >
      {/* Header */}
      <header className="glass-panel m-4 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-400/50 to-blue-500/30 flex items-center justify-center flex-shrink-0">
            <span className="text-lg font-serif font-light" style={{ color: "var(--color-teal)" }} aria-hidden="true">
              Σ
            </span>
          </span>
          <div>
            <p className="text-sm font-light font-serif flex items-center gap-2" style={{ color: "var(--text-primary)" }}>
              SmritiAI
              <DemoBadge />
            </p>
            <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
              Scripted preview — no memory is stored
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/"
            className="hover-surface inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors"
            style={{ color: "var(--text-secondary)" }}
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Back to site</span>
          </Link>
        </div>
      </header>

      {/* Demo disclosure */}
      <p
        className="mx-4 mb-2 glass-panel rounded-xl p-4 text-xs sm:text-sm leading-relaxed"
        style={{ color: "var(--text-secondary)", borderLeft: "2px solid var(--color-yellow)" }}
      >
        <span className="font-mono text-xs uppercase tracking-widest mr-2" style={{ color: "var(--accent-yellow-text)" }}>
          Demo
        </span>
        {DEMO_CHAT_NOTICE}{" "}
        <Link href="/docs/memory-model" style={{ color: "var(--link)" }}>
          Read the memory model
        </Link>{" "}
        or{" "}
        <Link href="/status" style={{ color: "var(--link)" }}>
          check what is actually running
        </Link>
        .
      </p>

      {/* Chat area */}
      <main id="main" className="min-h-0 flex-1 overflow-y-auto px-4 pb-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center text-center py-12 md:py-16">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-pink-400/20 to-blue-500/20 flex items-center justify-center mb-6">
              <span className="text-4xl font-serif" style={{ color: "var(--color-teal)" }} aria-hidden="true">
                Σ
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-light mb-3" style={{ color: "var(--text-primary)" }}>
              Welcome to the Smriti demo
            </h1>
            <p style={{ color: "var(--text-secondary)" }} className="max-w-md text-base">
              This preview shows the interaction model we are designing for. Type anything — the reply is scripted, and
              the message never leaves this browser tab.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 max-w-3xl w-full">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => setInputValue(suggestion)}
                  className="hover-surface glass-panel px-4 py-3 rounded-lg text-sm transition-all"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <section className="mt-12 w-full max-w-3xl text-left">
              <h2 className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: "var(--text-tertiary)" }}>
                What a stored memory would look like
              </h2>
              <div className="glass-panel p-4 rounded-lg">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <p className="text-sm font-light" style={{ color: "var(--text-primary)" }}>
                      {exampleMemory.title}
                    </p>
                    <p className="text-xs mt-1" style={{ color: "var(--text-tertiary)" }}>
                      {exampleMemory.date}
                    </p>
                    <p className="text-xs mt-2" style={{ color: "var(--text-secondary)" }}>
                      {exampleMemory.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono flex-shrink-0" style={{ color: "var(--accent-teal-text)" }}>
                    {exampleMemory.layer}
                  </span>
                </div>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl mx-auto py-4">
            {/* The welcome heading is gone once the conversation starts, so keep an
                equivalent h1 for screen readers and document outline. */}
            <h1 className="sr-only">Smriti demo chat</h1>
            <div className="space-y-4" role="log" aria-live="polite" aria-label="Demo conversation">
              {messages.map((message, i) => (
                <div key={i} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className="glass-panel p-4 rounded-2xl max-w-sm"
                    style={{
                      background: message.role === "user" ? "var(--action-bg)" : "var(--glass-bg)",
                      color: message.role === "user" ? "var(--action-fg)" : "var(--text-primary)",
                    }}
                  >
                    <p className="text-xs font-mono uppercase tracking-widest mb-1 opacity-70">
                      {message.role === "user" ? "You" : "Scripted reply"}
                    </p>
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Input area */}
      <div className="px-4 pb-4">
        <form onSubmit={handleSubmit} className="flex gap-2 md:gap-3 max-w-3xl mx-auto">
          <label htmlFor="chat-input" className="sr-only">
            Message (demo only)
          </label>
          <Input
            id="chat-input"
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Type anything — the reply is scripted"
            autoComplete="off"
            className="flex-1 rounded-full h-12 border-0"
            style={{
              background: "var(--surface-subtle)",
              color: "var(--text-primary)",
            }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            aria-label="Send message"
            className="rounded-full h-12 w-12 p-0 transition-all duration-200 flex items-center justify-center disabled:opacity-50"
            style={{
              background: "var(--action-bg)",
              color: "var(--action-fg)",
            }}
          >
            <Send size={18} aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  )
}
