import type { ContentBlock } from "@/lib/content"

/**
 * Renders the shared content model used by the docs and blog pages.
 * Server component — no interactivity required.
 */
export default function Prose({ blocks }: { blocks: readonly ContentBlock[] }) {
  return (
    <div className="max-w-none">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={i}
                className="text-xl sm:text-2xl md:text-3xl font-light mt-12 mb-4 first:mt-0"
                style={{ color: "var(--text-primary)" }}
              >
                {block.text}
              </h2>
            )
          case "paragraph":
            return (
              <p key={i} className="text-base sm:text-lg leading-relaxed mb-5" style={{ color: "var(--text-secondary)" }}>
                {block.text}
              </p>
            )
          case "list":
            return (
              <ul key={i} className="mb-6 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: "var(--color-teal)" }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )
          case "steps":
            return (
              <ol key={i} className="mb-6 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 text-base leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    <span className="font-mono text-sm mt-0.5 flex-shrink-0" style={{ color: "var(--accent-teal-text)" }}>
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            )
          case "quote":
            return (
              <blockquote
                key={i}
                className="my-8 pl-5 sm:pl-6 py-2 italic text-base sm:text-lg leading-relaxed"
                style={{ borderLeft: "2px solid var(--color-pink)", color: "var(--text-primary)" }}
              >
                {block.text}
              </blockquote>
            )
          case "code":
            return (
              <div key={i} className="my-6 rounded-xl overflow-hidden" style={{ background: "rgba(255, 192, 203, 0.05)", border: "1px solid var(--glass-border)" }}>
                <pre className="p-4 sm:p-6 overflow-x-auto text-xs sm:text-sm leading-relaxed font-mono" style={{ color: "var(--text-primary)" }}>
                  <code data-language={block.language}>{block.code}</code>
                </pre>
              </div>
            )
          case "note":
            return (
              <p
                key={i}
                className="my-6 glass-panel p-5 text-sm leading-relaxed rounded-xl"
                style={{ color: "var(--text-secondary)", borderLeft: "2px solid var(--color-yellow)" }}
              >
                <span className="font-mono text-xs uppercase tracking-widest mr-2" style={{ color: "var(--accent-yellow-text)" }}>
                  Note
                </span>
                {block.text}
              </p>
            )
        }
      })}
    </div>
  )
}
