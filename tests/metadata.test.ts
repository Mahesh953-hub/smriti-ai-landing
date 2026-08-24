import type { Metadata } from "next"
import { afterEach, describe, expect, it, vi } from "vitest"
import { buildPageMetadata } from "@/lib/metadata"
import { resolveSiteUrl, site } from "@/lib/site"

/** `Metadata["twitter"]` is a union whose base member has no `card`. */
function twitterOf(metadata: Metadata) {
  return metadata.twitter as { card?: string; title?: string; description?: string } | undefined
}

describe("resolveSiteUrl", () => {
  it("prefers NEXT_PUBLIC_SITE_URL", () => {
    expect(
      resolveSiteUrl({
        NEXT_PUBLIC_SITE_URL: "https://smriti.example",
        VERCEL_PROJECT_PRODUCTION_URL: "prod.vercel.app",
        VERCEL_URL: "deployment.vercel.app",
      }),
    ).toBe("https://smriti.example")
  })

  it("falls back to the production URL, then the deployment URL", () => {
    expect(
      resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "prod.vercel.app", VERCEL_URL: "deployment.vercel.app" }),
    ).toBe("https://prod.vercel.app")
    expect(resolveSiteUrl({ VERCEL_URL: "deployment.vercel.app" })).toBe("https://deployment.vercel.app")
  })

  it("falls back to the project domain when nothing is set", () => {
    expect(resolveSiteUrl({})).toBe("https://smriti.ai")
  })

  it("normalises the protocol and trailing slashes", () => {
    expect(resolveSiteUrl({ VERCEL_URL: "example.vercel.app" })).toBe("https://example.vercel.app")
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "http://localhost:3000/" })).toBe("http://localhost:3000")
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://smriti.ai//" })).toBe("https://smriti.ai")
  })

  it("ignores empty strings", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "", VERCEL_URL: "deployment.vercel.app" })).toBe(
      "https://deployment.vercel.app",
    )
  })
})

describe("buildPageMetadata", () => {
  it("keeps canonical, og:url, title and description aligned", () => {
    const metadata = buildPageMetadata({
      title: "Status",
      description: "What is running.",
      path: "/status",
    })

    expect(metadata.title).toBe("Status")
    expect(metadata.alternates?.canonical).toBe("/status")
    expect(metadata.openGraph?.url).toBe("/status")
    expect(metadata.openGraph?.title).toBe("Status")
    expect(metadata.openGraph?.description).toBe("What is running.")
    expect(twitterOf(metadata)?.title).toBe("Status")
    // Child routes must keep the large-image card (a page-level twitter object
    // replaces the root one entirely).
    expect(twitterOf(metadata)?.card).toBe("summary_large_image")
    expect(metadata.openGraph).toMatchObject({ type: "website", siteName: site.name })
  })

  it("marks articles as such with their published date", () => {
    const metadata = buildPageMetadata({
      title: "Post",
      description: "A post.",
      path: "/blog/post",
      article: { publishedTime: "2024-12-15", authors: ["Smriti team"] },
    })

    expect(metadata.openGraph).toMatchObject({
      type: "article",
      publishedTime: "2024-12-15",
      authors: ["Smriti team"],
    })
  })
})

describe("route metadata", () => {
  afterEach(() => vi.resetModules())

  it("is generated for every content route with a matching canonical", async () => {
    const [{ metadata: docs }, { metadata: blog }, { metadata: chat }, { metadata: status }] = await Promise.all([
      import("@/app/docs/page"),
      import("@/app/blog/page"),
      import("@/app/chat/page"),
      import("@/app/status/page"),
    ])

    for (const [metadata, path] of [
      [docs, "/docs"],
      [blog, "/blog"],
      [chat, "/chat"],
      [status, "/status"],
    ] as const) {
      expect(metadata.alternates?.canonical).toBe(path)
      expect(metadata.openGraph?.url).toBe(path)
      expect(metadata.title).toBe(metadata.openGraph?.title)
      expect(metadata.description).toBe(metadata.openGraph?.description)
      expect(twitterOf(metadata)?.card).toBe("summary_large_image")
    }
  })

  it("derives doc and blog detail metadata from the content", async () => {
    const [{ generateMetadata: docMetadata }, { generateMetadata: postMetadata }] = await Promise.all([
      import("@/app/docs/[slug]/page"),
      import("@/app/blog/[slug]/page"),
    ])

    const doc = await docMetadata({ params: Promise.resolve({ slug: "memory-model" }) })
    expect(doc.alternates?.canonical).toBe("/docs/memory-model")
    expect(doc.title).toBe("Memory model")

    const post = await postMetadata({ params: Promise.resolve({ slug: "why-memory-matters-in-modern-ai" }) })
    expect(post.alternates?.canonical).toBe("/blog/why-memory-matters-in-modern-ai")
    expect(post.openGraph).toMatchObject({ type: "article" })
  })
})

describe("robots", () => {
  it("does not emit the non-standard Host directive", async () => {
    const { default: robots } = await import("@/app/robots")
    expect("host" in robots()).toBe(false)
  })
})

describe("manifest", () => {
  it("only advertises raster icons", async () => {
    const { default: manifest } = await import("@/app/manifest")
    const sources = (manifest().icons ?? []).map((icon) => icon.src)

    expect(sources).toContain("/icon-192.png")
    expect(sources).toContain("/icon-512.png")
    expect(sources.some((src) => src.endsWith(".svg"))).toBe(false)
  })
})
