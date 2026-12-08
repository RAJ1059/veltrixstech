export interface ServicePageData {
  slug: string;
  name: string;
  headline: string;
  sub: string;
  intro: string;
  offerings: { title: string; desc: string }[];
  process: { title: string; desc: string }[];
  tools: string[];
  included: string[];
  faqs: { q: string; a: string }[];
}

const STD_PROCESS = (a: string, b: string, c: string, d: string, e: string, f: string) => [
  { title: "Discovery", desc: a },
  { title: "Design", desc: b },
  { title: "Build", desc: c },
  { title: "Test", desc: d },
  { title: "Launch", desc: e },
  { title: "Support", desc: f },
];

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: "web-development",
    name: "Web Development",
    headline: "Custom Web Development Services",
    sub: "Fast, secure websites and web applications built to rank on Google and turn visitors into customers.",
    intro:
      "Your website is your busiest salesperson. We design and engineer responsive sites, web apps and storefronts on modern stacks, tuned for Core Web Vitals, accessibility and search from the first commit.",
    offerings: [
      { title: "Frontend Development", desc: "React, Next.js and Vue interfaces optimised for speed, SEO and accessibility." },
      { title: "Backend & APIs", desc: "Secure server architecture and APIs with Node.js, Python and Laravel." },
      { title: "Database Architecture", desc: "PostgreSQL, MongoDB, MySQL and Redis modelled for scale and reliability." },
      { title: "Cloud & DevOps", desc: "AWS, GCP or Azure with Docker, CI/CD pipelines and auto-scaling." },
    ],
    process: STD_PROCESS(
      "Goals, audience, sitemap and technical scope agreed up front.",
      "Wireframes and visual design reviewed with you before code.",
      "Agile sprints with a working build you can see every two weeks.",
      "Cross-device QA and performance testing against Core Web Vitals.",
      "Deployment, analytics and SEO foundations switched on.",
      "Monitoring, updates and improvements after go-live."
    ),
    tools: ["React", "Next.js", "Vue", "Node.js", "Python", "Laravel", "WordPress", "PostgreSQL", "MongoDB", "AWS", "Docker", "GraphQL"],
    included: ["Free discovery call", "UI/UX design", "SEO-ready structure", "Mobile responsive", "Performance optimised", "Post-launch support"],
    faqs: [
      { q: "How long does a website take?", a: "A standard business site usually takes a few weeks; complex web applications take longer. You get a firm timeline after discovery." },
      { q: "Will my site be SEO-friendly?", a: "Yes. Clean markup, fast loading, metadata and structured data are part of every build." },
      { q: "Can you redesign my existing site?", a: "Yes, and we protect existing rankings with redirects and a content audit." },
    ],
  },
  {
    slug: "app-development",
    name: "App Development",
    headline: "iOS & Android App Development",
    sub: "Native and cross-platform mobile apps built with Flutter, Swift and Kotlin for great experiences and measurable results.",
    intro:
      "From first prototype to store launch, we build mobile apps people keep using. We help you choose between native and cross-platform, ship an MVP quickly, then grow it with real user data.",
    offerings: [
      { title: "iOS (Swift)", desc: "Native iPhone and iPad apps that follow Apple's design guidelines." },
      { title: "Android (Kotlin)", desc: "Native Android apps tuned for Google Play and Material Design." },
      { title: "Flutter", desc: "One codebase for iOS and Android with near-native performance." },
      { title: "React Native", desc: "JavaScript-powered cross-platform apps that share logic with your web product." },
    ],
    process: STD_PROCESS(
      "Product strategy, user stories and platform choice.",
      "Interactive prototype tested before development starts.",
      "MVP-first sprints with regular demos.",
      "Testing on a wide range of real devices and OS versions.",
      "Store submission and app-store optimisation.",
      "Crash monitoring, updates and feature roadmap."
    ),
    tools: ["Flutter", "Swift", "Kotlin", "React Native", "Firebase", "Node.js", "AWS", "Stripe"],
    included: ["UI/UX design", "Backend API", "Admin dashboard", "Push notifications", "Store submission", "Post-launch support"],
    faqs: [
      { q: "Native or cross-platform?", a: "Cross-platform suits most products and saves budget. Native is best for graphics-heavy, AR or deep hardware features." },
      { q: "How long does an app take?", a: "An MVP typically takes a couple of months; larger apps take longer. We scope it precisely after discovery." },
      { q: "Do you publish the app for us?", a: "Yes. We handle store listings, review submissions and release management." },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    headline: "Performance Digital Marketing",
    sub: "Google Ads, social, email and content programmes engineered around revenue, not vanity metrics.",
    intro:
      "We plan, launch and optimise full-funnel campaigns across paid and organic channels, with transparent reporting so you always know what is working and why.",
    offerings: [
      { title: "Paid Search & PPC", desc: "Google Ads campaigns structured for qualified leads and efficient spend." },
      { title: "Social Media Marketing", desc: "Paid and organic social across Meta, LinkedIn and YouTube." },
      { title: "Email & Lifecycle", desc: "Automated journeys that nurture leads and bring customers back." },
      { title: "Content Strategy", desc: "Editorial planning and creative that supports every funnel stage." },
    ],
    process: STD_PROCESS(
      "Audit of channels, tracking and competitors.",
      "Funnel strategy, audiences and budget plan.",
      "Campaign build, creative and tracking setup.",
      "Structured experiments on offers, audiences and creatives.",
      "Go-live with weekly optimisation.",
      "Monthly reporting and scaling what wins."
    ),
    tools: ["Google Ads", "Meta Ads", "LinkedIn Ads", "GA4", "Tag Manager", "HubSpot", "Mailchimp", "Looker Studio"],
    included: ["Dedicated account manager", "Conversion tracking", "Transparent reporting", "Creative support", "Monthly strategy review"],
    faqs: [
      { q: "How do we get started?", a: "Book a free consultation. We review your goals and current results, then propose a plan." },
      { q: "Do you work with international clients?", a: "Yes. Our team works across time zones in English." },
      { q: "How is pricing structured?", a: "Project-based for a defined scope or a monthly retainer, with no hidden fees." },
    ],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    headline: "SEO Services",
    sub: "Data-driven SEO that earns more organic traffic, leads and revenue over the long term.",
    intro:
      "We combine technical SEO, authority content and ethical link building to capture high-intent demand. No agency can honestly promise rankings, so we promise clear work and monthly reporting.",
    offerings: [
      { title: "Technical SEO", desc: "Speed, Core Web Vitals, crawlability, schema, sitemaps and canonicals." },
      { title: "On-Page SEO", desc: "Keyword research, headings, internal linking and landing-page optimisation." },
      { title: "Link Building", desc: "White-hat outreach, digital PR and brand mentions that build authority." },
      { title: "Local SEO", desc: "Google Business Profile, citations and review management." },
      { title: "International SEO", desc: "Country-specific strategy and hreflang setup for multi-market sites." },
    ],
    process: STD_PROCESS(
      "Full technical and content audit.",
      "Keyword and intent map tied to revenue goals.",
      "Fixes, content production and link outreach.",
      "Rank, traffic and conversion tracking.",
      "Priority pages and templates optimised.",
      "Monthly reports and continuous iteration."
    ),
    tools: ["Ahrefs", "SEMrush", "Moz", "Screaming Frog", "Search Console", "GA4", "SurferSEO", "Clearscope"],
    included: ["Technical audit", "Keyword strategy", "Content plan", "Link building", "Competitor analysis", "Monthly reporting"],
    faqs: [
      { q: "How long until I see results?", a: "Early gains often appear in a few months; competitive terms take longer." },
      { q: "Do you guarantee page-one rankings?", a: "No ethical agency can. We commit to transparent work and measurable progress." },
      { q: "Can you handle multi-country SEO?", a: "Yes, including hreflang and localised content." },
    ],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    headline: "UI/UX Design That Converts",
    sub: "Human-centred interfaces that lift engagement, retention and conversion on web and mobile.",
    intro:
      "Good design removes friction. We research your users, map their journeys and design clear, accessible interfaces, then hand off a system your developers can build quickly.",
    offerings: [
      { title: "User Research", desc: "Interviews, analytics and competitor review to find real friction." },
      { title: "Wireframes & Prototypes", desc: "Clickable flows tested before a line of code is written." },
      { title: "Visual & Brand Design", desc: "Polished interfaces that express your brand consistently." },
      { title: "Design Systems", desc: "Reusable components and guidelines that keep products consistent as they grow." },
    ],
    process: STD_PROCESS(
      "Research, stakeholder goals and user journeys.",
      "Wireframes, visual direction and prototypes.",
      "High-fidelity screens and a documented design system.",
      "Usability testing and accessibility checks.",
      "Developer handoff in Figma with specs.",
      "Design QA and iteration after launch."
    ),
    tools: ["Figma", "FigJam", "Maze", "Hotjar", "Storybook", "Lottie"],
    included: ["Research summary", "Clickable prototype", "Design system", "Accessibility review", "Developer handoff"],
    faqs: [
      { q: "Do you design for web and mobile?", a: "Yes, responsive web and native or cross-platform mobile apps." },
      { q: "Can you redesign an existing product?", a: "Yes. We start with an audit so changes are driven by evidence." },
      { q: "Do you also build the design?", a: "Yes, our developers can implement it, or we hand off to your team." },
    ],
  },
  {
    slug: "ecommerce",
    name: "E-Commerce",
    headline: "E-Commerce Solutions That Sell",
    sub: "Shopify, WooCommerce and headless storefronts built for conversion, global payments and scalable growth.",
    intro:
      "We build online stores that load fast, make buying effortless and are ready to scale, from a first Shopify launch to a custom headless platform.",
    offerings: [
      { title: "Shopify Stores", desc: "Custom themes, apps and integrations on Shopify." },
      { title: "WooCommerce", desc: "Flexible WordPress-based stores with full control." },
      { title: "Headless Commerce", desc: "Custom storefronts for maximum speed and flexibility." },
      { title: "Payments & Logistics", desc: "Global payment gateways, shipping and inventory integrations." },
    ],
    process: STD_PROCESS(
      "Catalogue, customers and platform selection.",
      "Storefront and checkout designed for conversion.",
      "Store build, integrations and data migration.",
      "Order, payment and device testing.",
      "Launch with analytics and ad tracking.",
      "Conversion optimisation and ongoing support."
    ),
    tools: ["Shopify", "WooCommerce", "Stripe", "Razorpay", "PayPal", "Klaviyo", "GA4"],
    included: ["Conversion-focused design", "Secure checkout", "SEO setup", "Analytics", "Training and support"],
    faqs: [
      { q: "Which platform should I pick?", a: "Shopify for speed to market, WooCommerce for flexibility, headless for custom scale. We recommend based on your goals." },
      { q: "Can you migrate my existing store?", a: "Yes, including products, customers and SEO redirects." },
      { q: "Do you support international selling?", a: "Yes: multi-currency, multi-language and regional payments." },
    ],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    headline: "SaaS Product Development",
    sub: "End-to-end SaaS engineering from MVP to scale: multi-tenancy, billing, cloud-native architecture and APIs.",
    intro:
      "We help founders and teams turn a SaaS idea into a reliable product: validated MVP first, then the architecture, billing and integrations that let it grow.",
    offerings: [
      { title: "MVP Development", desc: "A focused first release to validate demand quickly." },
      { title: "Multi-Tenant Architecture", desc: "Secure data isolation and role-based access for many customers." },
      { title: "Subscription Billing", desc: "Plans, trials, invoicing and Stripe integration." },
      { title: "APIs & Integrations", desc: "Well-documented APIs and third-party connections." },
    ],
    process: STD_PROCESS(
      "Product vision, user roles and MVP scope.",
      "Architecture and UX for onboarding and retention.",
      "Iterative build of core features and billing.",
      "Security review, load testing and QA.",
      "Production launch with monitoring.",
      "Roadmap delivery and scaling support."
    ),
    tools: ["Next.js", "Node.js", "Python", "PostgreSQL", "Stripe", "AWS", "Docker", "Kubernetes"],
    included: ["Product roadmap", "Admin dashboard", "Billing setup", "Cloud deployment", "Documentation"],
    faqs: [
      { q: "Can you start with an MVP?", a: "Yes. We recommend it. Launch lean, learn, then expand." },
      { q: "Do you build ERP or custom business software?", a: "Yes, tailored to your workflow. Request a personalised demo to see examples." },
      { q: "Who owns the code?", a: "You do. Full source and documentation are handed over." },
    ],
  },
  {
    slug: "video-creation",
    name: "Video Creation",
    headline: "Video Creation That Captivates & Converts",
    sub: "Professional video, from brand films and explainers to Reels, YouTube and motion graphics.",
    intro:
      "We handle concept, scripting, filming, editing and delivery so your story looks sharp on every platform and drives real engagement.",
    offerings: [
      { title: "Corporate & Brand Films", desc: "Cinematic storytelling for your company and culture." },
      { title: "Reels & Short-Form", desc: "Instagram Reels, YouTube Shorts and TikTok content." },
      { title: "Explainer Videos", desc: "Clear product and service explainers that convert." },
      { title: "Motion Graphics", desc: "2D/3D animation, logo reveals and animated infographics." },
      { title: "YouTube Management", desc: "Strategy, production and SEO for channel growth." },
      { title: "Ad & Promo Videos", desc: "Creatives for Google, Meta and YouTube campaigns." },
    ],
    process: STD_PROCESS(
      "Goals, audience and platform brief.",
      "Concept, script and storyboard.",
      "Filming or animation production.",
      "Edit, colour, sound and your review rounds.",
      "Delivery in formats for every platform.",
      "Performance review and next-cut ideas."
    ),
    tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Blender", "Final Cut"],
    included: ["Script & storyboard", "Professional editing", "Platform-ready formats", "Revision rounds"],
    faqs: [
      { q: "What types of video do you make?", a: "Brand films, explainers, Reels, YouTube content, motion graphics, testimonials and ads." },
      { q: "How fast can you deliver?", a: "Short social content in days; films and animations in a few weeks." },
      { q: "Can you work remotely?", a: "Yes, with clients worldwide." },
    ],
  },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
