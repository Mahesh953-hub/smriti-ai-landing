import PageShell from "@/components/page-shell"
import Prose from "@/components/prose"
import type { ContentBlock } from "@/lib/content"
import { buildPageMetadata } from "@/lib/metadata"
import { lastUpdated, site } from "@/lib/site"

export const metadata = buildPageMetadata({
  title: "Terms",
  description: "The terms that apply to browsing this demo site: no service, no warranty, no fees.",
  path: "/terms",
})

const blocks: ContentBlock[] = [
  {
    type: "note",
    text: "There is no paid product, subscription or hosted service to buy. These terms cover using this website and its scripted demo.",
  },
  { type: "heading", text: "1. What this site is" },
  {
    type: "paragraph",
    text: "This website presents a concept for memory infrastructure for AI systems. The interface, code samples, capability comparison and roadmap are illustrative. Nothing here constitutes an offer to supply a service, a commitment to build one, or a representation that the described API exists.",
  },
  { type: "heading", text: "2. No account, no service level" },
  {
    type: "list",
    items: [
      "No accounts are created and no credentials are accepted; the “Open demo” action simply reveals a scripted preview.",
      "The site may change, break or be taken offline at any time without notice.",
      "There is no uptime commitment, support commitment or service level agreement of any kind.",
    ],
  },
  { type: "heading", text: "3. Acceptable use" },
  {
    type: "list",
    items: [
      "Do not attempt to submit personal, confidential or regulated data through the demo — it is not designed to receive it.",
      "Do not use the site to imply an affiliation, partnership or endorsement that does not exist.",
      "Automated scraping that degrades availability for other visitors is not permitted.",
    ],
  },
  { type: "heading", text: "4. Intellectual property" },
  {
    type: "paragraph",
    text: "The Smriti name, wordmark and the written content of these pages belong to their authors. Code snippets shown in the docs may be reused freely as reference material. Third-party names mentioned for comparison remain the property of their owners.",
  },
  { type: "heading", text: "5. No warranty, no liability" },
  {
    type: "paragraph",
    text: "The site is provided “as is”, without warranties of any kind, express or implied. To the maximum extent permitted by law, the authors are not liable for any loss arising from reliance on the illustrative material published here — including decisions made on the assumption that the described API or SDK is available.",
  },
  { type: "heading", text: "6. Changes to these terms" },
  {
    type: "paragraph",
    text: "These terms may be updated as the project evolves. If the project ever ships a real service, separate service terms will be published before signups open.",
  },
  { type: "heading", text: "7. Contact" },
  {
    type: "paragraph",
    text: `Questions about these terms: ${site.contactEmail}.`,
  },
]

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Terms"
      description="Plain terms for a demo site: nothing is sold, nothing is guaranteed, and nothing described here is live."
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
