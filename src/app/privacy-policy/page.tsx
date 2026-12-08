import { PageShell } from "@/components/pages/PageShell";
import { PrivacyPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("Privacy Policy", "How VeltrixsTech collects, uses and protects your personal information.", "/privacy-policy");

export default function Page() {
  return (
    <PageShell>
      <PrivacyPage />
    </PageShell>
  );
}
