import PageShell from "@/components/page-shell"
import Prose from "@/components/prose"
import type { ContentBlock } from "@/lib/content"
import { buildPageMetadata } from "@/lib/metadata"
import { lastUpdated, site } from "@/lib/site"

export const metadata = buildPageMetadata({
  title: "Privacy",
  description: "What this site collects (very little), what it does not, and who to contact about it.",
  path: "/privacy",
})

const blocks: ContentBlock[] = [
  {
    type: "note",
    text: "Smriti AI is a concept demo with no accounts, no backend and no user database. This page describes what the website itself does, not a hosted product.",
  },
  { type: "heading", text: "What we store on your device" },
  {
    type: "list",
    items: [
      "Theme preference: one browser localStorage entry (`smriti-theme`) holding “dark” or “light” so the site does not flash on reload. Clearing site data removes it.",
      "Nothing else. There are no advertising cookies, no tracking pixels and no cross-site identifiers.",
    ],
  },
  { type: "heading", text: "What the chat preview does with your input" },
  {
    type: "paragraph",
    text: "Messages typed into the /chat preview stay in the page's React state. They are not sent to a server, not passed to an AI model and not persisted; reloading the tab discards them.",
  },
  { type: "heading", text: "Analytics" },
  {
    type: "paragraph",
    text: "The site is deployed with Vercel Analytics, which records aggregate page views and referrers without cookies and without building a profile of individual visitors. It does not receive anything you type. If the site is self-hosted without Vercel, no analytics run at all.",
  },
  { type: "heading", text: "Hosting and fonts" },
  {
    type: "list",
    items: [
      "Standard server request logs (IP address, user agent, requested path) are handled by the hosting provider for security and debugging.",
      "Web fonts are self-hosted at build time, so loading a page does not call third-party font servers.",
      "Outbound links (for example the Telegram contact link) are governed by the privacy policy of those services.",
    ],
  },
  { type: "heading", text: "What we do not do" },
  {
    type: "list",
    items: [
      "No account creation, password storage or authentication of any kind.",
      "No storage of conversation content on any server.",
      "No selling or sharing of personal data — we do not hold any to share.",
    ],
  },
  { type: "heading", text: "Changes" },
  {
    type: "paragraph",
    text: "If a real backend, accounts or an API are ever launched, this page will be rewritten before that happens rather than afterwards. Until then, treat it as describing a static marketing site.",
  },
  { type: "heading", text: "Contact" },
  {
    type: "paragraph",
    text: `Questions about this page can go to ${site.contactEmail}, or via the Telegram link in the footer.`,
  },
]

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy"
      description="The short version: this is a static demo site, and it collects almost nothing."
      meta={
        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          Last updated {lastUpdated}
        </p>
      }
    >
      <Prose blocks={blocks} />
    </PageShell>
  )
}
