import Link from "next/link"
import PageShell from "@/components/page-shell"
import { blogPostReadingTime, blogPosts } from "@/lib/blog"
import { buildPageMetadata } from "@/lib/metadata"

export const metadata = buildPageMetadata({
  title: "Blog",
  description: "Notes on memory infrastructure, stateful systems and context-aware AI from the Smriti team.",
  path: "/blog",
})

export default function BlogIndexPage() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <PageShell
      eyebrow="Blog & resources"
      title="Blog & Resources"
      description="Notes on memory infrastructure, the engineering behind stateful systems, and where context-aware AI is heading."
    >
      <ul className="space-y-6">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              className="glass-panel block p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:border-cyan-400/40 group"
              style={{ borderColor: "var(--glass-border)" }}
            >
              <span className="text-xs font-mono tracking-widest uppercase" style={{ color: "var(--accent-teal-text)" }}>
                {post.category}
              </span>
              <h2
                className="text-xl sm:text-2xl font-light mt-3 mb-3 group-hover:text-cyan-400 transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {post.title}
              </h2>
              <p className="text-sm sm:text-base mb-4" style={{ color: "var(--text-secondary)" }}>
                {post.description}
              </p>
              <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>
                {post.displayDate} · {blogPostReadingTime(post)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}
