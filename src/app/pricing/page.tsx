import { PageShell } from "@/components/pages/PageShell";
import { PricingPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("Plans & Pricing", "Flexible VeltrixsTech plans for websites, apps and digital marketing, scoped to your goals and priced after a free discovery call.", "/pricing");

export default function Page() {
  return (
    <PageShell>
      <PricingPage />
    </PageShell>
  );
}
