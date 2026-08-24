import { describe, expect, it } from "vitest"
import { blogPosts, getBlogPost } from "@/lib/blog"
import { readingTime } from "@/lib/content"
import { docGroups, docPages, getDocPage } from "@/lib/docs"

describe("blog content", () => {
  it("has unique slugs", () => {
    const slugs = blogPosts.map((post) => post.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it("keeps the three preview cards resolvable", () => {
    expect(blogPosts).toHaveLength(3)
    for (const post of blogPosts) {
      expect(getBlogPost(post.slug)).toBe(post)
      expect(post.title.length).toBeGreaterThan(0)
      expect(post.description.length).toBeGreaterThan(0)
      expect(post.blocks.length).toBeGreaterThan(3)
      expect(Number.isNaN(new Date(post.date).getTime())).toBe(false)
    }
  })

  it("computes a reading time", () => {
    expect(readingTime(blogPosts[0].blocks)).toMatch(/^\d+ min read$/)
  })
})

describe("docs content", () => {
  it("has unique slugs", () => {
    const slugs = docPages.map((page) => page.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it("only groups slugs that exist", () => {
    for (const group of docGroups) {
      for (const slug of group.slugs) {
        expect(getDocPage(slug), `missing doc page: ${slug}`).toBeDefined()
      }
    }
  })

  it("lists every doc page in exactly one group", () => {
    const grouped = docGroups.flatMap((group) => group.slugs)
    expect([...grouped].sort()).toEqual(docPages.map((page) => page.slug).sort())
    expect(new Set(grouped).size).toBe(grouped.length)
  })

  it("labels the unbuilt API/SDK pages as planned", () => {
    expect(getDocPage("api-reference")?.status).toBe("planned")
    expect(getDocPage("sdks")?.status).toBe("planned")
  })
})
