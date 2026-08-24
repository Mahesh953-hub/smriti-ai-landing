# Smriti AI landing page

Marketing site and interactive concept demo for **Smriti AI** — a design study for
memory infrastructure for AI systems.

> **This is a demo, not a product.** There is no hosted API at `api.smriti.ai`, no
> published `@smriti/sdk` package, no account system and no LLM behind the chat
> preview. Every surface that could be mistaken for a live service is labelled, and
> `/status` lists exactly what runs today. The wording lives in one place:
> [`lib/site.ts`](./lib/site.ts).

## Stack

- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- Tailwind CSS 4, a few shadcn/ui primitives
- `next-themes` for light/dark (no theme flash — the class is set before first paint)
- Vitest + React Testing Library for tests

## Getting started

```bash
pnpm install
pnpm dev     # http://localhost:3000
```

pnpm ≥ 10 refuses to run dependency build scripts unless they are allow-listed, and
without them `pnpm dev` / `pnpm build` / `pnpm lint` fail with
`ERR_PNPM_IGNORED_BUILDS`. The four packages this project approves are committed in
the tracked `pnpm-workspace.yaml`:

| Package | Needed for |
| --- | --- |
| `@tailwindcss/oxide` | Tailwind 4's native CSS engine |
| `sharp` | image/OG-image processing |
| `esbuild` | Vitest's transform pipeline |
| `unrs-resolver` | ESLint import resolution |

If you ever add a dependency with its own install script, run
`pnpm approve-builds --all` and commit the updated `pnpm-workspace.yaml`.

## Scripts

| Script | Purpose |
| --- | --- |
| `pnpm dev` | Dev server |
| `pnpm build` / `pnpm start` | Production build / serve |
| `pnpm lint` | ESLint 9 flat config (`eslint.config.mjs`) |
| `pnpm typecheck` | `tsc --noEmit` (build no longer ignores type errors) |
| `pnpm test` | Vitest + Testing Library (`tests/`) |

CI runs install → lint → typecheck → test → build on every push and PR
(`.github/workflows/ci.yml`).

## Routes

| Route | What it is |
| --- | --- |
| `/` | Landing page (server-rendered; only interactive parts are client components) |
| `/chat` | Scripted chat preview — canned replies, nothing stored |
| `/docs`, `/docs/[slug]` | Docs: overview, memory model, FAQ, plus *planned* API/SDK references |
| `/blog`, `/blog/[slug]` | Three long-form articles |
| `/status` | Honest inventory of what exists vs. what is a design sketch |
| `/privacy`, `/terms` | Legal pages written for a static demo site |

Docs and blog content is plain data in `lib/docs.ts` / `lib/blog.ts`, rendered by
`components/prose.tsx` — no CMS or MDX dependency.

## Configuration

The canonical origin (used for `metadataBase`, canonical URLs, `og:url`,
`sitemap.xml` and `robots.txt`) is resolved in this order by `lib/site.ts`:

| Order | Source | Notes |
| --- | --- | --- |
| 1 | `NEXT_PUBLIC_SITE_URL` | explicit override, e.g. a custom domain |
| 2 | `VERCEL_PROJECT_PRODUCTION_URL` | stable production domain on Vercel |
| 3 | `VERCEL_URL` | per-deployment URL (previews) |
| 4 | `https://smriti.ai` | local dev / non-Vercel hosting |

Vercel supplies its variables without a protocol, so `https://` is added when
missing and trailing slashes are stripped.

Per-route titles, descriptions, canonicals and `og:url` all come from
`buildPageMetadata()` in `lib/metadata.ts`, so they cannot drift apart. The rest of
the SEO/PWA plumbing lives in `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`,
`app/opengraph-image.tsx` and the root `metadata` in `app/layout.tsx`.
