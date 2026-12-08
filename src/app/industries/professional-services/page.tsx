import { industryPageMetadata, IndustryRoute } from "@/lib/route-helpers";

const SLUG = "professional-services";

export const metadata = industryPageMetadata(SLUG);

export default function Page() {
  return <IndustryRoute slug={SLUG} />;
}
