import type { Metadata } from "next";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";

export function simpleMetadata(title: string, description: string, path: string): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: SITE_NAME, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}
