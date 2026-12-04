import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { WorkPage } from "@/components/pages/WorkPage";

export const metadata: Metadata = {
  title: "Selected work | VeltrixTech",
};

export default function Page() {
  return (
    <PageShell>
      <WorkPage />
    </PageShell>
  );
}
