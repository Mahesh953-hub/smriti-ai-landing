import { readingTime, type ContentDocument } from "@/lib/content"

export interface BlogPost extends ContentDocument {
  /** ISO date, used for metadata and sitemap `lastModified`. */
  date: string
  /** Human date shown on cards. */
  displayDate: string
  category: string
  author: string
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-memory-matters-in-modern-ai",
    title: "Why Memory Matters in Modern AI",
    description:
      "Stateless assistants restart from zero every session. The cost is not just annoyance — it is a ceiling on how useful they can be.",
    category: "Research",
    author: "Smriti team",
    date: "2024-12-15",
    displayDate: "Dec 15, 2024",
    blocks: [
      {
        type: "paragraph",
        text: "Ask a capable model the same question on Monday and Friday and you will get two competent, unrelated answers. Nothing carried over: not the constraint you explained, not the format you asked for, not the decision you already rejected. The model did not get worse between Monday and Friday. It simply never had memory.",
      },
      {
        type: "paragraph",
        text: "That gap is easy to dismiss as a UX annoyance. It is closer to a hard ceiling. A system that cannot accumulate context cannot take on the tasks people actually want to delegate, because those tasks are defined by history — the codebase you have been shaping for a year, the customer whose contract has three exceptions, the patient whose symptoms only make sense in sequence.",
      },
      { type: "heading", text: "The prompt window is not memory" },
      {
        type: "paragraph",
        text: "The usual answer is to make the context window bigger and paste more in. That helps, and it is not memory. A context window is working memory with no policy: everything in it is equally true, equally recent and equally trusted, and it all vanishes at the end of the request. Memory implies the opposite — different lifetimes, different confidence, and an opinion about what to keep.",
      },
      {
        type: "list",
        items: [
          "A window has no notion of staleness. “The user is on the free plan” may have been true in March and wrong since April.",
          "A window has no provenance. If a belief is wrong, you cannot ask where it came from or remove just that belief.",
          "A window has no budget discipline. Pasting a year of history into every request is expensive, slow and mostly irrelevant to the current turn.",
        ],
      },
      { type: "heading", text: "Retrieval is a retrieval strategy, not a memory system" },
      {
        type: "paragraph",
        text: "The second answer is retrieval: embed everything, search at query time, inject the top matches. This is genuinely useful and it solves one specific problem — finding text that resembles a query. It does not decide what should have been written down in the first place, it does not distinguish a passing remark from a standing instruction, and it happily returns a confident chunk that has since been contradicted.",
      },
      {
        type: "quote",
        text: "Similarity is not truth. A memory layer has to answer “what is still true?”, not only “what looks like this?”",
      },
      { type: "heading", text: "What a memory layer has to do" },
      {
        type: "paragraph",
        text: "Once you treat memory as infrastructure rather than as a prompt trick, the requirements get concrete. It has to decide which observations are worth keeping, compress them without losing the reasoning, expire the ones that stop mattering, keep provenance so a wrong belief can be traced and deleted, and make all of that cheap enough to run on every request.",
      },
      {
        type: "list",
        items: [
          "Write policy: what gets recorded, and at what granularity.",
          "Lifetime: how long each kind of fact survives without reinforcement.",
          "Consolidation: how many observations become one durable summary.",
          "Provenance and deletion: which interactions produced a belief, and what must be invalidated when it goes.",
          "Retrieval budget: how much memory each request may spend.",
        ],
      },
      { type: "heading", text: "The product consequence" },
      {
        type: "paragraph",
        text: "Teams that get this right stop shipping “an assistant” and start shipping a colleague that improves. The interface barely changes; the perceived intelligence changes a lot, because the system stops asking questions it has already been answered. That is the bet behind Smriti: the interesting work in the next few years is not a larger window, it is a disciplined memory layer underneath it.",
      },
      {
        type: "note",
        text: "Smriti is a concept demo — the memory model described here is a design under review, not a hosted service you can call today.",
      },
    ],
  },
  {
    slug: "building-stateful-systems-at-scale",
    title: "Building Stateful Systems at Scale",
    description:
      "Notes on the boring engineering that decides whether a memory layer survives production: budgets, invalidation, and blast radius.",
    category: "Engineering",
    author: "Smriti team",
    date: "2024-12-10",
    displayDate: "Dec 10, 2024",
    blocks: [
      {
        type: "paragraph",
        text: "Adding memory to a product sounds like a modelling problem and turns out to be an operations problem. The moment a request depends on state accumulated over months, three unglamorous questions decide whether the feature ships: how much does recall cost per request, what happens when a stored belief is wrong, and how far does a bad write spread before someone notices.",
      },
      { type: "heading", text: "Give recall a budget, in milliseconds and tokens" },
      {
        type: "paragraph",
        text: "Memory competes with the rest of the request. If recall is allowed to take “as long as it takes”, it will, and the p99 becomes the product. Treat it like any other dependency: a hard time budget, a token budget, and a defined degraded mode that returns the cheap layers only. A system that answers with partial memory in 40 ms is better than one that answers perfectly in 900 ms.",
      },
      {
        type: "list",
        items: [
          "Cheap layers first: identity and standing constraints should be a single indexed read, never a search.",
          "Search only the deep layer, and only when the cheap layers do not already answer the question.",
          "Cache the consolidated view per subject; invalidate on write rather than recomputing per turn.",
          "Emit the memory budget in traces, so a regression shows up as a latency graph and not as a support ticket.",
        ],
      },
      { type: "heading", text: "Write less, consolidate deliberately" },
      {
        type: "paragraph",
        text: "The naive design stores every turn and hopes retrieval sorts it out. Storage is cheap; reading is not, and neither is being wrong. Consolidation — turning many observations into one durable, dated summary with links back to its sources — is what keeps the deep layer small enough to search and honest enough to trust. Do it on a schedule, not in the request path, and version the summariser so you can tell which summaries were produced by which logic.",
      },
      { type: "heading", text: "Invalidation is the hard part" },
      {
        type: "paragraph",
        text: "Every stateful system eventually stores something false. The question is whether removing it is a one-line delete or an archaeology project. If a summary was derived from ten interactions, deleting one of them has to either update or invalidate the summary — otherwise the wrong belief survives its own source. Model derivation explicitly, keep the edges, and make cascade deletion a first-class operation with a test suite.",
      },
      {
        type: "code",
        language: "text",
        code: `interaction ──┐
interaction ──┼─▶ summary(v3) ──▶ subject view (cached)
interaction ──┘

delete(interaction) ⇒ invalidate summary(v3)
                    ⇒ evict subject view
                    ⇒ re-consolidate off the request path`,
      },
      { type: "heading", text: "Contain the blast radius" },
      {
        type: "paragraph",
        text: "Stateless bugs are per-request; stateful bugs are per-account and they persist. A bad extraction that writes “prefers terse answers” to a million subjects is not a rollback away from fixed. Practical mitigations are unexciting and effective: write behind a feature flag per cohort, keep an append-only log so a bad writer can be replayed and reverted, and stamp every memory with the code version that produced it.",
      },
      {
        type: "list",
        items: [
          "Dual-write and compare before trusting a new extractor.",
          "Shadow reads: serve the old view, log the new one, diff offline.",
          "Per-subject audit endpoint from day one — you will need it for debugging long before a regulator asks.",
        ],
      },
      { type: "heading", text: "Test with time, not with fixtures" },
      {
        type: "paragraph",
        text: "Fixtures prove that recall works on a snapshot. Memory bugs live in sequences: a fact asserted, contradicted, re-asserted, then deleted. The useful test harness replays event streams against the layer and asserts the belief state at each step, which also gives you a cheap way to reproduce production incidents.",
      },
      {
        type: "note",
        text: "These notes describe the architecture Smriti is designed around. The hosted implementation does not exist yet — this site is a concept demo.",
      },
    ],
  },
  {
    slug: "the-future-of-context-aware-ai",
    title: "The Future of Context-Aware AI",
    description:
      "Where context-aware systems are heading: portable memory, memory the user can inspect, and forgetting as a feature.",
    category: "Vision",
    author: "Smriti team",
    date: "2024-12-05",
    displayDate: "Dec 5, 2024",
    blocks: [
      {
        type: "paragraph",
        text: "The current generation of assistants is impressively capable and structurally amnesiac. The next differentiator is unlikely to be another jump in raw reasoning; it is whether a system remembers you accurately, shows you what it remembers, and forgets when you ask. Three shifts look close enough to plan for.",
      },
      { type: "heading", text: "1. Memory becomes portable" },
      {
        type: "paragraph",
        text: "Today your context is trapped per-vendor: one assistant knows your writing voice, another knows your codebase, neither can share. That is an accident of implementation, not a law. Once memory is a defined layer with an export format, it becomes something a user carries between tools — the same way contacts and calendars stopped being per-application data. Vendors will resist it, and users will ask for it anyway.",
      },
      { type: "heading", text: "2. Memory becomes inspectable" },
      {
        type: "paragraph",
        text: "A system that silently accumulates beliefs about a person is a support problem before it is an ethics problem: when it is wrong, nobody can see why. Expect a plain “here is what I remember about you, sourced and dated, with a delete button” view to become table stakes. It is also the cheapest debugging tool a team can build, which is usually how features like this actually ship.",
      },
      {
        type: "quote",
        text: "If a user cannot see what the system believes about them, they cannot correct it — and every wrong belief compounds quietly.",
      },
      { type: "heading", text: "3. Forgetting becomes a feature" },
      {
        type: "paragraph",
        text: "Retention is currently sold as a virtue and treated as a default. The mature version is scoped memory: this project, this timeframe, this consent. Deliberate decay is what keeps a long-lived assistant from dragging a stale model of you around for years, and it is what makes deletion requests answerable with a straight face rather than a best effort.",
      },
      { type: "heading", text: "What this asks of the infrastructure" },
      {
        type: "list",
        items: [
          "An interchange format for memories, with provenance, confidence and timestamps.",
          "Per-memory access control, because “what the assistant knows” and “what it may say here” are different questions.",
          "Cascading deletion that is verifiable, not aspirational.",
          "Cheap enough recall that scoping memory does not cost a round trip per scope.",
        ],
      },
      { type: "heading", text: "The near-term version" },
      {
        type: "paragraph",
        text: "None of this requires a research breakthrough. It requires treating memory as a product surface with an owner, a schema and an SLA, instead of as prompt plumbing that each team reinvents. That is the layer Smriti is trying to specify — publicly and early, so the shape can be argued with before it is frozen.",
      },
      {
        type: "note",
        text: "Smriti is a concept demo. The interface, code samples and roadmap on this site are illustrative and subject to change.",
      },
    ],
  },
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function blogPostReadingTime(post: BlogPost): string {
  return readingTime(post.blocks)
}
