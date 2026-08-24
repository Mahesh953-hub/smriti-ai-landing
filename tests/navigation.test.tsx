import { readFileSync } from "node:fs"
import path from "node:path"
import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"
import { DemoModalProvider } from "@/components/demo-modal-context"
import Footer from "@/components/footer"
import Hero from "@/components/hero"
import Navbar from "@/components/navbar"
import BlogPreview from "@/components/sections/blog-preview"
import { blogPosts } from "@/lib/blog"

function renderWithDemoModal(ui: React.ReactNode) {
  return render(<DemoModalProvider>{ui}</DemoModalProvider>)
}

describe("footer links", () => {
  it("has no placeholder '#' links", () => {
    const { container } = renderWithDemoModal(<Footer />)
    const deadLinks = Array.from(container.querySelectorAll("a")).filter((a) => a.getAttribute("href") === "#")
    expect(deadLinks).toHaveLength(0)
  })

  it("links to the pages that now exist", () => {
    const { container } = renderWithDemoModal(<Footer />)
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"))
    for (const href of ["/privacy", "/terms", "/status", "/blog", "/docs"]) {
      expect(hrefs).toContain(href)
    }
  })
})

describe("blog preview section", () => {
  it("has the id the navbar anchors to", () => {
    const { container } = render(<BlogPreview />)
    expect(container.querySelector("section#blog")).not.toBeNull()
  })

  it("links each card to a real post", () => {
    const { container } = render(<BlogPreview />)
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"))
    for (const post of blogPosts) {
      expect(hrefs).toContain(`/blog/${post.slug}`)
    }
    expect(hrefs).not.toContain("#")
  })
})

describe("hero", () => {
  it("wires the documentation CTA to /docs", () => {
    renderWithDemoModal(<Hero />)
    expect(screen.getByRole("link", { name: /view documentation/i })).toHaveAttribute("href", "/docs")
  })

  it("opens the demo dialog instead of a fake login form", async () => {
    const user = userEvent.setup()
    renderWithDemoModal(<Hero />)

    await user.click(screen.getByRole("button", { name: /try the demo/i }))

    const dialog = screen.getByRole("dialog")
    expect(dialog).toHaveAttribute("aria-modal", "true")
    expect(within(dialog).getByRole("link", { name: /open demo preview/i })).toHaveAttribute("href", "/chat")
    expect(within(dialog).queryAllByRole("textbox")).toHaveLength(0)
  })
})

describe("navbar", () => {
  it("points the Blog item at the section that exists", () => {
    const { container } = renderWithDemoModal(<Navbar />)
    const hrefs = Array.from(container.querySelectorAll("a")).map((a) => a.getAttribute("href"))
    expect(hrefs).toContain("/#blog")
    expect(hrefs).toContain("/docs")
  })
})

describe("mobile handling regression guard", () => {
  it("never navigates mobile visitors away from the site", () => {
    const files = [
      "app/page.tsx",
      "components/navbar.tsx",
      "components/hero.tsx",
      "components/chat-demo.tsx",
      "components/demo-modal.tsx",
    ]

    for (const file of files) {
      const source = readFileSync(path.join(process.cwd(), file), "utf8")
      expect(source, `${file} must not redirect anywhere`).not.toContain("about:blank")
      expect(source, `${file} must not user-agent sniff`).not.toContain("navigator.userAgent")
    }
  })
})
