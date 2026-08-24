/**
 * Single source of truth for site-wide metadata, navigation and the
 * demo-status wording used across the app.
 *
 * Smriti AI is currently a design/concept demo: there is no hosted API, SDK,
 * account system or LLM behind this site. Every surface that could be mistaken
 * for a live product links back to one of the constants below so the labelling
 * stays consistent (and testable).
 */

/**
 * Resolves the canonical origin in the order Vercel recommends:
 *   1. `NEXT_PUBLIC_SITE_URL`         — explicit override (custom domain)
 *   2. `VERCEL_PROJECT_PRODUCTION_URL` — stable production domain of the project
 *   3. `VERCEL_URL`                   — per-deployment URL (previews)
 *   4. the project's own domain       — local dev / non-Vercel hosting
 *
 * Vercel's variables carry no protocol, so one is added when missing; a trailing
 * slash is always stripped so callers can append paths safely.
 *
 * Exported for tests.
 */
export function resolveSiteUrl(env: Record<string, string | undefined> = process.env): string {
  const candidate =
    env.NEXT_PUBLIC_SITE_URL ||
    env.VERCEL_PROJECT_PRODUCTION_URL ||
    env.VERCEL_URL ||
    "https://smriti.ai"

  const withProtocol = /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`

  return withProtocol.replace(/\/+$/, "")
}

export const siteUrl = resolveSiteUrl()

export const site = {
  name: "Smriti AI",
  shortName: "Smriti",
  title: "Smriti AI | Memory Infrastructure for Intelligent Systems",
  description:
    "Context is intelligence. Memory preserves it. Smriti is a concept demo for memory infrastructure for modern AI systems.",
  url: siteUrl,
  locale: "en_US",
  contactEmail: "support@smriti.ai",
  telegram: "https://t.me/SmritiAI",
} as const

/** Short label used next to the logo and in page headers. */
export const DEMO_BADGE = "Demo"

/** One-line disclosure reused in the footer, chat demo and status page. */
export const DEMO_NOTICE =
  "Smriti AI is a concept demo. There is no hosted API, SDK or account system yet — the interface, code samples and metrics on this site are illustrative."

/** Wording for the API/SDK samples in the developers section and docs. */
export const ILLUSTRATIVE_API_NOTICE =
  "Illustrative API — the @smriti/sdk package and api.smriti.ai endpoints shown here are a planned design, not a shipped service. The snippets will not run today."

/** Wording for the scripted chat preview. */
export const DEMO_CHAT_NOTICE =
  "Scripted preview — replies are canned, no AI model is called and nothing you type is stored or sent anywhere."

export const homeSectionLinks = [
  { label: "Product", href: "/#product" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Research", href: "/#research" },
  { label: "Developers", href: "/#developers" },
  { label: "Blog", href: "/#blog" },
  { label: "Docs", href: "/docs" },
] as const

export const legalLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Status", href: "/status" },
] as const

export const lastUpdated = "August 2026"

/**
 * Footer copyright year. Kept as a constant (rather than `new Date()`) so the
 * statically rendered markup and the client bundle can never disagree — bump it
 * alongside `lastUpdated` when the site is reviewed.
 */
export const copyrightYear = 2026
