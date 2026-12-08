import { servicePageMetadata, ServiceRoute } from "@/lib/route-helpers";

const SLUG = "app-development";

export const metadata = servicePageMetadata(SLUG);

export default function Page() {
  return <ServiceRoute slug={SLUG} />;
}
