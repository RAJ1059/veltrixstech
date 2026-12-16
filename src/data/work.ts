export const CATEGORIES = [
  "All projects",
  "AI & Automation",
  "Web Development",
  "SaaS",
  "E-commerce",
  "Digital Marketing",
  "UI/UX",
  "Mobile Applications",
  "Business Automation",
];
export type LabProject = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  categories: string[];
  industry: string;
  color: string;
  features: string[];
  challenge: string;
  solution: string;
  benefit: string;
  stack: string[];
  budget: number;
};
export const LAB_PROJECTS: LabProject[] = [
  {
    slug: "neural-ai",
    name: "Neural AI",
    tagline: "Your business. One brilliant mind.",
    description:
      "A conversational workspace that turns scattered business knowledge into clear, actionable answers.",
    categories: ["AI & Automation", "UI/UX"],
    industry: "Professional services",
    color: "#b6ff33",
    features: [
      "Knowledge assistant",
      "Suggested prompts",
      "Conversation history",
    ],
    challenge:
      "Teams lose context switching between documents, support queues, and conversations.",
    solution:
      "Bring common questions into a focused assistant with guided prompts and transparent responses.",
    benefit:
      "Designed to shorten information discovery and support consistent answers.",
    stack: ["Next.js", "TypeScript", "Motion", "LLM-ready UI"],
    budget: 1,
  },
  {
    slug: "nexus-analytics",
    name: "Nexus Analytics",
    tagline: "Less noise. More direction.",
    description:
      "A decision-making cockpit that connects acquisition, revenue, and the metrics that matter.",
    categories: ["SaaS", "Web Development"],
    industry: "SaaS & Technology",
    color: "#a99bff",
    features: ["Period comparisons", "Revenue visualization", "CSV export"],
    challenge:
      "Disconnected reporting hides the relationship between traffic and revenue.",
    solution:
      "Use a unified overview with comparable periods and portable reports.",
    benefit:
      "Designed to make weekly reporting faster and decisions easier to explain.",
    stack: ["Next.js", "TypeScript", "SVG charts"],
    budget: 2,
  },
  {
    slug: "nova-commerce",
    name: "Nova Commerce",
    tagline: "Objects of everyday obsession.",
    description:
      "A considered storefront with effortless product discovery and a responsive shopping bag.",
    categories: ["E-commerce", "Web Development", "UI/UX"],
    industry: "Retail & Commerce",
    color: "#edb580",
    features: ["Product browsing", "Cart quantities", "Simulated checkout"],
    challenge:
      "Cluttered storefronts make it difficult to compare products and finish shopping.",
    solution:
      "Pair editorial product presentation with a simple, transparent bag.",
    benefit: "Designed to reduce friction between discovery and purchase.",
    stack: ["Next.js", "TypeScript", "Commerce-ready UI"],
    budget: 1,
  },
  {
    slug: "growth-ai",
    name: "Growth AI",
    tagline: "Find your next growth signal.",
    description:
      "A search marketing workspace for evaluating keywords and planning focused campaigns.",
    categories: ["Digital Marketing", "AI & Automation"],
    industry: "Professional services",
    color: "#72d6b3",
    features: ["Keyword analysis", "Campaign planner", "Opportunity scoring"],
    challenge:
      "Marketing teams struggle to prioritize search opportunities over vanity metrics.",
    solution:
      "Surface intent, difficulty, and a deterministic sample opportunity score together.",
    benefit: "Designed to support clearer campaign prioritization.",
    stack: ["Next.js", "TypeScript", "SEO data adapter"],
    budget: 1,
  },
  {
    slug: "smartcrm",
    name: "SmartCRM",
    tagline: "Every relationship, moving forward.",
    description:
      "A visual sales pipeline that gives every opportunity a clear owner and next step.",
    categories: ["SaaS", "Business Automation"],
    industry: "Professional services",
    color: "#86baff",
    features: ["Deal creation", "Pipeline stages", "Pipeline value"],
    challenge:
      "Spreadsheet pipelines leave follow-ups and deal status ambiguous.",
    solution:
      "Keep opportunities visible and move each deal through explicit stages.",
    benefit: "Designed to improve follow-up visibility and pipeline hygiene.",
    stack: ["Next.js", "TypeScript", "CRM domain model"],
    budget: 2,
  },
  {
    slug: "finova",
    name: "Finova",
    tagline: "A clearer picture of your money.",
    description:
      "A calm finance workspace for tracking expenses and understanding cash flow.",
    categories: ["SaaS", "Mobile Applications"],
    industry: "Finance",
    color: "#e2d68e",
    features: ["Expense entry", "Balance calculation", "Transaction ledger"],
    challenge:
      "Manual expense tracking obscures a team's available operating balance.",
    solution:
      "Pair a simple ledger with immediately recalculated account totals.",
    benefit:
      "Designed to improve spending awareness; no financial advice is provided.",
    stack: ["Next.js", "TypeScript", "Ledger model"],
    budget: 2,
  },
  {
    slug: "learnx",
    name: "LearnX",
    tagline: "Small lessons. Lasting momentum.",
    description:
      "A learning platform that turns ambitious goals into achievable daily progress.",
    categories: ["Web Development", "Mobile Applications"],
    industry: "Education",
    color: "#ffb78d",
    features: ["Lesson navigation", "Completion tracking", "Knowledge check"],
    challenge:
      "Long, unstructured learning paths make progress difficult to see.",
    solution:
      "Break a course into focused lessons with an immediate knowledge check.",
    benefit: "Designed to give learners a clearer path to completion.",
    stack: ["Next.js", "TypeScript", "Learning state model"],
    budget: 1,
  },
  {
    slug: "automatex",
    name: "AutomateX",
    tagline: "Let the busywork run itself.",
    description:
      "A visual workflow builder for connecting leads, decisions, and team notifications.",
    categories: ["AI & Automation", "Business Automation"],
    industry: "SaaS & Technology",
    color: "#c9a0ff",
    features: ["Workflow configuration", "Conditional steps", "Execution log"],
    challenge: "Repeated lead handoffs create delays and inconsistent routing.",
    solution:
      "Model a lead workflow with an optional qualification step and visible execution trace.",
    benefit:
      "Designed to reduce repetitive handoffs and make automation auditable.",
    stack: ["Next.js", "TypeScript", "Workflow state machine"],
    budget: 2,
  },
  {
    slug: "mediconnect",
    name: "MediConnect",
    tagline: "Better connected care.",
    description:
      "A patient-friendly appointment experience for finding the right specialist and time.",
    categories: ["Mobile Applications", "SaaS"],
    industry: "Healthcare",
    color: "#79d7df",
    features: [
      "Specialist selection",
      "Available slots",
      "Appointment booking",
    ],
    challenge:
      "Fragmented appointment journeys make scheduling unnecessarily complicated.",
    solution:
      "Make specialty, availability, and booking confirmation part of one flow.",
    benefit:
      "Designed to simplify scheduling. Demo only; no patient data or medical advice.",
    stack: ["Next.js", "TypeScript", "Scheduling model"],
    budget: 2,
  },
  {
    slug: "estate-ai",
    name: "Estate AI",
    tagline: "Find a place that feels like you.",
    description:
      "A property discovery experience built around budget, location, and lifestyle.",
    categories: ["AI & Automation", "Web Development"],
    industry: "Real estate",
    color: "#b4c8a2",
    features: ["Budget filtering", "Saved properties", "Property comparison"],
    challenge:
      "Property searches overwhelm buyers with listings outside their requirements.",
    solution:
      "Use transparent price filters and a compact saved-property shortlist.",
    benefit:
      "Designed to focus discovery on suitable properties without opaque recommendations.",
    stack: ["Next.js", "TypeScript", "Property search model"],
    budget: 1,
  },
];
export const findProject = (slug: string) =>
  LAB_PROJECTS.find((p) => p.slug === slug);
export const projectFaqs = (p: LabProject) => [
  {
    q: `Is ${p.name} a real client project?`,
    a: `${p.name} is a demonstration project exploring ${p.industry.toLowerCase()} product experiences. All records and metrics are fictional sample data, not client results.`,
  },
  {
    q: "What works in the live demo?",
    a: `You can try ${p.features.join(", ").toLowerCase()}. Changes reset on reload. No external services, payments, AI models, or production databases are connected.`,
  },
  {
    q: "Can you build this for my business?",
    a: "Yes. We start by defining requirements, integrations, accessibility needs, and data responsibilities. Final scope, timeline, and price are agreed after discovery.",
  },
];
