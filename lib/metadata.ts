import type { Metadata } from "next"
import { site } from "@/lib/site"

interface PageMetadataInput {
  title: string
  description: string
  /** Route path beginning with "/" — used for both the canonical and og:url. */
  path: string
  /** Articles also carry a published date and author in Open Graph. */
  article?: {
    publishedTime: string
    authors: string[]
  }
}

/**
 * Builds per-route metadata so the canonical URL, `og:url`, page title and
 * description can never drift apart. `metadataBase` in the root layout resolves
 * the relative URLs below to absolute ones.
 */
export function buildPageMetadata({ title, description, path, article }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      siteName: site.name,
      title,
      description,
      url: path,
      locale: site.locale,
      ...(article ? { publishedTime: article.publishedTime, authors: article.authors } : {}),
    },
    // A per-route `twitter` object replaces the root one wholesale, so the card
    // type has to be repeated here or child routes silently fall back to
    // "summary" and lose the large OG image.
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  }
}
