import type { Metadata } from "next";
import { SEO_PAGES, SITE_NAME, absoluteUrl } from "@/lib/seo";

/** Per-page metadata: title, description, canonical URL, Open Graph and Twitter cards. */
export function pageMetadata(path: string): Metadata {
  const page = SEO_PAGES.find((p) => p.path === path);
  if (!page) throw new Error(`No SEO entry for ${path}`);
  const url = absoluteUrl(path);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: SITE_NAME, title: page.title, description: page.description },
    twitter: { card: "summary_large_image", title: page.title, description: page.description },
  };
}
