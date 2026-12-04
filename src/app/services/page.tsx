import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { ServicesPage } from "@/components/pages/ServicesPage";

export const metadata: Metadata = {
  title: "Our services | VeltrixTech",
};

export default function Page() {
  return (
    <PageShell>
      <ServicesPage />
    </PageShell>
  );
}
