"use client"

export default function BlogPreview() {
  const articles = [
    {
      title: "Why Memory Matters in Modern AI",
      date: "Dec 15, 2024",
      category: "Research",
    },
    {
      title: "Building Stateful Systems at Scale",
      date: "Dec 10, 2024",
      category: "Engineering",
    },
    {
      title: "The Future of Context-Aware AI",
      date: "Dec 5, 2024",
      category: "Vision",
    },
  ]

  return (
    <section className="py-24 px-6 md:px-8 relative">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light mb-16" style={{ color: "var(--text-primary)" }}>
          Blog & Resources
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <a
              key={i}
              href="#"
              className="glass-panel p-8 hover:border-cyan-400/40 transition-all duration-300 group cursor-pointer"
              style={{ borderColor: "var(--glass-border)" }}
            >
              <div className="text-xs font-mono tracking-widest mb-3 uppercase" style={{ color: "var(--accent-cyan)" }}>
                {article.category}
              </div>
              <h3
                className="text-xl font-light mb-4 group-hover:text-cyan-400 transition-colors"
                style={{ color: "var(--text-primary)" }}
              >
                {article.title}
              </h3>
              <p className="text-sm" style={{ color: "var(--text-tertiary)" }}>
                {article.date}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
