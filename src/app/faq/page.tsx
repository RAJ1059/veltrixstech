import { PageShell } from "@/components/pages/PageShell";
import { FaqPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("FAQ", "Answers to common questions about working with VeltrixsTech: getting started, delivery, pricing, SEO and support.", "/faq");

export default function Page() {
  return (
    <PageShell>
      <FaqPage />
    </PageShell>
  );
}
