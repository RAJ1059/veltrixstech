import { PageShell } from "@/components/pages/PageShell";
import { AboutPage } from "@/components/pages/AboutPage";
import { PageJsonLd } from "@/components/pages/PageJsonLd";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/about");

export default function Page() {
  return (
    <PageShell>
      <PageJsonLd path="/about" extra={[{ "@type": "AboutPage", "@id": "https://www.veltrixstech.com/about#aboutpage", url: "https://www.veltrixstech.com/about" }]} />
      <AboutPage />
    </PageShell>
  );
}
