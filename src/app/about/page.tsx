import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Huzaifa Habib — a full-stack engineer of 4+ years across fintech, payments, and ERP who moved into AI. The interesting problem was never making a model talk; it's making it reliable enough for a business to trust with real customers.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  { title: "Honesty over hype", desc: "If AI is the wrong tool for your problem, I'll say so on the free call and save us both the project." },
  { title: "Production is the bar", desc: "A demo that works once is a demo. I build for the customer who asks the weird question at 3am." },
  { title: "Grounded, with receipts", desc: "Every AI system I ship cites its sources and escalates when unsure. No confident nonsense." },
  { title: "Fixed scope, weekly demos", desc: "You know what it costs before we start, and you see it working every week." },
];

const FACTS = [
  { label: "Experience", value: "4+ years production full-stack and cloud engineering; AI systems since 2023" },
  { label: "Industries", value: "Fintech (PCI DSS), payments, ERP, e-commerce, education" },
  { label: "AI stack", value: "LangChain, OpenAI Agents SDK, ChromaDB, Llama 3.3 / Groq, RAG pipelines" },
  { label: "Engineering stack", value: "Python, FastAPI, TypeScript, React, Next.js, Angular, Node, AWS, Docker, PostgreSQL" },
  { label: "Base", value: "Karachi, Pakistan (UTC+5) — overlap with EU mornings and US afternoons" },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  knowsAbout: ["Artificial Intelligence", "RAG", "LangChain", "Full-Stack Development", "AWS"],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Hero */}
      <section className="container-site grid items-end gap-14 pb-16 pt-[88px] nav:[grid-template-columns:1.2fr_0.8fr]">
        <div>
          <div className="eyebrow mb-6">About</div>
          <h1 className="mb-7 max-w-[14ch] font-display text-[clamp(40px,6.4vw,88px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
            The interesting problem was never making a model <span className="text-muted">talk.</span>
          </h1>
          <p className="max-w-[52ch] text-[17px] leading-[1.65] text-body">
            It&rsquo;s making it reliable enough for a business to trust with real customers. That&rsquo;s the standard I hold every system to — because I spent four years in industries where software failing meant money moving wrong.
          </p>
        </div>
        <div className="grid aspect-[4/5] w-full max-w-[320px] place-items-center justify-self-start rounded-card bg-[#e4dfd3] font-mono text-xs text-muted dark:bg-surface nav:justify-self-end">
          photo — placeholder
        </div>
      </section>

      {/* Story */}
      <section className="border-t border-line py-[88px]">
        <div className="container-site grid gap-12 nav:[grid-template-columns:220px_1fr]">
          <div className="eyebrow">§ 01 — The story</div>
          <div className="max-w-[64ch] text-[16.5px] leading-[1.75] text-body">
            <p className="mb-5">
              I started as a full-stack engineer building the systems businesses actually run on — fintech platforms handling real transactions, ERP consolidations, point-of-sale systems wired into accounting and payments. Four years of learning what &ldquo;production&rdquo; really means: compliance audits, data that can&rsquo;t be wrong, uptime people depend on.
            </p>
            <p className="mb-5">
              When LLMs arrived, I watched everyone build impressive demos that fell apart on contact with real customers. The gap was obvious: the AI world had plenty of prototypes and very few engineers who knew how to ship. So I brought the production discipline to the AI side — agents at Nexnology that chased overdue invoices inside a PCI DSS-compliant fintech, analytics agents turning transaction data into decisions.
            </p>
            <p className="m-0">
              Now I do it independently: AI systems for businesses that need them to actually work, from Karachi, for clients anywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-ink py-24 text-on-ink">
        <div className="container-site">
          <div className="mb-12 font-mono text-[12px] uppercase tracking-eyebrow text-on-ink-dim">
            § 02 — How I work
          </div>
          <div className="grid grid-cols-1 gap-0 nav:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="border-t border-ink-line py-8 pr-10">
                <div className="mb-3 font-display text-[clamp(20px,2.2vw,26px)] font-bold tracking-[-0.015em]">
                  {p.title}
                </div>
                <div className="max-w-[44ch] text-[15px] leading-[1.65] text-on-ink-muted">
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The record */}
      <section className="py-[88px]">
        <div className="container-site grid gap-12 nav:[grid-template-columns:220px_1fr]">
          <div className="eyebrow">§ 03 — The record</div>
          <div>
            {FACTS.map((f) => (
              <div
                key={f.label}
                className="grid grid-cols-1 items-baseline gap-6 border-b border-line py-5 nav:grid-cols-[180px_1fr]"
              >
                <div className="font-mono text-xs text-muted">{f.label}</div>
                <div className="text-[15.5px] leading-relaxed text-fg">{f.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-[120px] text-on-ink">
        <div className="container-site">
          <div className="mb-11 max-w-[15ch] font-display text-[clamp(36px,6.4vw,88px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            Let&rsquo;s talk about what you&rsquo;re building.
          </div>
          <Link href={site.cta.href} className="btn btn-primary">
            {site.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
