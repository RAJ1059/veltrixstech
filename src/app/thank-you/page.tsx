import type { Metadata } from "next";
import { ThankYouExperience } from "@/components/ThankYouExperience";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Your inquiry has been received by the VeltrixsTech team.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <ThankYouExperience />;
}
