import { PageShell } from "@/components/pages/PageShell";
import { CareersPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("Careers", "Join VeltrixsTech. Explore open roles in development, design, SEO, performance marketing and video.", "/careers");

export default function Page() {
  return (
    <PageShell>
      <CareersPage />
    </PageShell>
  );
}
