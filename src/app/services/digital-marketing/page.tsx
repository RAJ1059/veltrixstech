import { servicePageMetadata, ServiceRoute } from "@/lib/route-helpers";

const SLUG = "digital-marketing";

export const metadata = servicePageMetadata(SLUG);

export default function Page() {
  return <ServiceRoute slug={SLUG} />;
}
