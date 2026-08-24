/**
 * Shared content model for the static docs and blog pages.
 *
 * Content is authored as plain data (no MDX/CMS dependency) and rendered by
 * `components/prose.tsx`, which keeps every page a server component.
 */

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "code"; language: string; code: string }
  | { type: "note"; text: string }

export interface ContentDocument {
  slug: string
  title: string
  description: string
  blocks: ContentBlock[]
}

/** Rough reading time, used on blog cards. */
export function readingTime(blocks: ContentBlock[]): string {
  const words = blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph":
        case "heading":
        case "quote":
        case "note":
          return block.text
        case "list":
        case "steps":
          return block.items.join(" ")
        case "code":
          return block.code
      }
    })
    .join(" ")
    .trim()
    .split(/\s+/).length

  return `${Math.max(1, Math.round(words / 200))} min read`
}
