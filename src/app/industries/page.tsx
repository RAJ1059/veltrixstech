import { PageShell } from "@/components/pages/PageShell";
import { IndustriesIndexPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("Industries We Serve", "VeltrixsTech serves healthcare, fintech, e-commerce, SaaS, education, real estate, hospitality and professional services.", "/industries");

export default function Page() {
  return (
    <PageShell>
      <IndustriesIndexPage />
    </PageShell>
  );
}
