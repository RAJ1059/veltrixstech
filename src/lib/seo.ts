import { LAB_PROJECTS } from "@/data/work";
/** Single source of truth for SEO facts (keep in sync with the visible site). */
export const SITE_URL = "https://www.veltrixstech.com";
export const SITE_NAME = "VeltrixsTech";
export const TAGLINE = "Engineering Innovation. Empowering Tomorrow.";
export const SITE_TITLE = "VeltrixsTech | Digital Marketing, SEO & Web Agency";
export const SITE_DESCRIPTION =
  "Digital marketing agency for SEO, performance marketing, social media, web design and AI automation. VeltrixsTech turns attention into measurable growth.";
export const CONTACT_EMAIL = "veltrixstech6@gmail.com";
export const CONTACT_PHONE = "+91 87706 33242";

export const LINKEDIN_URL = "https://www.linkedin.com/company/veltrixstech/";
export const INSTAGRAM_URL = "https://www.instagram.com/veltrixs_tech/";
export const SOCIAL_PROFILES = [LINKEDIN_URL, INSTAGRAM_URL];

/** Every public page: used by metadata, the sitemap, llms.txt and breadcrumbs. */
export interface SeoPage {
  path: string;
  /** Short title (the layout template appends the site name). */
  title: string;
  description: string;
  priority: number;
  changeFrequency: "weekly" | "monthly";
}

export const SEO_PAGES: SeoPage[] = [
  {
    path: "/",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    path: "/about",
    title: "About Us",
    description:
      "Meet VeltrixsTech: a digital marketing and technology studio uniting brand strategy, web engineering, performance media and AI workflows to drive measurable growth.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/services",
    title: "Digital Marketing, SEO, Web & AI Services",
    description:
      "Explore 24 VeltrixsTech offers across brand strategy, SEO, social media, paid media, web design, AI automation and analytics, and start where your funnel leaks most.",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  {
    path: "/work",
    title: "Work & Product Lab — Interactive AI and Technology Demos",
    description:
      "Explore ten interactive AI, SaaS, commerce, and automation demos, detailed project concepts, and live VeltrixsTech client websites.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/insights",
    title: "Insights: Marketing, SEO & Web Growth Articles",
    description:
      "Practical articles from VeltrixsTech on connecting brand and performance media, high-velocity websites, search intent and AI-driven growth.",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  {
    path: "/contact",
    title: "Contact Us: Start a Project",
    description:
      "Talk to VeltrixsTech about SEO, performance marketing, web design or AI automation. Book a discovery call and get a growth plan for your brand.",
    priority: 0.8,
    changeFrequency: "monthly",
  },
];

SEO_PAGES.push(
  ...LAB_PROJECTS.map((p): SeoPage => ({
    path: `/work/${p.slug}`,
    title: `${p.name} — Interactive Demo`,
    description: `${p.description} Demonstration project with fictional sample data.`,
    priority: 0.7,
    changeFrequency: "monthly",
  })),
);

export const absoluteUrl = (path: string) =>
  path === "/" ? SITE_URL : `${SITE_URL}${path}`;
