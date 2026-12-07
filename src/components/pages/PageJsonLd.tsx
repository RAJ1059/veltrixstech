import { SEO_PAGES, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/seo";

/** Safe JSON-LD script ("<" escaped so content can never close the tag). */
export function JsonLdScript({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}

/** WebPage + BreadcrumbList for an inner page, plus optional extra schema nodes (FAQ, ItemList…). */
export function PageJsonLd({ path, extra = [] }: { path: string; extra?: object[] }) {
  const page = SEO_PAGES.find((p) => p.path === path)!;
  const url = absoluteUrl(path);
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: page.title,
        description: page.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: SITE_URL },
          { "@type": "ListItem", position: 2, name: page.title, item: url },
        ],
      },
      ...extra,
    ],
  };
  return <JsonLdScript data={graph} />;
}

export const faqSchema = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((i) => ({
    "@type": "Question",
    name: i.q,
    acceptedAnswer: { "@type": "Answer", text: i.a },
  })),
});
