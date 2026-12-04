import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { InsightsPage } from "@/components/pages/InsightsPage";

export const metadata: Metadata = {
  title: "The Journal | VeltrixTech",
};

export default function Page() {
  return (
    <PageShell>
      <InsightsPage />
    </PageShell>
  );
}
