import { describe, expect, it } from "vitest"
import robots from "@/app/robots"
import sitemap from "@/app/sitemap"
import { blogPosts } from "@/lib/blog"
import { docPages } from "@/lib/docs"
import { siteUrl } from "@/lib/site"

describe("sitemap", () => {
  const entries = sitemap()
  const urls = entries.map((entry) => entry.url)

  it("covers every static route", () => {
    for (const path of ["/", "/docs", "/blog", "/chat", "/status", "/privacy", "/terms"]) {
      expect(urls).toContain(`${siteUrl}${path}`)
    }
  })

  it("covers every content route", () => {
    for (const page of docPages) expect(urls).toContain(`${siteUrl}/docs/${page.slug}`)
    for (const post of blogPosts) expect(urls).toContain(`${siteUrl}/blog/${post.slug}`)
  })

  it("uses absolute URLs and no duplicates", () => {
    expect(new Set(urls).size).toBe(urls.length)
    for (const url of urls) expect(url.startsWith("http")).toBe(true)
  })
})

describe("robots", () => {
  const result = robots()

  it("allows crawling and points at the sitemap", () => {
    expect(result.sitemap).toBe(`${siteUrl}/sitemap.xml`)
    expect(JSON.stringify(result.rules)).toContain('"allow":"/"')
  })
})
