import { PageShell } from "@/components/pages/PageShell";
import { ServicesPage } from "@/components/pages/ServicesPage";
import { SERVICES_FAQ } from "@/data/faq";
import { PageJsonLd, faqSchema } from "@/components/pages/PageJsonLd";
import { SERVICES } from "@/data/site-data";
import { SITE_URL } from "@/lib/seo";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/services");

export default function Page() {
  const services = SERVICES.map((s) => ({
    "@type": "Service",
    name: s.title,
    description: s.description,
    serviceType: s.title,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: "Worldwide",
  }));
  return (
    <PageShell>
      <PageJsonLd path="/services" extra={[...services, faqSchema(SERVICES_FAQ)]} />
      <ServicesPage />
    </PageShell>
  );
}
