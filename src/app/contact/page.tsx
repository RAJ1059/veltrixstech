import type { Metadata } from "next";
import { PageShell } from "@/components/pages/PageShell";
import { ContactPage } from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact us | VeltrixTech",
};

export default function Page() {
  return (
    <PageShell>
      <ContactPage />
    </PageShell>
  );
}
