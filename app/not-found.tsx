import Link from "next/link"
import PageShell from "@/components/page-shell"

export default function NotFound() {
  return (
    <PageShell
      eyebrow="404"
      title="Page not found"
      description="That URL does not exist on this site. These do:"
    >
      <ul className="space-y-3">
        {[
          { href: "/", label: "Home", detail: "The landing page and product overview." },
          { href: "/docs", label: "Documentation", detail: "The memory model and the planned API." },
          { href: "/blog", label: "Blog", detail: "Notes on memory infrastructure." },
          { href: "/status", label: "Status", detail: "What is running and what is not." },
        ].map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover-surface glass-panel block p-5 rounded-xl transition-colors">
              <span className="block" style={{ color: "var(--text-primary)" }}>
                {link.label}
              </span>
              <span className="block text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>
                {link.detail}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
