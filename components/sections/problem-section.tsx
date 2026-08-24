/** Static section — renders on the server. */
export default function ProblemSection() {
  const problemExamples = [
    {
      title: "Customer Support Chat",
      problem: "Support agent has no memory of previous tickets",
      result: "Customer must explain entire issue again",
    },
    {
      title: "AI Writing Assistant",
      problem: "Assistant forgets user's writing style and preferences",
      result: "Each session requires retraining the AI",
    },
    {
      title: "Recommendation Engine",
      problem: "No persistent user context across sessions",
      result: "Recommendations reset; relevance drops",
    },
  ]

  return (
    <section className="py-12 md:py-16 px-6 md:px-8 relative" id="product">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-light mb-6" style={{ color: "var(--text-primary)" }}>
            The Problem
          </h2>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: "var(--text-secondary)" }}>
            Most AI systems are stateless. Each conversation starts fresh. Your AI forgets who users are, what they have
            done, what they prefer. Intelligence without memory is just pattern matching.
          </p>
        </div>

        {/* Real-world problem examples */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problemExamples.map((example, i) => (
            <div key={i} className="glass-panel p-8 border-l-2" style={{ borderColor: "var(--accent-cyan)" }}>
              <p className="text-xs font-mono uppercase tracking-wide" style={{ color: "var(--accent-teal-text)" }}>
                {example.title}
              </p>
              <p className="text-base font-light mt-4 mb-3" style={{ color: "var(--text-primary)" }}>
                {example.problem}
              </p>
              <div
                className="text-sm p-3 rounded-lg"
                style={{
                  background: "rgba(244, 114, 182, 0.1)",
                  color: "var(--text-secondary)",
                  borderLeft: "2px solid var(--accent-violet)",
                }}
              >
                {example.result}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-10 text-sm" style={{ color: "var(--text-tertiary)" }}>
          Without memory infrastructure, AI systems are fundamentally limited.
        </p>
      </div>
    </section>
  )
}
