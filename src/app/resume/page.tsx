import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Résumé of Huzaifa Habib — AI Engineer & Full-Stack Developer. 4+ years shipping production software across fintech, payments, ERP, and e-commerce.",
  alternates: { canonical: "/resume" },
};

/** Selected work — outcomes, framed by what was built rather than where. */
const SELECTED_WORK = [
  {
    title: "AI support assistants for e-commerce",
    outcome:
      "Grounded RAG assistants that answer from a store's real policies, cite their sources, and escalate to a human when unsure. Demo: Northwind Outfitters.",
    stack: "LangChain · ChromaDB · Llama 3.3 (Groq) · FastAPI",
  },
  {
    title: "Production AI agents in a PCI DSS-compliant fintech",
    outcome:
      "Agents that chased overdue invoices and handled customer communications automatically, improving collection efficiency; an analytics agent turning transaction data into financial insight.",
    stack: "FastAPI · OpenAI Agents SDK · Angular",
  },
  {
    title: "Commerce & payments platforms",
    outcome:
      "A Next.js POS integrated with QuickBooks (OAuth, accounting, inventory) and Stripe; a Shopify appointment-scheduling plugin; PCI DSS-compliant fintech systems with payment-gateway integrations.",
    stack: "Next.js · React · Stripe · QuickBooks · Polaris UI",
  },
  {
    title: "Cloud infrastructure & automation",
    outcome:
      "Scalable AWS infrastructure and full-stack apps; an automated email notification service that cut response time by 50%; a CRM sync service between Pipedrive and ActiveCampaign.",
    stack: "AWS (Lambda, S3, EC2, ECS, SES) · Docker · Python",
  },
];

const SKILLS = [
  { group: "AI / ML", items: "LangChain · RAG · OpenAI Agents SDK · OpenAI API · ChromaDB · Llama 3.3 / Groq · agentic workflows · prompt engineering" },
  { group: "Backend", items: "Python · FastAPI · Flask · Node.js · Express" },
  { group: "Frontend", items: "React · Next.js · Angular · Redux · TypeScript · Tailwind · Material UI" },
  { group: "Cloud & DevOps", items: "AWS (Lambda, S3, EC2, ECS, SES) · Docker · Google Cloud · Firebase · Cloudflare" },
  { group: "Data", items: "PostgreSQL · MongoDB · MySQL · MSSQL" },
  { group: "Languages", items: "JavaScript · TypeScript · Python · Bash" },
];

const EDUCATION = [
  { period: "2020 — 2022", title: "MCS (Master of Computer Science)", org: "University of Karachi" },
  { period: "2014 — 2017", title: "BSc", org: "Federal Urdu University" },
];

const CERTS = [
  "Certified Artificial Intelligence Developer — PIAIC",
  "AWS Cloud Solution Architecture (Techlift)",
  "Diploma in Big Data Analytics — IBA-CICT Karachi",
  "Frontend Development with React; Server-side Development with Node.js — Coursera (HKUST)",
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="eyebrow mb-5">{children}</div>;
}

export default function ResumePage() {
  return (
    <section className="mx-auto max-w-[900px] px-8 pb-24 pt-[88px]">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="eyebrow mb-5">Résumé</div>
          <h1 className="font-display text-[clamp(36px,5vw,64px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            {site.name}
          </h1>
          <div className="mt-3 text-[16px] text-body">
            {site.title} · {site.location} ·{" "}
            <a href={`mailto:${site.email}`} className="text-accent-strong no-underline hover:underline">
              {site.email}
            </a>
          </div>
        </div>
        {/* Drop the PDF at public/huzaifa-habib-resume.pdf to activate this. */}
        <a
          href="/huzaifa-habib-resume.pdf"
          download
          className="btn btn-secondary !px-6 !py-3.5 !text-sm print:hidden"
        >
          Download PDF
        </a>
      </div>

      {/* Summary */}
      <div className="border-t-2 border-fg pb-10 pt-7">
        <SectionLabel>Summary</SectionLabel>
        <p className="m-0 max-w-[66ch] text-[16px] leading-[1.7] text-body">
          Full-stack engineer (4+ years) turned AI engineer. Shipped production AI agents inside a PCI DSS-compliant fintech; built commerce, ERP, and payments systems on AWS. I specialize in making AI reliable enough for businesses to trust with real customers: grounded retrieval, source citation, graceful escalation.
        </p>
      </div>

      {/* Experience */}
      <div className="border-t-2 border-fg pb-4 pt-7">
        <SectionLabel>Selected work</SectionLabel>
        {SELECTED_WORK.map((w) => (
          <div key={w.title} className="border-t border-line py-6">
            <div className="mb-2 font-display text-[19px] font-bold tracking-[-0.01em]">
              {w.title}
            </div>
            <div className="relative mb-3 pl-4 text-[14.5px] leading-[1.65] text-body">
              <span className="absolute left-0 text-muted">—</span>
              {w.outcome}
            </div>
            <div className="font-mono text-[12.5px] text-accent-strong">{w.stack}</div>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div className="border-t-2 border-fg pb-10 pt-7">
        <SectionLabel>Skills</SectionLabel>
        <div className="grid grid-cols-1 gap-5 nav:grid-cols-2">
          {SKILLS.map((s) => (
            <div key={s.group}>
              <div className="mb-2.5 font-display text-[15px] font-bold">{s.group}</div>
              <div className="font-mono text-[13px] leading-[1.9] text-body">{s.items}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="border-t-2 border-fg pb-10 pt-7">
        <SectionLabel>Education</SectionLabel>
        {EDUCATION.map((e) => (
          <div key={e.title} className="grid grid-cols-1 gap-6 py-2 nav:grid-cols-[150px_1fr]">
            <div className="font-mono text-xs text-muted">{e.period}</div>
            <div>
              <div className="font-display text-[17px] font-bold tracking-[-0.01em]">{e.title}</div>
              <div className="mt-1 text-[14px] text-body">{e.org}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="border-t-2 border-fg pt-7">
        <SectionLabel>Certifications</SectionLabel>
        <ul className="m-0 list-none p-0">
          {CERTS.map((c) => (
            <li key={c} className="relative mb-2 pl-4 text-[14.5px] leading-[1.65] text-body">
              <span className="absolute left-0 text-muted">—</span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
