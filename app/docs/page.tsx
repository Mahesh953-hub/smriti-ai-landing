import Link from "next/link"
import { ChevronRight } from "lucide-react"
import PageShell from "@/components/page-shell"
import { docGroups, getDocPages } from "@/lib/docs"
import { buildPageMetadata } from "@/lib/metadata"
import { DEMO_NOTICE, site } from "@/lib/site"

export const metadata = buildPageMetadata({
  title: "Documentation",
  description: "How Smriti models memory, what exists today, and the planned API and SDK surface.",
  path: "/docs",
})

export default function DocsPage() {
  return (
    <PageShell
      eyebrow="Reference"
      title="Documentation"
      description="How Smriti models memory, what exists today, and the API surface we plan to build."
    >
      <p
        className="glass-panel p-5 rounded-xl text-sm leading-relaxed mb-12"
        style={{ color: "var(--text-secondary)", borderLeft: "2px solid var(--color-yellow)" }}
      >
        <span className="font-mono text-xs uppercase tracking-widest mr-2" style={{ color: "var(--accent-yellow-text)" }}>
          Note
        </span>
        {DEMO_NOTICE}
      </p>

      <div className="space-y-12">
        {docGroups.map((group) => (
          <section key={group.title} className="space-y-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-light" style={{ color: "var(--text-primary)" }}>
                {group.title}
              </h2>
              <p className="text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>
                {group.description}
              </p>
            </div>

            <ul className="space-y-2">
              {getDocPages(group.slugs).map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/docs/${page.slug}`}
                    className="hover-surface flex items-start gap-3 py-3 px-3 -mx-3 rounded-lg transition-colors duration-200"
                  >
                    <ChevronRight size={18} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent-teal-text)" }} aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2">
                        <span style={{ color: "var(--text-primary)" }}>{page.label}</span>
                        {page.status === "planned" ? (
                          <span
                            className="rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest"
                            style={{ color: "var(--accent-pink-text)", border: "1px solid var(--glass-border)" }}
                          >
                            Planned
                          </span>
                        ) : null}
                      </span>
                      <span className="block text-sm mt-1" style={{ color: "var(--text-tertiary)" }}>
                        {page.description}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="glass-panel p-8 sm:p-12 rounded-3xl text-center mt-16">
        <h2 className="text-2xl sm:text-3xl font-light mb-4" style={{ color: "var(--text-primary)" }}>
          Need More Help?
        </h2>
        <p className="text-base sm:text-lg mb-8 max-w-2xl mx-auto" style={{ color: "var(--text-secondary)" }}>
          These docs cover the model and the planned interface. For questions about the design, or to tell us what you
          would need from a memory layer:
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`mailto:${site.contactEmail}`}
            className="px-8 py-3 rounded-full font-medium transition-all duration-200 inline-block"
            style={{ background: "var(--action-bg)", color: "var(--action-fg)" }}
          >
            Email the team
          </a>
          <Link
            href="/"
            className="px-8 py-3 rounded-full font-medium transition-all duration-200 inline-block"
            style={{ borderColor: "var(--color-pink)", border: "1px solid", color: "var(--text-primary)" }}
          >
            Back to Home
          </Link>
        </div>
      </div>
    </PageShell>
  )
}
