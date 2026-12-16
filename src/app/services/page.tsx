import { PageShell } from "@/components/pages/PageShell";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { SERVICES_FAQ } from "@/data/faq";
import { PageJsonLd, faqSchema } from "@/components/pages/PageJsonLd";
import { SERVICE_PAGES } from "@/data/service-pages";
import { SITE_URL } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/services");

export default function Page() {
  const services = SERVICE_PAGES.map((s) => ({
    "@type": "Service",
    name: s.name,
    description: s.sub,
    url: `${SITE_URL}/services/${s.slug}`,
    serviceType: s.name,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
  }));
  return (
    <PageShell>
      <PageJsonLd path="/services" extra={[...services, faqSchema(SERVICES_FAQ)]} />
      <div className="overflow-x-clip"><ServicesPage /></div>
    </PageShell>
  );
}
