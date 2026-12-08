import { servicePageMetadata, ServiceRoute } from "@/lib/route-helpers";

const SLUG = "ecommerce";

export const metadata = servicePageMetadata(SLUG);

export default function Page() {
  return <ServiceRoute slug={SLUG} />;
}
