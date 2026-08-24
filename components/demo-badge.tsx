import { DEMO_BADGE } from "@/lib/site"

/**
 * Small, always-visible marker that this site is a concept demo rather than a
 * live product.
 */
export default function DemoBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest ${className}`}
      style={{
        color: "var(--accent-yellow-text)",
        border: "1px solid var(--glass-border)",
        background: "rgba(255, 193, 7, 0.08)",
      }}
    >
      {DEMO_BADGE}
    </span>
  )
}
