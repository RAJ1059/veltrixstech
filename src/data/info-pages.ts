export const PLANS = [
  {
    name: "Launch",
    tag: "For new brands and small businesses",
    features: ["Brand-ready website up to 8 pages", "On-page SEO foundations", "Analytics and conversion tracking", "Contact and WhatsApp integration", "30 days of post-launch support"],
  },
  {
    name: "Growth",
    tag: "Most popular",
    highlight: true,
    features: ["Custom website or web app", "Monthly SEO programme", "Paid search and social management", "Content and lifecycle email", "Monthly reporting and strategy call"],
  },
  {
    name: "Scale",
    tag: "For funded and enterprise teams",
    features: ["Product, app or SaaS engineering", "Full-funnel marketing across channels", "Dedicated strategist and account manager", "Automation and CRM workflows", "Weekly reporting and priority support"],
  },
];

export const FAQ_GROUPS = [
  {
    title: "Getting started",
    items: [
      { q: "How do I start a project?", a: "Send us a message on the contact page or book a free consultation. We reply within one business day to schedule a short discovery call." },
      { q: "Do you work with clients outside India?", a: "Yes. We work remotely with teams worldwide and overlap with your time zone for calls and reviews." },
      { q: "How is pricing decided?", a: "Every project is scoped individually. After discovery you receive a clear proposal with scope, timeline and cost, either fixed-price or as a monthly retainer." },
    ],
  },
  {
    title: "Delivery",
    items: [
      { q: "How long does a typical project take?", a: "Websites usually take a few weeks, apps and SaaS products a few months. We confirm a timeline in the proposal and update you every sprint." },
      { q: "Will I own the work?", a: "Yes. Source code, design files and accounts are handed over to you on completion and payment." },
      { q: "Do you offer support after launch?", a: "Yes. Every project includes a support window, and ongoing maintenance plans are available." },
    ],
  },
  {
    title: "Marketing & SEO",
    items: [
      { q: "Can you guarantee rankings?", a: "No honest agency can. We commit to transparent work, clear targets and monthly reporting on traffic, leads and revenue." },
      { q: "How soon will I see results?", a: "Paid campaigns can produce data within weeks. SEO normally compounds over several months." },
    ],
  },
];

export const ROLES = [
  { title: "Full-Stack Developer", type: "Full-time · Remote / Hybrid", desc: "Build web apps and SaaS products with React, Next.js and Node.js." },
  { title: "Mobile App Developer", type: "Full-time · Remote / Hybrid", desc: "Ship Flutter and native apps for iOS and Android." },
  { title: "SEO & Content Strategist", type: "Full-time · Remote", desc: "Own organic growth programmes for clients across industries." },
  { title: "Performance Marketer", type: "Full-time · Remote / Hybrid", desc: "Plan, launch and optimise paid search and social campaigns." },
  { title: "UI/UX Designer", type: "Full-time · Remote / Hybrid", desc: "Design clear, accessible interfaces and design systems." },
  { title: "Video Editor & Motion Designer", type: "Full-time · Contract", desc: "Create Reels, explainers and brand films." },
];

export const PERKS = ["Remote-friendly work", "Learning budget", "Real client impact from day one", "Flexible hours", "Friendly, small-team culture"];

export interface Industry {
  slug: string;
  name: string;
  blurb: string;
  challenges: string[];
  solutions: string[];
}

export const INDUSTRIES: Industry[] = [
  { slug: "healthcare", name: "Healthcare & Wellness", blurb: "Trustworthy digital experiences for clinics, wellness brands and health-tech.", challenges: ["Building patient trust online", "Appointment and lead capture", "Strict content and privacy expectations"], solutions: ["Accessible, fast websites with booking", "Local SEO and review management", "Compliant, empathetic content"] },
  { slug: "fintech", name: "Fintech & Finance", blurb: "Secure, conversion-focused products and marketing for financial brands.", challenges: ["Long, trust-heavy buying cycles", "Complex products to explain simply", "Security and performance demands"], solutions: ["Secure web and mobile product builds", "Educational content and SEO", "Funnel tracking from lead to account"] },
  { slug: "ecommerce", name: "E-Commerce & Retail", blurb: "Stores and campaigns that turn browsers into repeat customers.", challenges: ["Rising ad costs", "Cart abandonment", "Standing out in crowded categories"], solutions: ["High-converting Shopify and custom storefronts", "Performance ads and email lifecycle", "Product-page SEO and creative"] },
  { slug: "saas-technology", name: "SaaS & Technology", blurb: "Product engineering and growth for software companies.", challenges: ["Validating an MVP", "Lowering acquisition cost", "Activation and retention"], solutions: ["MVP to scale engineering", "Content-led SEO and demos", "Onboarding and lifecycle automation"] },
  { slug: "education", name: "Education & EdTech", blurb: "Platforms and enrolment marketing for schools, academies and learning products.", challenges: ["Seasonal enrolment spikes", "Engaging digital-first learners", "Clear course discovery"], solutions: ["Learning portals and apps", "Search and social campaigns", "Video-led course marketing"] },
  { slug: "real-estate", name: "Real Estate", blurb: "Lead generation and listing experiences for property businesses.", challenges: ["Lead quality", "Local competition", "Showcasing properties well"], solutions: ["Listing sites with rich media", "Local SEO and paid lead generation", "CRM and follow-up automation"] },
  { slug: "hospitality-travel", name: "Hospitality & Travel", blurb: "Direct-booking websites and visual marketing for hotels and travel brands.", challenges: ["Reliance on aggregators", "Seasonality", "Visual storytelling"], solutions: ["Booking-ready sites", "Video and social content", "Search and remarketing"] },
  { slug: "professional-services", name: "Professional Services", blurb: "Credibility-first websites and lead generation for consultants and firms.", challenges: ["Standing out from similar firms", "Generating qualified enquiries", "Showing expertise"], solutions: ["Authority-led websites", "Thought-leadership SEO", "LinkedIn and search campaigns"] },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);

export interface LegalSection { h: string; p: string }

export const PRIVACY: LegalSection[] = [
  { h: "Information we collect", p: "We collect the details you give us through forms, email or WhatsApp (such as name, email, phone and project information) and basic usage data through analytics tools." },
  { h: "How we use it", p: "We use your information to respond to enquiries, deliver services, improve our website and send updates you have asked for. We do not sell your personal data." },
  { h: "Cookies and analytics", p: "We use cookies and Google Tag Manager/Analytics to understand how visitors use the site. You can control cookies in your browser settings." },
  { h: "Sharing", p: "We share data only with service providers who help us run the business (for example hosting, email and analytics) or when required by law." },
  { h: "Your rights", p: "You can ask to access, correct or delete your personal data by emailing us. We respond within a reasonable time." },
  { h: "Contact", p: "Questions about this policy can be sent to veltrixstech6@gmail.com." },
];

export const TERMS: LegalSection[] = [
  { h: "Services", p: "VeltrixsTech provides digital marketing, design and software development services as described in each signed proposal or statement of work." },
  { h: "Payments", p: "Fees, milestones and payment terms are set out in the proposal. Work may pause on overdue invoices." },
  { h: "Intellectual property", p: "On full payment, ownership of the agreed deliverables transfers to you. We may show non-confidential work in our portfolio unless you ask us not to." },
  { h: "Client responsibilities", p: "You agree to supply timely feedback, content and access needed to deliver the project." },
  { h: "Limitation of liability", p: "We are not liable for indirect or consequential losses. Marketing results depend on many factors and are not guaranteed." },
  { h: "Changes", p: "We may update these terms from time to time. Continued use of the site means you accept the updated terms." },
];
