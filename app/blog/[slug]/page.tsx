import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import PageShell from "@/components/page-shell"
import Prose from "@/components/prose"
import { blogPostReadingTime, blogPosts, getBlogPost } from "@/lib/blog"
import { buildPageMetadata } from "@/lib/metadata"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    article: { publishedTime: post.date, authors: [post.author] },
  })
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  return (
    <PageShell
      eyebrow={post.category}
      title={post.title}
      description={post.description}
      meta={
        <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
          {post.displayDate} · {blogPostReadingTime(post)} · {post.author}
        </p>
      }
    >
      <article>
        <Prose blocks={post.blocks} />
      </article>

      <div className="mt-16 pt-8 border-t" style={{ borderColor: "var(--border-light)" }}>
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--link)" }}>
          <ArrowLeft size={16} aria-hidden="true" />
          All articles
        </Link>
      </div>
    </PageShell>
  )
}
