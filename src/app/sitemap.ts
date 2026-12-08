import type { MetadataRoute } from "next";
import { INDUSTRIES } from "@/data/info-pages";
import { SERVICE_PAGES } from "@/data/service-pages";
import { SEO_PAGES, absoluteUrl } from "@/lib/seo";

// Every public page comes from SEO_PAGES (src/lib/seo.ts). Add new pages there.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = SEO_PAGES.map((p) => ({
    url: absoluteUrl(p.path),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
  const services: MetadataRoute.Sitemap = SERVICE_PAGES.map((s) => ({
    url: absoluteUrl(`/services/${s.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const industries: MetadataRoute.Sitemap = INDUSTRIES.map((i) => ({
    url: absoluteUrl(`/industries/${i.slug}`),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const info: MetadataRoute.Sitemap = ["/industries", "/pricing", "/faq", "/careers", "/privacy-policy", "/terms", "/sitemap"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "monthly",
    priority: 0.5,
  }));
  return [...pages, ...services, ...industries, ...info];
}
