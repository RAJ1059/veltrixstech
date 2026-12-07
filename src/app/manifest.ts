import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, TAGLINE } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME}: ${TAGLINE}`,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#07090E",
    theme_color: "#07090E",
    categories: ["business", "marketing"],
    icons: [
      { src: "/images/veltrixs-icon.png", sizes: "282x212", type: "image/png" },
      { src: "/images/veltrixs-icon-light.png", sizes: "282x212", type: "image/png", purpose: "any" },
    ],
  };
}
