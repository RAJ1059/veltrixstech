import type { MetadataRoute } from "next";
import { SEO_PAGES, absoluteUrl } from "@/lib/seo";

// Every public page comes from SEO_PAGES (src/lib/seo.ts). Add new pages there.
export default function sitemap(): MetadataRoute.Sitemap {
  return SEO_PAGES.map((p) => ({
    url: absoluteUrl(p.path),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
