import { servicePageMetadata, ServiceRoute } from "@/lib/route-helpers";

const SLUG = "seo-services";

export const metadata = servicePageMetadata(SLUG);

export default function Page() {
  return <ServiceRoute slug={SLUG} />;
}
