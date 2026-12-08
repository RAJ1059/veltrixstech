import { PageShell } from "@/components/pages/PageShell";
import { TermsPage } from "@/components/pages/InnerPages";
import { simpleMetadata } from "@/lib/simple-metadata";

export const metadata = simpleMetadata("Terms & Conditions", "The terms that apply when you use the VeltrixsTech website and services.", "/terms");

export default function Page() {
  return (
    <PageShell>
      <TermsPage />
    </PageShell>
  );
}
