import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { ServiceDetailPage } from "@/components/pages/ServiceDetailPage";
import { IndustryPage } from "@/components/pages/InnerPages";
import { getServicePage } from "@/data/service-pages";
import { getIndustry } from "@/data/info-pages";
import { simpleMetadata } from "@/lib/simple-metadata";

// Static per-slug routes (no generateStaticParams) so dev works on Windows,
// where the Next.js static-paths worker fails to start.

export function servicePageMetadata(slug: string): Metadata {
  const p = getServicePage(slug);
  if (!p) throw new Error(`Unknown service ${slug}`);
  return simpleMetadata(`${p.name} Services`, p.sub, `/services/${slug}`);
}

export function ServiceRoute({ slug }: { slug: string }) {
  const page = getServicePage(slug);
  if (!page) throw new Error(`Unknown service ${slug}`);
  return (
    <PageShell>
      <ServiceDetailPage page={page} />
    </PageShell>
  );
}

export function industryPageMetadata(slug: string): Metadata {
  const i = getIndustry(slug);
  if (!i) throw new Error(`Unknown industry ${slug}`);
  return simpleMetadata(`${i.name} Digital Services`, i.blurb, `/industries/${slug}`);
}

export function IndustryRoute({ slug }: { slug: string }) {
  const industry = getIndustry(slug);
  if (!industry) throw new Error(`Unknown industry ${slug}`);
  return (
    <PageShell>
      <IndustryPage industry={industry} />
    </PageShell>
  );
}
