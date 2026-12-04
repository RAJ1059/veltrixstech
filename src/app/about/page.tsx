import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  title: "About us | VeltrixTech",
};

export default function Page() {
  return (
    <PageShell>
      <AboutPage />
    </PageShell>
  );
}
