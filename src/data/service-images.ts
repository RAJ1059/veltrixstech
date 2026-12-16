const photos: Record<string, string> = {
  "web-development": "web",
  "app-development": "app",
  "ui-ux-design": "design",
  "digital-marketing": "search",
  "seo-services": "marketing",
  "saas-development": "saas",
  ecommerce: "shop",
  "video-creation": "video",
};

export const imageFor = (slug: string) =>
  `/images/services/${photos[slug]}.jpg`;
