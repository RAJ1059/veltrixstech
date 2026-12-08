import { industryPageMetadata, IndustryRoute } from "@/lib/route-helpers";

const SLUG = "hospitality-travel";

export const metadata = industryPageMetadata(SLUG);

export default function Page() {
  return <IndustryRoute slug={SLUG} />;
}
