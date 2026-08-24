import { ILLUSTRATIVE_API_NOTICE } from "@/lib/site"
import type { ContentDocument } from "@/lib/content"

export interface DocPage extends ContentDocument {
  /** Short label used in the docs index list. */
  label: string
  /** "live" content describes what actually exists today, "planned" is a design sketch. */
  status: "live" | "planned"
}

export const docPages: DocPage[] = [
  {
    slug: "overview",
    label: "Overview",
    status: "live",
    title: "Overview",
    description: "What Smriti is today, what it is not, and how to read the rest of these docs.",
    blocks: [
      {
        type: "paragraph",
        text: "Smriti is a design study for memory infrastructure: the layer an AI product needs so that it can retain, recall and evolve from interactions instead of restarting every session from zero.",
      },
      {
        type: "note",
        text: "This site is a concept demo. There is no hosted Smriti API, no published SDK and no account system. Pages marked “Planned” describe an intended design so the interface can be reviewed early — they are not documentation for a running service.",
      },
      { type: "heading", text: "What exists today" },
      {
        type: "list",
        items: [
          "This marketing site and documentation set, rendered statically by Next.js.",
          "A scripted chat preview at /chat that shows the intended interaction model. Replies are canned and nothing is stored.",
          "A written specification of the memory model, the planned HTTP API and the planned SDK surface.",
        ],
      },
      { type: "heading", text: "What does not exist yet" },
      {
        type: "list",
        items: [
          "A hosted API at api.smriti.ai.",
          "The @smriti/sdk npm package or any language SDK.",
          "Accounts, API keys, billing or a free tier.",
          "Any LLM, vector store or database behind the chat preview.",
        ],
      },
      { type: "heading", text: "How to read these docs" },
      {
        type: "steps",
        items: [
          "Start with the Memory model to understand the four layers Smriti proposes.",
          "Read the Planned API reference for the request/response shapes under discussion.",
          "Skim the Planned SDKs page for the ergonomics we want in each language.",
          "Check the Status page for what is and is not running right now.",
        ],
      },
      {
        type: "paragraph",
        text: "Feedback on the model is more useful than feedback on the copy at this stage. The contact links at the bottom of every page reach the maintainers directly.",
      },
    ],
  },
  {
    slug: "memory-model",
    label: "Memory model",
    status: "live",
    title: "Memory model",
    description: "The four memory layers Smriti proposes, and the rules for promoting or decaying context.",
    blocks: [
      {
        type: "paragraph",
        text: "Most assistants treat context as one flat window: everything is either in the prompt or forgotten. Smriti models memory as four layers with different lifetimes and different retrieval costs, so that recall stays cheap while long-lived knowledge is never dropped.",
      },
      { type: "heading", text: "1. Surface" },
      {
        type: "paragraph",
        text: "The current turn and the immediate interaction: what the user just asked, what the system just answered, what tool calls are in flight. Surface memory is always in-context and is discarded when a session ends unless something promotes it.",
      },
      { type: "heading", text: "2. Active memory" },
      {
        type: "paragraph",
        text: "Recently used knowledge that should stay one hop away — the current project, the file being edited, the tone the user asked for this week. Active memory is retrieved eagerly at the start of a session and expires on a sliding window if it stops being referenced.",
      },
      { type: "heading", text: "3. Deep memory" },
      {
        type: "paragraph",
        text: "Historical patterns compressed into durable summaries: recurring preferences, past decisions and the reasoning behind them. Deep memory is retrieved on demand, usually via semantic search, and is written by summarising active memory rather than by copying raw transcripts.",
      },
      { type: "heading", text: "4. Foundation" },
      {
        type: "paragraph",
        text: "Facts that define the account and should never silently change: identity, entitlements, hard constraints, safety rules. Foundation memory is small, explicitly written, versioned and auditable.",
      },
      { type: "heading", text: "Promotion and decay" },
      {
        type: "list",
        items: [
          "Promotion is evidence-based: a fact moves deeper when it is confirmed across sessions, not on first mention.",
          "Decay is per-layer: surface expires in minutes, active in days, deep on relevance, foundation only on explicit write.",
          "Every layer keeps provenance — which interaction produced the memory — so a wrong belief can be traced and removed.",
          "Deletion has to cascade. Removing a foundation fact must invalidate the deep summaries derived from it.",
        ],
      },
      {
        type: "quote",
        text: "Storage is the easy half. A memory system earns its keep by deciding what to forget, and by being able to explain why it believes something.",
      },
      { type: "heading", text: "Why not just a vector store?" },
      {
        type: "paragraph",
        text: "A vector store answers “what looks similar to this query?”. A memory system also has to answer “what is still true?”, “what changed?” and “what may I show this user?”. Embeddings are one retrieval strategy inside the deep layer, not a substitute for the layering, lifetimes and provenance described above.",
      },
    ],
  },
  {
    slug: "api-reference",
    label: "API reference",
    status: "planned",
    title: "API reference (planned)",
    description: "The HTTP surface Smriti intends to ship. Nothing here is callable today.",
    blocks: [
      { type: "note", text: ILLUSTRATIVE_API_NOTICE },
      {
        type: "paragraph",
        text: "The planned API is intentionally small: capture context, recall it, and manage the durable facts. Everything is JSON over HTTPS with a bearer token scoped to a project.",
      },
      { type: "heading", text: "POST /v1/memory/capture" },
      {
        type: "paragraph",
        text: "Record one interaction. The service decides which layer it lands in; callers never write directly to deep or foundation memory.",
      },
      {
        type: "code",
        language: "http",
        code: `POST /v1/memory/capture
Authorization: Bearer <project key>
Content-Type: application/json

{
  "subject": "user-123",
  "action": "query",
  "context": "Prefers TypeScript examples over Python",
  "timestamp": 1734220800
}

201 Created
{
  "id": "mem_01H...",
  "layer": "active",
  "expires_at": "2026-09-01T00:00:00Z"
}`,
      },
      { type: "heading", text: "GET /v1/memory/recall" },
      {
        type: "paragraph",
        text: "Fetch what the system believes about a subject. `depth` selects how far down the layers to search; `semantic=true` enables embedding search inside the deep layer.",
      },
      {
        type: "code",
        language: "http",
        code: `GET /v1/memory/recall?subject=user-123&depth=full&semantic=true
Authorization: Bearer <project key>

200 OK
{
  "subject": "user-123",
  "memories": [
    {
      "id": "mem_01H...",
      "layer": "deep",
      "summary": "Prefers TypeScript examples; dislikes long preambles",
      "confidence": 0.82,
      "sources": ["int_98a", "int_bb1"]
    }
  ]
}`,
      },
      { type: "heading", text: "DELETE /v1/memory/{id}" },
      {
        type: "paragraph",
        text: "Forget one memory and every summary derived from it. Deletion is synchronous and returns the list of invalidated derivatives so callers can audit the cascade.",
      },
      { type: "heading", text: "Conventions under discussion" },
      {
        type: "list",
        items: [
          "Errors follow RFC 9457 problem+json with a stable `type` URI.",
          "Idempotency keys on every write, so retries never duplicate a memory.",
          "Cursor pagination on recall, because deep memory grows without bound.",
          "Per-project data residency, decided at project creation and immutable afterwards.",
        ],
      },
    ],
  },
  {
    slug: "sdks",
    label: "SDKs & libraries",
    status: "planned",
    title: "SDKs & libraries (planned)",
    description: "The client ergonomics Smriti is aiming for, in JavaScript, Python and plain HTTP.",
    blocks: [
      { type: "note", text: ILLUSTRATIVE_API_NOTICE },
      {
        type: "paragraph",
        text: "The goal for every client is two calls to get value — capture and recall — with types that make the memory layer explicit rather than hiding it behind a generic key/value bag.",
      },
      { type: "heading", text: "JavaScript / TypeScript" },
      {
        type: "code",
        language: "typescript",
        code: `// Planned package — not published yet.
import Smriti from "@smriti/sdk"

const client = new Smriti(process.env.SMRITI_API_KEY)

await client.memory.capture("user-123", {
  action: "query",
  context: userInput,
  timestamp: Date.now(),
})

const memory = await client.memory.recall("user-123", {
  depth: "full",
  semantic: true,
})`,
      },
      { type: "heading", text: "Python" },
      {
        type: "code",
        language: "python",
        code: `# Planned package — not published yet.
from smriti import Smriti

client = Smriti(api_key=os.getenv("SMRITI_API_KEY"))

client.memory.capture("user-123", action="query", context=user_input)

memory = client.memory.recall("user-123", depth="full", semantic=True)`,
      },
      { type: "heading", text: "Design constraints" },
      {
        type: "list",
        items: [
          "No hidden global state: a client instance owns its credentials and base URL.",
          "Typed layers, so `memory.layer` narrows to surface | active | deep | foundation.",
          "Retries and idempotency handled in the client, not left to the caller.",
          "Streaming recall for large subjects, with the same shape as the batch response.",
        ],
      },
      {
        type: "paragraph",
        text: "If you would use a client like this, the fastest way to influence its shape is to say so before it is written — see the contact links below.",
      },
    ],
  },
  {
    slug: "faq",
    label: "FAQ",
    status: "live",
    title: "FAQ",
    description: "Straight answers about the state of the project, the demo and the data it does not collect.",
    blocks: [
      { type: "heading", text: "Can I sign up or get an API key?" },
      {
        type: "paragraph",
        text: "No. There is no account system, no key issuance and no billing. The “Open demo” button opens the scripted preview, it does not create an account.",
      },
      { type: "heading", text: "Does the chat preview use an AI model?" },
      {
        type: "paragraph",
        text: "No. Replies are picked from a short scripted list on the client. No network request is made, no model is called and no message leaves the browser tab.",
      },
      { type: "heading", text: "Is any of my data stored?" },
      {
        type: "paragraph",
        text: "The site keeps one browser-local value: your light/dark theme preference. Messages typed into the preview live in React state and disappear on reload. See the Privacy page for the full picture.",
      },
      { type: "heading", text: "Are the comparison table and metrics real benchmarks?" },
      {
        type: "paragraph",
        text: "No. The capability table is a positioning sketch based on how typical RAG stacks and vector stores behave, not a measured benchmark, and it is labelled as such on the page.",
      },
      { type: "heading", text: "When will the API ship?" },
      {
        type: "paragraph",
        text: "There is no committed date. The Status page lists what is running today and what is still a design document; it is updated when that changes rather than on a schedule.",
      },
    ],
  },
]

export interface DocGroup {
  title: string
  description: string
  slugs: string[]
}

export const docGroups: DocGroup[] = [
  {
    title: "Getting started",
    description: "What Smriti is today and how to navigate the project.",
    slugs: ["overview", "faq"],
  },
  {
    title: "Core concepts",
    description: "The model behind the product pitch.",
    slugs: ["memory-model"],
  },
  {
    title: "Reference (planned)",
    description: "Design sketches for the API and clients. Not callable yet.",
    slugs: ["api-reference", "sdks"],
  },
]

export function getDocPage(slug: string): DocPage | undefined {
  return docPages.find((page) => page.slug === slug)
}

export function getDocPages(slugs: readonly string[]): DocPage[] {
  return slugs.flatMap((slug) => {
    const page = getDocPage(slug)
    return page ? [page] : []
  })
}
