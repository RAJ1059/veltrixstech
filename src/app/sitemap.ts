import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Add new public pages here (service pages, articles…) as they are created.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL, changeFrequency: "weekly", priority: 1 }];
}
