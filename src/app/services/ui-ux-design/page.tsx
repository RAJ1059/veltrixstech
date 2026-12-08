import { servicePageMetadata, ServiceRoute } from "@/lib/route-helpers";

const SLUG = "ui-ux-design";

export const metadata = servicePageMetadata(SLUG);

export default function Page() {
  return <ServiceRoute slug={SLUG} />;
}
