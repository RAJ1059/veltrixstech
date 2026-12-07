import { PageShell } from "@/components/pages/PageShell";
import { ContactPage } from "@/components/pages/ContactPage";
import { CONTACT_FAQ } from "@/data/faq";
import { PageJsonLd, faqSchema } from "@/components/pages/PageJsonLd";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata("/contact");

export default function Page() {
  return (
    <PageShell>
      <PageJsonLd
        path="/contact"
        extra={[{ "@type": "ContactPage", "@id": "https://www.veltrixstech.com/contact#contactpage", url: "https://www.veltrixstech.com/contact" }, faqSchema(CONTACT_FAQ)]}
      />
      <ContactPage />
    </PageShell>
  );
}
