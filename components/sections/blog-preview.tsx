import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { blogPostReadingTime, blogPosts } from "@/lib/blog"

/** Static section — no hooks, so it renders on the server. */
export default function BlogPreview() {
  const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)

  return (
    <section className="py-24 px-6 md:px-8 relative" id="blog">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-light" style={{ color: "var(--text-primary)" }}>
            Blog &amp; Resources
          </h2>
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm" style={{ color: "var(--link)" }}>
            All articles
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="glass-panel p-8 hover:border-cyan-400/40 transition-all duration-300 group"
              style={{ borderColor: "var(--glass-border)" }}
            >
              <div className="text-xs font-mono tracking-widest mb-3 uppercase" style={{ color: "var(--accent-teal-text)" }}>
                {post.category}
              </div>
              <h3
                className="text-xl font-light mb-4 group-hover:text-cyan-400 transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {post.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                {post.displayDate} · {blogPostReadingTime(post)}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
