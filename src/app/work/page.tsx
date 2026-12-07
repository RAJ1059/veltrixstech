import { PageShell } from "@/components/pages/PageShell";
import { WorkPage } from "@/components/pages/WorkPage";
import { PageJsonLd } from "@/components/pages/PageJsonLd";
import { PORTFOLIO_PROJECTS } from "@/data/site-data";
import { absoluteUrl } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/work");

export default function Page() {
  const list = {
    "@type": "ItemList",
    name: "VeltrixsTech selected work",
    itemListElement: PORTFOLIO_PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        image: absoluteUrl(p.image),
        creator: { "@id": "https://www.veltrixstech.com/#organization" },
      },
    })),
  };
  return (
    <PageShell>
      <PageJsonLd path="/work" extra={[list]} />
      <WorkPage />
    </PageShell>
  );
}
