import { industryPageMetadata, IndustryRoute } from "@/lib/route-helpers";

const SLUG = "fintech";

export const metadata = industryPageMetadata(SLUG);

export default function Page() {
  return <IndustryRoute slug={SLUG} />;
}
