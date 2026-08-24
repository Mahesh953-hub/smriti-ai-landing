import Link from "next/link"
import PageShell from "@/components/page-shell"
import { buildPageMetadata } from "@/lib/metadata"
import { DEMO_NOTICE, lastUpdated } from "@/lib/site"

export const metadata = buildPageMetadata({
  title: "Status",
  description: "An honest inventory of what runs today, what is a scripted demo, and what has not been built.",
  path: "/status",
})

type State = "operational" | "demo" | "not-built"

const stateStyles: Record<State, { label: string; color: string }> = {
  operational: { label: "Operational", color: "var(--accent-teal-text)" },
  demo: { label: "Scripted demo", color: "var(--accent-yellow-text)" },
  "not-built": { label: "Not built", color: "var(--accent-pink-text)" },
}

const components: { name: string; state: State; detail: string }[] = [
  {
    name: "Marketing site",
    state: "operational",
    detail: "Statically rendered pages. No server-side state, so there is nothing to fail at request time.",
  },
  {
    name: "Documentation & blog",
    state: "operational",
    detail: "Static content shipped with the site. Pages labelled “Planned” describe a design, not a running service.",
  },
  {
    name: "Chat preview (/chat)",
    state: "demo",
    detail: "Replies come from a short scripted list in the browser. No model, no network call, no storage.",
  },
  {
    name: "Memory API (api.smriti.ai)",
    state: "not-built",
    detail: "The endpoints in the API reference are a design sketch. The host does not serve traffic.",
  },
  {
    name: "SDKs (@smriti/sdk, smriti for Python)",
    state: "not-built",
    detail: "Not published to npm or PyPI. The samples are illustrative and will not install.",
  },
  {
    name: "Accounts, API keys, billing",
    state: "not-built",
    detail: "There is no authentication system and no free tier. Nothing on this site creates an account.",
  },
]

export default function StatusPage() {
  return (
    <PageShell
      eyebrow="Status"
      title="Status"
      description="What is actually running, stated plainly. This page is maintained by hand and updated when reality changes — it is not fed by uptime monitoring."
      meta={
        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          Last reviewed {lastUpdated}
        </p>
      }
    >
      <p
        className="glass-panel p-5 rounded-xl text-sm leading-relaxed mb-10"
        style={{ color: "var(--text-secondary)", borderLeft: "2px solid var(--color-yellow)" }}
      >
        <span className="font-mono text-xs uppercase tracking-widest mr-2" style={{ color: "var(--accent-yellow-text)" }}>
          Note
        </span>
        {DEMO_NOTICE}
      </p>

      <ul className="space-y-3">
        {components.map((component) => {
          const state = stateStyles[component.state]
          return (
            <li key={component.name} className="glass-panel p-5 rounded-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base sm:text-lg font-light" style={{ color: "var(--text-primary)" }}>
                  {component.name}
                </h2>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest" style={{ color: state.color }}>
                  <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: state.color }} />
                  {state.label}
                </span>
              </div>
              <p className="text-sm mt-2" style={{ color: "var(--text-secondary)" }}>
                {component.detail}
              </p>
            </li>
          )
        })}
      </ul>

      <h2 className="text-xl sm:text-2xl font-light mt-14 mb-4" style={{ color: "var(--text-primary)" }}>
        Incident history
      </h2>
      <p className="text-base" style={{ color: "var(--text-secondary)" }}>
        None recorded. A static site with no backend has little to report, and we would rather leave this section empty
        than publish a fabricated 99.99% figure.
      </p>

      <h2 className="text-xl sm:text-2xl font-light mt-14 mb-4" style={{ color: "var(--text-primary)" }}>
        What would change this page
      </h2>
      <p className="text-base mb-5" style={{ color: "var(--text-secondary)" }}>
        The first real entries here will appear when there is something to monitor: a deployed API, issued keys, and an
        agreed error budget. Until then the{" "}
        <Link href="/docs/overview" style={{ color: "var(--link)" }}>
          docs overview
        </Link>{" "}
        is the best description of scope, and the{" "}
        <Link href="/docs/faq" style={{ color: "var(--link)" }}>
          FAQ
        </Link>{" "}
        answers the questions we get most often.
      </p>
    </PageShell>
  )
}
