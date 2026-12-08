import { industryPageMetadata, IndustryRoute } from "@/lib/route-helpers";

const SLUG = "real-estate";

export const metadata = industryPageMetadata(SLUG);

export default function Page() {
  return <IndustryRoute slug={SLUG} />;
}
