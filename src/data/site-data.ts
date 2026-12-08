export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", id: "home" },
  { label: "About", href: "/about", id: "about" },
  { label: "Services", href: "/services", id: "services" },
  { label: "Our Work", href: "/work", id: "work" },
  { label: "Insights", href: "/insights", id: "insights" },
  { label: "Plans", href: "/pricing", id: "plans" },
  { label: "Contact", href: "/contact", id: "contact" },
];

export interface PartnerPlaceholder {
  id: string;
  slotLabel: string;
  shape: "monolith" | "orbit" | "prism" | "grid" | "delta" | "arc" | "hex" | "pulse";
}

export const PARTNER_PLACEHOLDERS: PartnerPlaceholder[] = [
  { id: "slot-01", slotLabel: "PARTNER SLOT 01", shape: "monolith" },
  { id: "slot-02", slotLabel: "PARTNER SLOT 02", shape: "orbit" },
  { id: "slot-03", slotLabel: "PARTNER SLOT 03", shape: "prism" },
  { id: "slot-04", slotLabel: "PARTNER SLOT 04", shape: "grid" },
  { id: "slot-05", slotLabel: "PARTNER SLOT 05", shape: "delta" },
  { id: "slot-06", slotLabel: "PARTNER SLOT 06", shape: "arc" },
  { id: "slot-07", slotLabel: "PARTNER SLOT 07", shape: "hex" },
  { id: "slot-08", slotLabel: "PARTNER SLOT 08", shape: "pulse" },
];

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  metricTag: string;
  accent: "cobalt" | "lime" | "cyan";
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "digital-marketing",
    number: "01",
    title: "Digital Marketing",
    description:
      "Strategic campaigns that increase visibility, engagement, and conversions.",
    deliverables: ["Full-Funnel Strategy", "Channel Orchestration", "Lifecycle Retention"],
    metricTag: "GROWTH ENGINE",
    accent: "cobalt",
    featured: true,
  },
  {
    id: "seo",
    number: "02",
    title: "Search Engine Optimization (SEO)",
    description:
      "Improve search visibility and attract high-intent organic traffic.",
    deliverables: ["Technical Audits", "Intent Architecture", "Authority Content"],
    metricTag: "ORGANIC CAPTURE",
    accent: "lime",
  },
  {
    id: "social-media",
    number: "03",
    title: "Social Media Marketing",
    description:
      "Build communities, strengthen brand presence, and drive engagement.",
    deliverables: ["Editorial Systems", "Creator Partnerships", "Community Loops"],
    metricTag: "BRAND CULTURE",
    accent: "cyan",
  },
  {
    id: "performance-marketing",
    number: "04",
    title: "Performance Marketing & Paid Ads",
    description:
      "Data-driven advertising campaigns focused on measurable ROI.",
    deliverables: ["Paid Search & Social", "Creative Testing", "Attribution Modeling"],
    metricTag: "PAID PRECISION",
    accent: "lime",
  },
  {
    id: "web-design-dev",
    number: "05",
    title: "Website Design & Development",
    description:
      "High-performing, responsive websites built to convert visitors into customers.",
    deliverables: ["UX Architecture", "Modern Web Engineering", "CRO Optimization"],
    metricTag: "CONVERSION CORE",
    accent: "cobalt",
    featured: true,
  },
  {
    id: "branding-creative",
    number: "06",
    title: "Branding & Creative Design",
    description:
      "Build memorable brand identities through impactful creative design.",
    deliverables: ["Visual Systems", "Design Language", "Campaign Art Direction"],
    metricTag: "IDENTITY CRAFT",
    accent: "cyan",
  },
  {
    id: "content-marketing",
    number: "07",
    title: "Content Marketing",
    description:
      "Create valuable content that attracts, educates, and converts audiences.",
    deliverables: ["Editorial Narratives", "Thought Leadership", "Conversion Assets"],
    metricTag: "STORYTELLING",
    accent: "cobalt",
  },
  {
    id: "ai-automation",
    number: "08",
    title: "AI & Marketing Automation",
    description:
      "Use intelligent workflows and automation to improve marketing efficiency.",
    deliverables: ["CRM Workflows", "Predictive Scoring", "AI Content Ops"],
    metricTag: "INTELLIGENT OPS",
    accent: "lime",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  summary: string;
  details: string;
  outputs: string[];
  cadence: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    summary: "Understand the business, audience, competitors, and opportunities.",
    details:
      "We audit your acquisition funnel, brand positioning, search footprint, and customer decision triggers to uncover asymmetric growth levers.",
    outputs: ["Market & Audience Mapping", "Technical & Funnel Audit", "Opportunity Matrix"],
    cadence: "Sprint Phase 01",
  },
  {
    step: "02",
    title: "Strategize",
    summary: "Build a customized digital growth strategy.",
    details:
      "We synthesize research into a unified roadmap aligning creative storytelling, paid acquisition, organic capture, and conversion engineering.",
    outputs: ["Channel & Budget Blueprint", "Creative Messaging System", "KPI Telemetry Plan"],
    cadence: "Sprint Phase 02",
  },
  {
    step: "03",
    title: "Execute",
    summary: "Launch creative campaigns, optimize websites, and drive engagement.",
    details:
      "Designers, engineers, and performance strategists ship synchronized campaigns, high-converting landing experiences, and automated flows.",
    outputs: ["Campaign & Creative Launch", "Web & CRO Deployment", "Automation Workflows"],
    cadence: "Sprint Phase 03",
  },
  {
    step: "04",
    title: "Optimize & Scale",
    summary: "Analyze performance, improve results, and scale successful campaigns.",
    details:
      "Continuous experimentation, cohort analysis, and creative iteration compound winning channels while eliminating wasted spend.",
    outputs: ["A/B Conversion Testing", "Attribution Refinement", "Scale Playbooks"],
    cadence: "Sprint Phase 04",
  },
];

export interface DifferentiatorItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
}

export const WHY_CHOOSE_ITEMS: DifferentiatorItem[] = [
  {
    id: "strategy",
    code: "01",
    title: "Strategy-first approach",
    subtitle: "Every creative asset and media dollar answers to a clear commercial thesis.",
  },
  {
    id: "creative",
    code: "02",
    title: "Creative excellence",
    subtitle: "Distinctive brand systems engineered to stand out in crowded digital feeds.",
  },
  {
    id: "data",
    code: "03",
    title: "Data-driven decisions",
    subtitle: "Clear signal over vanity noise—guided by attribution and user behavior.",
  },
  {
    id: "performance",
    code: "04",
    title: "Performance-focused execution",
    subtitle: "Speed, technical craft, and conversion discipline built into every sprint.",
  },
  {
    id: "transparent",
    code: "05",
    title: "Transparent communication",
    subtitle: "Live visibility into roadmaps, test outcomes, and resource allocation.",
  },
  {
    id: "optimization",
    code: "06",
    title: "Continuous optimization",
    subtitle: "Structured weekly experimentation that turns early wins into compounding scale.",
  },
];

export interface PortfolioProject {
  id: string;
  industry: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  span: "wide" | "narrow" | "full";
  /** Live site, when the project is public. */
  url?: string;
  scope: string[];
  deliverableSummary: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "sushita-ventures",
    industry: "Real Estate",
    title: "Sushita Ventures — Real Estate Consultancy Website",
    description:
      "A premium, cinematic website for a Zirakpur-based real estate consultancy covering hospitality, leasing, residential, commercial, industrial and land parcels.",
    image: "/images/work-sushita.jpg",
    imageAlt: "Sushita Ventures website hero showing a luxury resort entrance at sunset",
    span: "wide",
    url: "https://sushitaventures.com/",
    scope: ["Web Design", "Web Engineering", "SEO"],
    deliverableSummary:
      "A brand-led website for Sushita Ventures with a story-driven homepage, service pages for each property category, a Dholera Smart City showcase and enquiry flows built for lead generation.",
  },
  {
    id: "employeeos",
    industry: "HR Technology & SaaS",
    title: "EmployeeOS — HR & Workforce Platform",
    description:
      "A web platform that gives HR teams one place to manage their workforce, track attendance and leave, and understand people through HR analytics.",
    image: "/images/work-employeeos.jpg",
    imageAlt: "EmployeeOS sign-in screen with the headline: the operating system for modern HR teams",
    span: "narrow",
    url: "https://employeeos-1.onrender.com/login",
    scope: ["Product Design", "Web App Engineering", "SaaS"],
    deliverableSummary:
      "EmployeeOS is an installable web app with secure work-email and Google sign-in, attendance and leave tracking, and analytics that help HR leaders understand their teams.",
  },
  {
    id: "business-direction",
    industry: "Digital Marketing",
    title: "Business Direction — Digital Marketing Agency Website",
    description:
      "A conversion-focused agency website for Business Direction, presenting SEO, Google Ads, social media and web development with an animated service orbit and clear strategy-call funnels.",
    image: "/images/work-bd.jpg",
    imageAlt: "Business Direction website hero: Turn bold ambition into measurable digital growth, with an orbit of service icons",
    span: "wide",
    url: "https://bd-flax-eight.vercel.app/",
    scope: ["Web Design", "Frontend Engineering", "Lead Generation"],
    deliverableSummary:
      "A full marketing website with home, services, portfolio, blog, FAQ and contact pages, partner and platform trust bars, a process timeline and multiple discovery-call calls to action.",
  },
  {
    id: "project-02",
    industry: "Direct-to-Consumer Commerce",
    title: "Project Placeholder 02 — Modern Commerce Flagship",
    description:
      "Editorial visual identity paired with full-funnel paid acquisition and lifecycle automation built for high-velocity product drops.",
    image: "/images/work-commerce.jpg",
    imageAlt: "Minimalist matte black and frosted glass packaging monoliths illuminated by cobalt and lime accent light",
    span: "narrow",
    scope: ["Creative Direction", "Paid Social", "Lifecycle Automation"],
    deliverableSummary:
      "Showcase placeholder structured for a D2C flagship transformation—highlighting art direction, high-converting product pages, and retention flows.",
  },
  {
    id: "project-01",
    industry: "Fintech & SaaS",
    title: "Project Placeholder 01 — Revenue Experience Platform",
    description:
      "End-to-end brand refresh, interactive product storytelling, and conversion-focused web architecture designed to elevate enterprise positioning.",
    image: "/images/work-fintech.jpg",
    imageAlt: "Minimalist dark aluminum laptop and translucent fintech interface cards in an architectural studio",
    span: "wide",
    scope: ["Brand Identity", "Web Engineering", "Performance Media"],
    deliverableSummary:
      "Showcase placeholder ready for a full case study—covering positioning architecture, design system tokens, interactive product demos, and multi-channel launch assets.",
  },
  {
    id: "project-03",
    industry: "Enterprise AI & Cloud",
    title: "Project Placeholder 03 — Intelligent Workflow Launch",
    description:
      "Go-to-market narrative, technical SEO foundation, and high-intent demand capture engine for an emerging automation category.",
    image: "/images/work-ai.jpg",
    imageAlt: "Translucent geometric neural planes and precision light grids in dark volumetric space",
    span: "narrow",
    scope: ["GTM Strategy", "Technical SEO", "Demand Generation"],
    deliverableSummary:
      "Showcase placeholder prepared for an enterprise SaaS or AI launch—featuring category messaging, interactive calculators, and demand pipelines.",
  },
  {
    id: "project-04",
    industry: "Next-Gen Consumer Brand",
    title: "Project Placeholder 04 — Connected Brand Ecosystem",
    description:
      "Modular design language, social storytelling framework, and responsive digital flagship engineered for cross-market expansion.",
    image: "/images/work-wellness.jpg",
    imageAlt: "Clean sculptural glass and brushed metal brand monolith with soft studio lighting",
    span: "full",
    scope: ["Design System", "Content Engine", "Digital Experience"],
    deliverableSummary:
      "Showcase placeholder ready for multi-market creative & web case studies—combining visual storytelling with measurable funnel telemetry.",
  },
];

export interface ImpactMetric {
  id: string;
  label: string;
  placeholderValue: string;
  unitLabel: string;
  context: string;
  sparkline: number[];
  accent: "lime" | "cobalt" | "cyan";
}

export const IMPACT_METRICS: Record<"full-funnel" | "organic" | "paid", ImpactMetric[]> = {
  "full-funnel": [
    {
      id: "organic-traffic",
      label: "Organic Traffic Growth",
      placeholderValue: "+[XX]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Indexed high-intent discovery & technical SEO velocity",
      sparkline: [22, 28, 34, 41, 49, 62, 74, 88],
      accent: "lime",
    },
    {
      id: "qualified-leads",
      label: "Qualified Leads",
      placeholderValue: "[X.X]x",
      unitLabel: "Editable Benchmark Slot",
      context: "Pipeline-ready inquiries from multi-channel attribution",
      sparkline: [18, 25, 31, 39, 52, 58, 70, 84],
      accent: "cobalt",
    },
    {
      id: "conversion-rate",
      label: "Conversion Rate",
      placeholderValue: "[X.X]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Landing experience & checkout friction reduction",
      sparkline: [30, 33, 38, 44, 51, 59, 66, 79],
      accent: "cyan",
    },
    {
      id: "campaign-performance",
      label: "Campaign Performance",
      placeholderValue: "[XX]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Creative efficiency & blended acquisition return",
      sparkline: [25, 34, 37, 48, 56, 67, 77, 91],
      accent: "lime",
    },
  ],
  organic: [
    {
      id: "organic-traffic",
      label: "Organic Traffic Growth",
      placeholderValue: "+[XX]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Non-branded search share & topical cluster reach",
      sparkline: [20, 26, 35, 45, 57, 68, 80, 92],
      accent: "lime",
    },
    {
      id: "qualified-leads",
      label: "Qualified Leads",
      placeholderValue: "[XXX]+",
      unitLabel: "Editable Benchmark Slot",
      context: "Inbound organic demo & consultation requests",
      sparkline: [16, 22, 29, 38, 47, 56, 65, 78],
      accent: "cobalt",
    },
    {
      id: "conversion-rate",
      label: "Conversion Rate",
      placeholderValue: "[X.X]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Editorial-to-product journey completion rate",
      sparkline: [24, 29, 36, 40, 49, 55, 63, 73],
      accent: "cyan",
    },
    {
      id: "campaign-performance",
      label: "Campaign Performance",
      placeholderValue: "Top [X]",
      unitLabel: "Editable Benchmark Slot",
      context: "Target commercial keyword visibility tier",
      sparkline: [28, 35, 42, 51, 61, 69, 79, 89],
      accent: "lime",
    },
  ],
  paid: [
    {
      id: "organic-traffic",
      label: "Organic Traffic Growth",
      placeholderValue: "+[XX]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Halo brand search lift driven by paid reach",
      sparkline: [24, 30, 36, 42, 48, 57, 68, 76],
      accent: "lime",
    },
    {
      id: "qualified-leads",
      label: "Qualified Leads",
      placeholderValue: "-[XX]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Target reduction in cost per qualified opportunity",
      sparkline: [22, 29, 38, 49, 58, 66, 75, 86],
      accent: "cobalt",
    },
    {
      id: "conversion-rate",
      label: "Conversion Rate",
      placeholderValue: "[X.X]%",
      unitLabel: "Editable Benchmark Slot",
      context: "Dedicated paid landing page test performance",
      sparkline: [27, 34, 41, 47, 54, 64, 72, 85],
      accent: "cyan",
    },
    {
      id: "campaign-performance",
      label: "Campaign Performance",
      placeholderValue: "[X.X]x",
      unitLabel: "Editable Benchmark Slot",
      context: "Target return on ad spend benchmark slot",
      sparkline: [29, 36, 44, 53, 62, 71, 82, 94],
      accent: "lime",
    },
  ],
};

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  companyName: string;
  avatar: string;
  focusTag: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t-01",
    quote:
      "\"[Client feedback placeholder — VeltrixsTech aligned our brand narrative, web architecture, and acquisition strategy into a single system that gave our leadership team complete clarity.]\"",
    clientName: "[Client Name Placeholder 01]",
    role: "VP of Growth",
    companyName: "[Company Name Placeholder]",
    avatar: "/images/avatar-1.jpg",
    focusTag: "Brand & Web Systems",
  },
  {
    id: "t-02",
    quote:
      "\"[Client feedback placeholder — From sprint discovery to campaign execution, their team combined creative ambition with disciplined performance reporting every single week.]\"",
    clientName: "[Client Name Placeholder 02]",
    role: "Chief Marketing Officer",
    companyName: "[Company Name Placeholder]",
    avatar: "/images/avatar-2.jpg",
    focusTag: "Performance & SEO",
  },
  {
    id: "t-03",
    quote:
      "\"[Client feedback placeholder — Replacing disconnected vendors with VeltrixsTech transformed how quickly we ship experiments, refine messaging, and scale winning channels.]\"",
    clientName: "[Client Name Placeholder 03]",
    role: "Founder & CEO",
    companyName: "[Company Name Placeholder]",
    avatar: "/images/avatar-3.jpg",
    focusTag: "AI Automation & Strategy",
  },
];

export interface InsightArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  fullBody: string[];
}

export const INSIGHTS: InsightArticle[] = [
  {
    id: "insight-01",
    category: "Growth Architecture",
    readTime: "5 min read",
    title: "Why Brand Systems and Performance Media Belong in One Room",
    excerpt:
      "How unifying visual storytelling with paid experimentation lowers acquisition friction and builds durable category memory.",
    image: "/images/insight-1.jpg",
    imageAlt: "Minimalist geometric glass layers refracting electric blue light on a clean dark studio surface",
    fullBody: [
      "Most organizations separate brand creativity from performance execution. Creative teams ship campaign visuals without conversion telemetry, while media buyers iterate variations stripped of brand equity.",
      "At VeltrixsTech, we design modular brand systems built specifically to perform across rapid creative testing cycles—preserving distinctive identity while optimizing hook velocity, clarity, and landing-page continuity.",
      "When positioning, creative craft, and funnel engineering operate as a single connected system, every impression reinforces long-term authority while driving immediate measurable action.",
    ],
  },
  {
    id: "insight-02",
    category: "Search & Web Craft",
    readTime: "6 min read",
    title: "Designing High-Velocity Websites for Modern Search Intent",
    excerpt:
      "Bridging Core Web Vitals, interactive product clarity, and semantic SEO architecture so organic visitors actually convert.",
    image: "/images/insight-2.jpg",
    imageAlt: "Architectural wireframe grid and translucent obsidian blocks representing digital structure",
    fullBody: [
      "Traffic without conversion architecture is wasted momentum. Modern search engines reward technical speed, semantic clarity, and genuine user engagement—the exact same signals that turn evaluators into buyers.",
      "By pairing sub-second page delivery with clear value hierarchies, interactive proof modules, and frictionless inquiry flows, your website becomes your highest-leverage growth asset.",
    ],
  },
  {
    id: "insight-03",
    category: "AI & Automation",
    readTime: "4 min read",
    title: "Practical AI Workflows That Multiply Marketing Team Output",
    excerpt:
      "Moving past novelty prompts to build reliable lead routing, personalization, and analytics workflows that teams trust.",
    image: "/images/insight-3.jpg",
    imageAlt: "Precision glowing cyan and lime signal nodes connected across a minimal grid",
    fullBody: [
      "The real advantage of AI in marketing isn't generating generic noise faster—it is eliminating operational drag between signal detection, audience segmentation, and campaign execution.",
      "From automated enrichment and intent scoring to structured creative testing pipelines, intelligent workflows give lean marketing teams the execution speed of a much larger organization.",
    ],
  },
];
