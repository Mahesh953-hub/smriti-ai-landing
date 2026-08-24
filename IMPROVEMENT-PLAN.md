# Smriti AI Landing Page — Improvement Plan

**Repository:** `Mahesh953-hub/smriti-ai-landing`
**Audited path:** `/code/Mahesh953-hub/smriti-ai-landing` (branch `main`)
**Stack:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript + Tailwind CSS 4, shadcn/ui components. Marketing landing page for "Smriti AI" (a v0.app-generated placeholder/demo product — no real backend).
**Audit type:** Read-only code review. No files were edited, committed, or pushed as part of this audit.

---

## 1. Bugs

### 1.1 CRITICAL — Mobile visitors are redirected to a blank page
- **File:** `app/page.tsx` (client component, `Home` function, mobile-detection `useEffect`)
- **Description:** A regex test against `navigator.userAgent` (`/Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i`) is used to detect mobile devices. When it matches, the code executes `window.location.href = "about:blank"`. This means **every visitor on a mobile phone or tablet is immediately redirected to a blank browser page** — the site is completely unusable on mobile, which is presumably a large fraction of traffic for a marketing landing page.
- **Suggested fix:** Remove this redirect entirely, or replace it with genuine responsive handling (the page already appears to use Tailwind responsive classes elsewhere). If a "mobile not supported" message is truly intended, replace `about:blank` with a proper in-app notice component instead of navigating away. This should be the very first fix made.

### 1.2 Theme flash / hydration mismatch (FOUC)
- **File:** `app/page.tsx`
- **Description:** `isDark` is initialized via `useState(true)`, but the `.dark` class is only attached to `document.documentElement` inside a `useEffect` (i.e., after the first client paint). Confirmed via `curl` against the running dev server: the server-rendered `<html>` tag has no `.dark` class (only the Playfair Display font-variable class), while `app/globals.css` defines separate light/dark CSS variable sets keyed off `html.dark`. The result is a visible flash of light-themed styling immediately after page load, right before JS applies the dark class.
- **Suggested fix:** Set the theme class during SSR (e.g. a small inline `<script>` in `app/layout.tsx` that runs before hydration, or use `next-themes`'s `ThemeProvider` — which is already installed as a dependency and even has a wrapper component `components/theme-provider.tsx`, but that wrapper is never mounted anywhere in the app).

### 1.3 `components/navbar.tsx` — dead "Blog" nav link
- **Description:** The nav config contains `{ label: "Blog", href: "#blog" }`, but no element anywhere in the DOM has `id="blog"`. `components/sections/blog-preview.tsx` renders the blog section in a `<section>` with no `id` attribute at all. Clicking "Blog" in the nav does nothing (or scrolls to top). All other anchor nav links (`#product`, `#how-it-works`, `#research`, `#developers`) correctly match real `id` attributes in `problem-section.tsx`, `how-it-works.tsx`, `research-section.tsx`, and `developers-section.tsx` respectively.
- **Suggested fix:** Add `id="blog"` to the `<section>` in `blog-preview.tsx`.

### 1.4 `components/hero.tsx` — dead "View Documentation" CTA
- **Description:** The "View Documentation" `<Button variant="outline">` has no `onClick` handler and is not wrapped in a `Link`/`href`. Clicking it does nothing, even though a `/docs` route exists in the app.
- **Suggested fix:** Wrap the button in `next/link` pointing at `/docs`, or add an `onClick` router push.

### 1.5 `components/footer.tsx` — dead links throughout
- **Description:** The "Product" column (Pricing, Features, Security), the "Company" column (Blog, Careers), and the bottom legal row (Privacy, Terms, Status) all use `href="#"`. Only "Contact" (linking to `https://t.me/SmritiAI`) is a real link. None of these pages exist in the repo.
- **Suggested fix:** Either build the missing pages (see Section 2) or remove/gray-out the links until content exists, so users aren't clicking dead placeholders.

### 1.6 `components/login-modal.tsx` — fake, no-op authentication
- **Description:**
  - `username` state defaults to the hardcoded string `"kailashhh"` and `password` defaults to `"hhhs"` — leftover test credentials are pre-filled and visible in the UI on every load.
  - `handleSubmit` performs no validation of any kind. It sets a loading flag, waits 800ms via `setTimeout`, and then unconditionally does `window.location.href = "/chat"` — any input (or no input at all) "succeeds."
  - There is no real auth backend, no password requirements, no "forgot password," no sign-up flow, no OAuth.
- **Suggested fix:** At minimum, remove the hardcoded default credentials before any public demo. Longer-term, wire up a real (or clearly-labeled "demo") auth flow — see Section 2.

### 1.7 `app/chat/page.tsx` — static demo-only chat, plus stale test data
- **Description:**
  - `handleSendMessage` always appends the same hardcoded assistant reply ("I remember that. How can I help?") regardless of what the user typed — there is no real AI/backend integration.
  - `userName` state defaults to `"Kailash"`, shown in a "Welcome, {userName}" greeting — leftover developer/test data.
  - `recentMemories` contains a single hardcoded fake memory entry (a "Telegram bot plugin dev conversation" dated "Dec 28th") — placeholder data, not representative of a working memory feature.
  - Uses the deprecated `onKeyPress` handler on the message input (React recommends `onKeyDown`).
- **Suggested fix:** Either clearly label the page as a demo/preview, or connect it to a real backend. Replace hardcoded name/memory data with either real user data or clearly-fictional example content, and switch `onKeyPress` → `onKeyDown`.

### 1.8 `components/sections/how-it-works.tsx` — auto-scroll fights user input
- **Description:** A `setInterval(autoScroll, 50)` increments `container.scrollLeft += 2` indefinitely. It never pauses on hover/touch/focus, so it actively overrides any attempt by the user to manually scroll the carousel backward (the next tick just scrolls it forward again 50ms later). It also keeps running even when the section is off-screen, wasting CPU. No `prefers-reduced-motion` check.
- **Suggested fix:** Pause the interval on `mouseenter`/`touchstart`/focus-within, stop it when the element isn't in the viewport (e.g. `IntersectionObserver`), and respect `prefers-reduced-motion`.

### 1.9 `components/sections/research-section.tsx` — same auto-scroll problem, plus a11y concern
- **Description:** A `setInterval` every 30ms increments `container.scrollTop += 1`, looping back to 0 at the end, with the same "fights manual scroll" issue as 1.8. It also applies a `filter: blur(${blur}px)` to text based on scroll depth, which can reduce legibility of real content — a potential WCAG readability concern. No `prefers-reduced-motion` check.
- **Suggested fix:** Same interaction fix as 1.8; reconsider or cap the blur effect so text always remains legible, and add a reduced-motion fallback that disables both the scroll and the blur.

### 1.10 `components/sections/blog-preview.tsx` — root cause of 1.3, plus its own dead links
- **Description:** In addition to lacking `id="blog"` (see 1.3), all three hardcoded article cards ("Why Memory Matters in Modern AI," "Building Stateful Systems at Scale," "The Future of Context-Aware AI") link to `href="#"` — there are no real blog post pages. The component also unnecessarily uses `"use client"` despite having no hooks or state.
- **Suggested fix:** Add the missing `id`, build real blog post pages (or link out to an external blog), and drop `"use client"` since the component is static.

### 1.11 `app/layout.tsx` — fonts loaded but never actually applied
- **Description:** `Geist` and `Geist_Mono` are imported via `next/font/google` (as `_geist` / `_geistMono`), which triggers font loading/optimization at build time, but their `.className`/`.variable` output is never applied anywhere in the DOM — only `_playfairDisplay.variable` is applied to `<html>`. Meanwhile `app/globals.css` defines `--font-sans: "Geist", "Geist Fallback"` and `--font-mono: "Geist Mono", "Geist Mono Fallback"` as literal font-family name strings. Because `next/font/google` scopes generated font-family names to CSS variables/class names rather than registering global families literally named `"Geist"`, these CSS variables likely never resolve to the actually-loaded font, and the site silently falls back to the system sans-serif stack — after paying the cost of loading two Google fonts that are not used.
- **Suggested fix:** Either wire the fonts up correctly (apply `_geist.variable` / `_geistMono.variable` to `<html>` or `<body>`, and reference those CSS variables — not the literal name "Geist" — in `globals.css`), or remove the unused imports to save load time.

### 1.12 `app/page.tsx` and others — entire homepage forced to client-render
- **Description:** `app/page.tsx` has a top-level `"use client"` directive, meaning the entire homepage (which is otherwise mostly static marketing content) opts out of React Server Components / server rendering benefits.
- **Suggested fix:** Split out only the interactive pieces (mobile-detection effect, theme state, modal open/close) into small client components, and let the page shell and static sections stay as server components.

### 1.13 `next.config.mjs` — TypeScript errors silently ignored at build time
- **Description:** `typescript: { ignoreBuildErrors: true }` means `next build` will succeed even if TypeScript errors are introduced in the future. Running `npx tsc --noEmit` directly today shows **no current errors** (confirmed clean), but this flag removes the safety net for all future changes.
- **Suggested fix:** Remove `ignoreBuildErrors: true` (or at least add a CI step that runs `tsc --noEmit` so type errors are caught even though the build itself ignores them).

### 1.14 `pnpm lint` is broken out of the box
- **Description:** `package.json` defines `"lint": "eslint ."`, but there is no `eslint` (or `eslint-config-next`) package in `dependencies`/`devDependencies`, and no ESLint config file exists anywhere in the repo (confirmed via `find`/`ls` — no `.eslintrc*`, no `eslint.config.*`). Running `pnpm lint` fails immediately with `sh: 1: eslint: not found`.
- **Suggested fix:** Add `eslint` + `eslint-config-next` (matching the installed Next.js major version) as dev dependencies and generate a config, e.g. via `npx next lint` the first time.

### 1.15 Orphaned duplicate stylesheet
- **File:** `styles/globals.css` (125 lines) vs. the actually-used `app/globals.css` (385 lines, imported by `app/layout.tsx`)
- **Description:** `styles/globals.css` is a stale, smaller duplicate with different CSS custom-property values (uses `.dark` selector instead of `html.dark`, single-quoted `@import 'tailwindcss'`, missing many gradient/color variables and typography rules present in the current file). Confirmed via `grep` that `styles/globals.css` is not imported/referenced anywhere in the codebase.
- **Suggested fix:** Delete `styles/globals.css` (and the `styles/` directory if nothing else lives there) to avoid future confusion about which stylesheet is "real."

### 1.16 Dead/unused components
- **Description:** Confirmed via `grep -rn` across `app/` and `components/` that the following are never imported/used anywhere outside their own file:
  - `components/memory-visualization.tsx` — entirely unused.
  - `components/theme-provider.tsx` — wraps `next-themes`'s `ThemeProvider` but is never mounted (e.g. not in `app/layout.tsx`).
  - `components/theme-toggle.tsx` — standalone `ThemeToggle` component, never imported; instead `components/navbar.tsx` and `app/chat/page.tsx` each duplicate their own inline theme-toggle icon-switch logic.
- **Suggested fix:** Either delete the dead files, or (better) actually adopt `theme-provider.tsx` + `theme-toggle.tsx` as the single source of theme logic and remove the duplicated inline versions in `navbar.tsx`/`chat/page.tsx` — this would also fix the FOUC issue in 1.2 for free, since `next-themes` handles the no-flash SSR case out of the box.

### 1.17 `app/docs/page.tsx` — fully non-interactive "documentation"
- **Description:** Unnecessary `"use client"` (no hooks/state used). The `sections` array (Getting Started, Core Concepts, API Reference, SDKs & Libraries) is rendered as plain `<div>` elements with no `href` and no `onClick` — clicking them does nothing. The page is decorative only, not a working docs index.
- **Suggested fix:** Drop `"use client"`; either link each section to real content/anchors, or clearly mark the page as "coming soon" rather than presenting non-functional clickable-looking cards.

---

## 2. Missing / Incomplete Features

- **No real backend / AI integration.** The "chat" experience (`app/chat/page.tsx`) is a scripted demo with a single hardcoded reply — there is no actual memory-storage or LLM integration behind it, despite the product's core pitch being memory infrastructure.
- **No real authentication.** `login-modal.tsx` accepts any input (or none) and always "succeeds" after a fake delay. There's no session/token model, no backend user store, no sign-up, no password reset, no OAuth providers.
- **Fictional/unpublished SDK referenced in marketing copy.** `components/sections/developers-section.tsx` shows code examples importing `@smriti/sdk` and calling `https://api.smriti.ai/v1/memory/...` — neither the npm package nor the API appear to exist; these are purely illustrative placeholders and should be labeled as such (or built) so visitors aren't misled.
- **No real blog.** `components/sections/blog-preview.tsx` shows three hardcoded article cards, all linking to `#`. No blog post pages or CMS integration exist.
- **No real docs content.** `app/docs/page.tsx` lists four documentation categories with no actual underlying pages/content.
- **No legal pages.** Footer links to "Privacy," "Terms," and "Status" all point to `#` — none of these pages exist.
- **No SEO/metadata infrastructure:**
  - No `app/favicon.ico`, `app/icon.tsx`, or `app/apple-icon.tsx` (Next.js App Router file-based icon convention unused). `public/` does contain favicon-like assets (`apple-icon.png`, `icon-dark-32x32.png`, `icon-light-32x32.png`, `icon.svg`), but none are wired up via `metadata.icons` in `app/layout.tsx`, and their location/naming means Next.js won't auto-serve them either. Confirmed via `curl` of the rendered `<head>` — no `<link rel="icon">` tag is emitted at all.
  - No Open Graph or Twitter Card metadata (`metadata.openGraph` / `metadata.twitter` absent from `app/layout.tsx` — only `title`, `description`, and `generator: 'v0.app'` are set).
  - No `metadataBase` / canonical URL configured.
  - No `app/robots.ts` or `public/robots.txt`.
  - No `app/sitemap.ts` or `public/sitemap.xml`.
  - No `manifest.json`/`site.webmanifest` for PWA/home-screen icons.
- **No automated tests.** No test framework, config, or test files were found anywhere in the repository.
- **No CI configuration.** No `.github/workflows/` directory exists — there is no automated build/lint/type-check pipeline on push or PR.
- **No `hooks/` directory despite alias.** `components.json` (shadcn/ui config) declares a `hooks` alias, but no `hooks/` directory actually exists in the repo — either dead config or a sign that intended custom hooks were never extracted.
- **Unused placeholder assets.** `public/placeholder-logo.png`, `placeholder-logo.svg`, `placeholder-user.jpg`, `placeholder.jpg`, `placeholder.svg` appear to be generic v0.app template boilerplate; worth confirming actual usage and removing if unused, to reduce repo/deploy size.

---

## 3. Upgrades / Improvements

### Dependency upgrades (from `pnpm outdated`)
**Major version bumps available (test carefully, may include breaking changes):**
| Package | Current | Latest |
|---|---|---|
| `typescript` | 5.0.2 | 7.0.2 |
| `lucide-react` | 0.454.0 | 1.33.0 |
| `@hookform/resolvers` | 3.10.0 | 5.9.1 |
| `@vercel/analytics` | 1.3.1 | 2.0.1 |
| `react-day-picker` | 9.8.0 | 10.0.1 |
| `react-resizable-panels` | 2.1.7 | 4.12.3 |
| `recharts` | 2.15.4 | 3.10.1 |
| `sonner` | 1.7.4 | 2.0.8 |
| `zod` | 3.25.76 | 4.4.3 |

Note: installed TypeScript (5.0.2) is currently below Next.js's own recommended minimum (v5.1.0) — the `next build` output explicitly warns about this — and below what `"typescript": "^5"` in `package.json` should ideally resolve to, suggesting a stale lockfile. This should be bumped even before considering the major-version 7.x jump.

**Minor/patch bumps available (lower risk):**
- `next` 16.0.10 → 16.3.2
- `react` / `react-dom` 19.2.0 → 19.2.8
- Numerous `@radix-ui/react-*` packages, e.g. `react-accordion` 1.2.2→1.2.20, `react-dialog` 1.1.4→1.1.23, `react-avatar` 1.1.2→1.2.6, `react-checkbox` 1.1.3→1.3.11, `react-select` 2.1.4→2.3.7, `react-slot` 1.1.1→1.3.3, `react-switch` 1.1.2→1.3.7, `react-tooltip` 1.1.6→1.2.16 (and others in the same family)
- `tailwindcss` (dev) 4.1.9 → 4.3.3
- `@tailwindcss/postcss` (dev) 4.1.9 → 4.3.3
- `@types/react` (dev) 19.0.0 → 19.2.18
- `@types/react-dom` (dev) 19.0.0 → 19.2.4
- `@types/node` (dev) 22.0.0 → 26.2.0
- `autoprefixer` 10.4.20 → 10.5.4
- `cmdk` 1.0.4 → 1.1.1
- `date-fns` 4.1.0 → 4.4.0
- `embla-carousel-react` 8.5.1 → 8.6.0
- `input-otp` 1.4.1 → 1.5.0
- `react-hook-form` 7.60.0 → 7.86.0
- `tailwind-merge` 3.3.1 → 3.6.0
- `tw-animate-css` (dev) 1.3.3 → 1.4.0
- `postcss` (dev) 8.5.0 → 8.5.26

### Tooling / process
- **Fix ESLint setup** (see Bug 1.14) — add `eslint` + `eslint-config-next` and a config so `pnpm lint` actually works; this is a prerequisite for catching many of the other issues automatically going forward.
- **Add CI** (GitHub Actions or similar) running `pnpm install`, `pnpm lint`, `npx tsc --noEmit`, and `pnpm build` on every PR — none of this currently runs automatically anywhere.
- **Add automated tests.** Even a small suite (component smoke tests with React Testing Library, or Playwright for the couple of real user flows) would catch regressions like the mobile redirect bug (1.1) far earlier than manual review.
- **Remove `typescript.ignoreBuildErrors` and `images.unoptimized`** in `next.config.mjs` once the codebase is verified clean under strict checking; re-enabling Next's image optimization will also improve performance for any real images added later (currently `images: { unoptimized: true }` disables it entirely).
- **`baseline-browser-mapping` staleness warning** — `pnpm build` repeatedly warns that Baseline browser-compat data is over two months old; run `npm i baseline-browser-mapping@latest -D` to refresh it.

### Performance
- Split `app/page.tsx` out of a single giant client component (see Bug 1.12) so static marketing sections can be server-rendered.
- Fix or remove the unused Geist/Geist Mono font loading (Bug 1.11) to avoid paying for fonts that never render.
- Stop the two auto-scrolling carousels (Bugs 1.8/1.9) from running via `setInterval` when off-screen; gate them with `IntersectionObserver` and pause on user interaction.
- Re-enable Next.js image optimization (`images.unoptimized: true` → remove/false) once real, appropriately-sized images are used with `next/image`.

### Accessibility
- `login-modal.tsx`: add `role="dialog"` / `aria-modal="true"` to the modal container, trap focus while open, auto-focus the first field, support Escape-to-close, and add `aria-label` to the icon-only close button.
- `developers-section.tsx`: add `aria-label` to the icon-only copy-to-clipboard button.
- Respect `prefers-reduced-motion` in `hero.tsx`'s rotating headline interval and in both auto-scrolling carousels (1.8/1.9).
- Reconsider the scroll-driven text blur in `research-section.tsx` — it can reduce legibility below WCAG-comfortable contrast/readability even though it's a stylistic effect, not a contrast violation per se.

### SEO
- Wire up `metadata.icons`, `metadata.openGraph`, `metadata.twitter`, and `metadata.metadataBase` in `app/layout.tsx`.
- Add `app/robots.ts` and `app/sitemap.ts` (Next.js App Router conventions) so search engines can crawl and index the site properly.
- Move/rename the existing `public/*icon*` assets into the App Router's file-based icon convention (`app/icon.png`, `app/apple-icon.png`, etc.) so Next.js auto-serves them, or reference them explicitly via `metadata.icons`.

### Code quality
- Remove the duplicated inline theme-toggle logic in `navbar.tsx` and `chat/page.tsx` in favor of the existing (currently unused) `theme-toggle.tsx` + `theme-provider.tsx` pair, wiring `next-themes` up properly — this simultaneously fixes the FOUC bug (1.2).
- Delete confirmed-dead files: `components/memory-visualization.tsx`, `components/theme-provider.tsx` (only if not adopted per above), `components/theme-toggle.tsx` (only if not adopted per above), `styles/globals.css`.
- Replace deprecated `onKeyPress` with `onKeyDown` in `app/chat/page.tsx`.
- Audit and remove unused `public/placeholder-*` template assets if confirmed unreferenced.

---

## 4. Suggested Priority / Order

### Quick wins (small, low-risk, high-value — do these first)
1. **Remove the mobile `about:blank` redirect** in `app/page.tsx` (Bug 1.1) — this is a site-breaking bug for all mobile traffic and must be fixed before anything else.
2. Remove hardcoded default credentials in `login-modal.tsx` (Bug 1.6) so no test credentials are visible to real users.
3. Fix the dead "Blog" nav link by adding `id="blog"` to `blog-preview.tsx` (Bugs 1.3/1.10).
4. Wire up the "View Documentation" button in `hero.tsx` to link to `/docs` (Bug 1.4).
5. Fix ESLint setup (`pnpm lint` currently fails outright) (Bug 1.14 / Upgrades §Tooling).
6. Delete confirmed dead files: `memory-visualization.tsx`, `styles/globals.css`, and either delete or adopt `theme-provider.tsx`/`theme-toggle.tsx` (Bug 1.16).
7. Add favicons/`metadata.icons`, `app/robots.ts`, and `app/sitemap.ts` (Missing Features §SEO) — cheap to add, meaningful SEO/branding improvement.
8. Bump low-risk minor/patch dependency versions (`next`, `react`/`react-dom` patch bumps, `@radix-ui/*` minor bumps, `tailwindcss` patch bump) and refresh `baseline-browser-mapping`.
9. Pause the two auto-scroll carousels on hover/interaction and when off-screen (Bugs 1.8/1.9) — self-contained, localized fix with clear UX payoff.

### Medium effort
10. Fix the theme FOUC by adopting `next-themes` properly (Bug 1.2, ties into item 6).
11. Add Open Graph / Twitter Card metadata (Missing Features §SEO).
12. Add `aria-label`s and modal focus-trap/Escape handling to `login-modal.tsx` (Upgrades §Accessibility).
13. Remove `typescript.ignoreBuildErrors` and re-verify the build stays green (Bug 1.13) — should be safe today since `tsc --noEmit` is currently clean, but re-check after each subsequent change.
14. Split `app/page.tsx` into server + client sub-components to restore SSR benefits (Bug 1.12).
15. Add a basic CI workflow (lint + typecheck + build) so future regressions are caught automatically.

### Larger changes (require product/scope decisions, not just code fixes)
16. Decide the real story for authentication: build a real backend-auth flow, or clearly relabel the login/chat experience as a "demo" so users aren't misled by fake credentials/responses (Bugs 1.6/1.7, Missing Features).
17. Decide the real story for the chat/memory feature and the `@smriti/sdk` / `api.smriti.ai` references in `developers-section.tsx` — either build them or clearly mark them as illustrative/future (Missing Features).
18. Build real blog and docs content (or intentionally scope them out and remove the misleading placeholder links/cards) (Missing Features).
19. Build legal pages (Privacy/Terms/Status) referenced in the footer, or remove the links until ready (Bug 1.5, Missing Features).
20. Plan and test the major dependency version upgrades (`typescript` 5→7, `zod` 3→4, `recharts` 2→3, `sonner` 1→2, `react-day-picker` 9→10, `react-resizable-panels` 2→4, `lucide-react` 0.x→1.x, `@hookform/resolvers` 3→5, `@vercel/analytics` 1→2) — each of these can carry breaking API changes and should be upgraded and regression-tested one at a time, not all at once.
21. Add an automated test suite (component tests + a small number of end-to-end flows) to give ongoing confidence as the above changes land.
22. Full accessibility pass beyond the quick items above (auto-scroll interactions, focus management, `prefers-reduced-motion` everywhere, color-contrast review of the blur effect in `research-section.tsx`).

---

## Evidence Summary (commands run during this audit)

- `pnpm lint` → **fails**: `sh: 1: eslint: not found` (no `eslint` dependency, no ESLint config file found anywhere in the repo).
- `pnpm build` → **succeeds** (Next.js 16.0.10, Turbopack, compiled in ~1.27s; static pages generated for `/`, `/_not-found`, `/chat`, `/docs`). Warnings observed: TypeScript validation skipped (`ignoreBuildErrors: true`), TypeScript version 5.0.2 below Next's recommended minimum of 5.1.0, and repeated stale `baseline-browser-mapping` data warnings.
- `npx tsc --noEmit` → clean, no output/errors (confirms no *current* type errors despite the build's validation being disabled).
- `pnpm outdated` → full table of outdated dependencies captured; summarized above in Section 3.
- `curl` against the already-running dev server (port 3000) for `/`, `/chat`, `/docs` (all 200) and a nonexistent path (404, handled correctly) → confirmed no `<link rel="icon">`, no Open Graph/Twitter meta tags in the rendered `<head>`, and confirmed the server-rendered `<html>` element lacks the `.dark` class (supporting the FOUC finding in Bug 1.2).
- `grep -rn 'id="'` across `app/` and `components/` → used to cross-reference navbar anchor links against actual `id` attributes (confirmed which links are live vs. dead).
- `grep -rn` for `ThemeProvider`, `ThemeToggle`, `MemoryVisualization`, and `styles/globals` → confirmed these are dead/orphaned/unused.
- `diff` between `app/globals.css` and `styles/globals.css` → confirmed the latter is a stale, smaller duplicate.
- `ls .github` → confirmed no CI workflow configuration exists.
- `git status --porcelain` (repeated at multiple points during the audit) → consistently showed only pre-existing, audit-unrelated changes: `M tsconfig.json` and `?? pnpm-workspace.yaml` (see final confirmation below).

---

*This document was produced by a read-only audit. No source files in the repository were modified, staged, or committed as part of producing this plan.*
