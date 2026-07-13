/**
 * Projects and case studies. Content-as-data so adding one is editing this file,
 * not the components. Only facts from build spec §4 — outcomes framed, no invented
 * metrics (the sole permitted metric is the 50% email response-time improvement).
 *
 * `slug` present → a full case study exists at /work/[slug]. Otherwise the row is
 * shown but not linked (no detail page yet).
 */
export type Category = "AI" | "Full-Stack" | "Cloud";

export type Project = {
  slug?: string;
  category: Category;
  tag: string;
  title: string;
  outcome: string;
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "northwind",
    category: "AI",
    tag: "AI · demo · sample data",
    title: "AI Support Assistant — Northwind Outfitters",
    outcome:
      "A demo storefront assistant answering from shipping, returns, warranty, and product-care policies. Shows sources, escalates when unsure.",
    stack: ["LangChain", "FastAPI", "ChromaDB"],
  },
  {
    category: "AI",
    tag: "AI · production",
    title: "AI Invoice & Communications Agents",
    outcome:
      "Agents that chased overdue invoices and handled customer comms automatically — inside a PCI DSS-compliant fintech.",
    stack: ["FastAPI", "OpenAI Agents SDK", "Angular"],
  },
  {
    category: "AI",
    tag: "AI · production",
    title: "AI Analytics Agent",
    outcome: "Turned transaction and customer data into actionable financial insight.",
    stack: ["Python", "LLM", "SQL"],
  },
  {
    category: "Full-Stack",
    tag: "Full-stack · production",
    title: "Shopify Appointment-Scheduling Plugin",
    outcome:
      "Booking inside the Shopify ecosystem — a real Polaris-native merchant experience.",
    stack: ["React", "React Query", "Polaris UI"],
  },
  {
    category: "Full-Stack",
    tag: "Full-stack · production",
    title: "POS App with QuickBooks + Stripe",
    outcome:
      "Next.js point-of-sale wired into QuickBooks OAuth, accounting, inventory, and Stripe payments.",
    stack: ["Next.js", "QuickBooks", "Stripe"],
  },
  {
    category: "Full-Stack",
    tag: "Full-stack",
    title: "Real-Time Classroom Activity App",
    outcome:
      "Collaborative brainstorming and fishbone-diagram platform for live classrooms.",
    stack: ["Angular", "D3.js", "Socket.IO"],
  },
  {
    category: "Cloud",
    tag: "Cloud · production",
    title: "CRM Data Sync Service",
    outcome:
      "Python service keeping lead data in sync between Pipedrive and ActiveCampaign.",
    stack: ["Python", "Pipedrive", "ActiveCampaign"],
  },
  {
    category: "Cloud",
    tag: "Cloud · production",
    title: "Email Notification Service",
    outcome: "AWS Lambda + SES service that cut email response time by 50%.",
    stack: ["AWS Lambda", "SES"],
  },
];

export const CATEGORIES: Array<"All" | Category> = ["All", "AI", "Full-Stack", "Cloud"];

/** Case-study detail — strict structure per spec §6:
 *  problem → what I built → how it works → outcome → what I'd do next. */
export type CaseStudy = {
  slug: string;
  eyebrow: string;
  title: string;
  intro: string;
  stack: string[];
  sections: { num: string; title: string; paras: string[] }[];
};

export const caseStudies: Record<string, CaseStudy> = {
  northwind: {
    slug: "northwind",
    eyebrow: "Case study · Demo on sample data · fictional store",
    title: "AI Support Assistant — Northwind Outfitters",
    intro:
      "A demo store I built to show exactly what yours would do: a storefront assistant that answers customers from the store's own policies, shows its sources, and hands off to a human when it doesn't know.",
    stack: ["LangChain", "FastAPI", "ChromaDB", "Llama 3.3 (Groq)", "Embeddable widget"],
    sections: [
      {
        num: "01",
        title: "The problem",
        paras: [
          "Store owners drown in the same support questions — shipping times, return rules, order status — while the answers already sit on their policy pages. Generic chatbots make it worse: they answer confidently even when they're wrong.",
          "The question this demo answers: can an assistant be trusted to speak for a store — accurately, with receipts, and with the humility to hand off when it doesn't know?",
        ],
      },
      {
        num: "02",
        title: "What I built",
        paras: [
          "A complete demo storefront — Northwind Outfitters, a fictional outdoor-gear store on sample data — with an embedded chat assistant trained on its shipping, returns, warranty, and product-care policies.",
          "The assistant answers in plain language, cites the exact policy passage under every answer, and escalates to a human when confidence is low.",
        ],
      },
      {
        num: "03",
        title: "How it works",
        paras: [
          "Store policies are chunked and embedded into ChromaDB. On each question, LangChain retrieves the most relevant passages and the model — Llama 3.3 on Groq — answers only from that retrieved context, which is what keeps it from making things up.",
          "A FastAPI backend serves the whole flow, and the widget is a single embeddable script tag that drops into any existing storefront.",
        ],
      },
      {
        num: "04",
        title: "The outcome",
        paras: [
          "A working, honest demo of grounded retrieval: answers with sources, graceful escalation, and zero invented facts. It's the proof behind the offer — see the AI Support Assistant page for how it becomes yours.",
        ],
      },
      {
        num: "05",
        title: "What I'd do next",
        paras: [
          "Live order-status lookups against real store APIs, proactive shipping notifications, and return initiation — the Connected and Automated tiers of the offer.",
        ],
      },
    ],
  },
};
