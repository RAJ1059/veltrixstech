import { PageShell } from "@/components/pages/PageShell";
import { WorkPage } from "@/components/pages/WorkPage";
import { PageJsonLd } from "@/components/pages/PageJsonLd";
import { LAB_PROJECTS } from "@/data/work";
import { absoluteUrl } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";
export const metadata = pageMetadata("/work");
export default function Page() {
  const list = {
    "@type": "ItemList",
    name: "VeltrixsTech interactive demonstration projects",
    itemListElement: LAB_PROJECTS.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: `${p.name} — Demo project`,
        description: p.description,
        url: absoluteUrl(`/work/${p.slug}`),
        creator: { "@id": absoluteUrl("/#organization") },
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
