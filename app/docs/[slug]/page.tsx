import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import PageShell from "@/components/page-shell"
import Prose from "@/components/prose"
import { docPages, getDocPage } from "@/lib/docs"
import { buildPageMetadata } from "@/lib/metadata"

interface DocPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return docPages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: DocPageProps): Promise<Metadata> {
  const { slug } = await params
  const page = getDocPage(slug)
  if (!page) return {}

  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: `/docs/${page.slug}`,
  })
}

export default async function DocDetailPage({ params }: DocPageProps) {
  const { slug } = await params
  const page = getDocPage(slug)
  if (!page) notFound()

  return (
    <PageShell
      eyebrow="Documentation"
      title={page.title}
      description={page.description}
      meta={
        page.status === "planned" ? (
          <span
            className="inline-flex rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-widest"
            style={{ color: "var(--accent-pink-text)", border: "1px solid var(--glass-border)" }}
          >
            Planned design — not available yet
          </span>
        ) : null
      }
    >
      <Prose blocks={page.blocks} />

      <div className="mt-16 pt-8 border-t" style={{ borderColor: "var(--border-light)" }}>
        <Link href="/docs" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--link)" }}>
          <ArrowLeft size={16} aria-hidden="true" />
          All documentation
        </Link>
      </div>
    </PageShell>
  )
}
