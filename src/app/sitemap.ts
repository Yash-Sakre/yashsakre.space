import type { MetadataRoute } from "next";

import { projects, siteUrl } from "@/lib/data";
import { notes } from "@/lib/notes";

/** /sitemap.xml: the homepage, every project page, and published notes. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${siteUrl}/work/${p.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];

  // `notes` already excludes drafts in production builds.
  if (notes.length > 0) {
    pages.push(
      { url: `${siteUrl}/notes`, changeFrequency: "monthly", priority: 0.6 },
      ...notes.map((n) => ({
        url: `${siteUrl}/notes/${n.slug}`,
        lastModified: n.date,
        changeFrequency: "yearly" as const,
        priority: 0.7,
      })),
    );
  }

  return pages;
}
