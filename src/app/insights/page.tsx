import { PageShell } from "@/components/pages/PageShell";
import { InsightsPage } from "@/components/pages/InsightsPage";
import { PageJsonLd } from "@/components/pages/PageJsonLd";
import { INSIGHTS } from "@/data/site-data";
import { SITE_URL, absoluteUrl } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/insights");

export default function Page() {
  const blog = {
    "@type": "Blog",
    name: "The VeltrixsTech Journal",
    url: absoluteUrl("/insights"),
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: INSIGHTS.map((a) => ({
      "@type": "BlogPosting",
      headline: a.title,
      description: a.excerpt,
      articleSection: a.category,
      image: absoluteUrl(a.image),
      articleBody: a.fullBody.join(" "),
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
      mainEntityOfPage: absoluteUrl("/insights"),
    })),
  };
  return (
    <PageShell>
      <PageJsonLd path="/insights" extra={[blog]} />
      <InsightsPage />
    </PageShell>
  );
}
