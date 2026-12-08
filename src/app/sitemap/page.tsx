import { PageShell } from "@/components/pages/PageShell";
import { SitemapPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("Sitemap", "Every page on the VeltrixsTech website in one place.", "/sitemap");

export default function Page() {
  return (
    <PageShell>
      <SitemapPage />
    </PageShell>
  );
}
