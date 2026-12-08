import { servicePageMetadata, ServiceRoute } from "@/lib/route-helpers";

const SLUG = "video-creation";

export const metadata = servicePageMetadata(SLUG);

export default function Page() {
  return <ServiceRoute slug={SLUG} />;
}
