// Single source of truth for site-wide content. Editing this file is how you
// personalize the portfolio without touching component markup.

export const site = {
  name: "Ahmed Iftekhar",
  role: "AI Engineer & Automation Consultant",
  // The niche positioning statement. Narrow beats broad — it converts.
  tagline:
    "I build AI assistants and workflow automations for e-commerce teams that cut support load and reclaim hours every week.",
  email: "hello@example.com",
  location: "Remote · Worldwide",
  socials: {
    github: "https://github.com/ahmifte",
    linkedin: "https://www.linkedin.com/in/your-handle",
    x: "https://x.com/your-handle",
  },
} as const;

export type Service = {
  title: string;
  description: string;
  startingPrice: string;
  bullets: string[];
};

// Listing starting prices anchors expectations and filters tire-kickers.
export const services: Service[] = [
  {
    title: "AI Chatbot / RAG Assistant",
    description:
      "A production assistant grounded in your own docs, help center, or product data — deployed to your site or support stack.",
    startingPrice: "from $4,000",
    bullets: [
      "Retrieval pipeline over your knowledge base",
      "Guardrails, evals, and fallback handling",
      "Analytics on deflection and satisfaction",
    ],
  },
  {
    title: "Workflow Automation",
    description:
      "Replace repetitive copy-paste work between your tools with reliable AI-assisted automations.",
    startingPrice: "from $2,500 + retainer",
    bullets: [
      "Mapped, documented automation flows",
      "Human-in-the-loop where it matters",
      "Ongoing maintenance retainer available",
    ],
  },
  {
    title: "AI Integration Consulting",
    description:
      "Hands-on help scoping, architecting, and shipping AI features into an existing product.",
    startingPrice: "$200 / hour",
    bullets: [
      "Architecture and model selection",
      "Cost, latency, and safety review",
      "Team enablement and handoff",
    ],
  },
];

export type CaseStudy = {
  client: string;
  industry: string;
  problem: string;
  approach: string;
  result: string;
  metric: string;
};

// One quantified result is worth more than a hundred listed features.
// Replace these with real engagements as you deliver them.
export const caseStudies: CaseStudy[] = [
  {
    client: "Sample DTC Brand",
    industry: "E-commerce",
    problem:
      "Support team spent hours daily answering the same order-status and returns questions.",
    approach:
      "Built a RAG assistant grounded in their help center and order data, embedded in the storefront.",
    result: "Cut first-response support volume dramatically within 30 days.",
    metric: "~60% fewer tickets",
  },
  {
    client: "Sample SaaS Co.",
    industry: "B2B Software",
    problem:
      "Manual lead-qualification across three tools created delays and dropped leads.",
    approach:
      "Automated the intake-to-CRM flow with validation and an AI summary step.",
    result: "Leads routed in seconds instead of hours, with cleaner data.",
    metric: "~8 hrs/week saved",
  },
];
