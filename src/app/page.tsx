import Link from "next/link";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { site } from "@/lib/site";

const SERVICES = [
  { num: "01", title: "AI Agents & Assistants", desc: "Systems that answer, decide, and take action — not just chat." },
  { num: "02", title: "AI Integration & Automation", desc: "Adding AI into a product that already exists and can't be rebuilt." },
  { num: "03", title: "Full-Stack Product Engineering", desc: "React, Next.js, Angular front ends on Python and Node back ends." },
];

const POSTS = [
  { title: "Why your AI chatbot keeps making things up (and how to stop it)", href: "/blog" },
  { title: "Prototype vs production: what actually breaks when you ship an AI agent", href: "/blog" },
  { title: "Chat over your docs: how RAG really works, in plain English", href: "/blog" },
];

const CAPABILITIES = [
  "AWS", "Python", "FastAPI", "LangChain", "React", "Next.js", "Angular",
  "TypeScript", "Docker", "PostgreSQL", "MongoDB", "ChromaDB",
  "OpenAI Agents SDK", "Stripe", "Shopify",
];

export default function HomePage() {
  return (
    <>
      {/* HERO — full-bleed ink, the loud moment */}
      <section className="bg-ink pb-[72px] text-on-ink">
        <div className="container-site pt-[88px]">
          <div className="mb-7 animate-heroRise font-mono text-[13px] uppercase tracking-eyebrow text-on-ink-dim">
            {site.title} — Karachi → worldwide
          </div>
          <h1 className="mb-9 max-w-[12ch] animate-heroRise font-display text-[clamp(52px,9.5vw,136px)] font-extrabold leading-[0.95] tracking-[-0.035em] [animation-delay:0.08s]">
            I build AI systems that actually <span className="text-accent-bright">ship.</span>
          </h1>
          <div className="flex animate-heroRise flex-wrap items-end justify-between gap-8 [animation-delay:0.16s]">
            <p className="m-0 max-w-[42ch] text-[17px] leading-relaxed text-on-ink-muted">
              Agents, assistants, and automations — backed by 4+ years of production full-stack and cloud engineering.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href={site.cta.href} className="btn btn-primary">
                {site.cta.label}
              </Link>
              <Link href="/work" className="btn btn-on-ink">
                See my work
              </Link>
            </div>
          </div>
        </div>

        {/* Signature #1 — the living system */}
        <div className="container-site mt-[72px] animate-heroRise [animation-delay:0.28s]">
          <ArchitectureDiagram />
        </div>
      </section>

      {/* THESIS — tall, airy, one idea */}
      <section className="border-t border-line py-[140px]">
        <div className="container-site grid gap-12 nav:[grid-template-columns:220px_1fr]">
          <div className="eyebrow">§ 01 — The thesis</div>
          <p className="m-0 max-w-[22ch] font-display text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.12] tracking-[-0.02em]">
            Anyone can prototype an AI demo. I&rsquo;ve shipped AI agents into a{" "}
            <span className="border-b-[3px] border-accent">PCI DSS-compliant fintech.</span>
          </p>
        </div>
      </section>

      {/* WHAT I BUILD — dense numbered rows */}
      <section className="border-t border-line pb-[88px] pt-[72px]">
        <div className="container-site">
          <div className="eyebrow mb-12">§ 02 — What I build</div>
          {SERVICES.map((svc) => (
            <Link
              key={svc.num}
              href="/services"
              className="grid grid-cols-[64px_1fr] items-baseline gap-6 border-t border-line py-9 text-fg no-underline transition-all hover:bg-[var(--accent-tint)] hover:pl-4 nav:grid-cols-[120px_1.2fr_1fr]"
            >
              <div className="font-display text-[clamp(40px,5vw,64px)] font-extrabold leading-none text-line">
                {svc.num}
              </div>
              <div className="font-display text-[clamp(22px,2.8vw,32px)] font-bold tracking-[-0.015em]">
                {svc.title}
              </div>
              <div className="col-start-2 max-w-[38ch] text-[15px] leading-snug text-body nav:col-auto">
                {svc.desc}
              </div>
            </Link>
          ))}
          <div className="border-t border-line" />
        </div>
      </section>

      {/* FEATURED WORK — asymmetric */}
      <section className="border-t border-line pb-[88px] pt-[72px]">
        <div className="container-site">
          <div className="eyebrow mb-12">§ 03 — Featured work</div>
          <div className="grid gap-5 nav:[grid-template-columns:1.35fr_1fr]">
            {/* Big card — Northwind (spans two rows on desktop) */}
            <Link
              href="/work/northwind"
              className="flex min-h-[420px] flex-col justify-between rounded-card bg-ink p-10 text-on-ink no-underline transition-all hover:-translate-y-1 hover:shadow-lift nav:row-span-2"
            >
              <div>
                <div className="mb-5 font-mono text-[11px] uppercase tracking-[0.1em] text-on-ink-dim">
                  Demo · sample data · fictional store
                </div>
                <div className="mb-4 max-w-[14ch] font-display text-[clamp(28px,3.4vw,44px)] font-extrabold leading-[1.05] tracking-[-0.02em]">
                  AI Support Assistant — Northwind Outfitters
                </div>
                <div className="max-w-[44ch] text-[15px] leading-relaxed text-on-ink-muted">
                  Answers customers from the store&rsquo;s own shipping, returns, and warranty policies. Shows the source under every answer. Escalates when it doesn&rsquo;t know.
                </div>
              </div>
              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="font-mono text-xs text-on-ink-faint">
                  LangChain · FastAPI · ChromaDB · Llama 3.3
                </div>
                <div className="text-sm font-semibold text-accent-bright">See it live →</div>
              </div>
            </Link>

            <Link
              href="/work"
              className="card card-hover [--tw-shadow:0_16px_48px_rgba(20,24,31,0.12)] p-8 text-fg no-underline"
            >
              <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                Production — fintech
              </div>
              <div className="mb-2.5 font-display text-[22px] font-bold tracking-[-0.015em]">
                AI Invoice &amp; Communications Agents
              </div>
              <div className="text-sm leading-snug text-body">
                Chased overdue invoices automatically so the finance team didn&rsquo;t have to. FastAPI + OpenAI Agents SDK, inside a PCI DSS-compliant platform.
              </div>
            </Link>

            <Link
              href="/work"
              className="card card-hover [--tw-shadow:0_16px_48px_rgba(20,24,31,0.12)] p-8 text-fg no-underline"
            >
              <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                Production — commerce
              </div>
              <div className="mb-2.5 font-display text-[22px] font-bold tracking-[-0.015em]">
                POS App with QuickBooks + Stripe
              </div>
              <div className="text-sm leading-snug text-body">
                Next.js point-of-sale wired into QuickBooks OAuth, inventory, and Stripe payments.
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* FUNNEL HANDOFF — the one loud accent */}
      <section className="bg-accent py-24 text-white">
        <div className="container-site flex flex-wrap items-end justify-between gap-10">
          <div>
            <div className="mb-5 font-mono text-[12px] uppercase tracking-eyebrow text-on-accent-muted">
              Run an online store?
            </div>
            <div className="max-w-[16ch] font-display text-[clamp(32px,5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
              I build AI support assistants that answer your customers instantly.
            </div>
          </div>
          <Link href="/ai-support-assistant" className="btn btn-paper whitespace-nowrap">
            See the AI Support Assistant →
          </Link>
        </div>
      </section>

      {/* CAPABILITY STRIP */}
      <section className="overflow-hidden border-y border-line py-[26px]">
        <div className="container-site whitespace-nowrap font-mono text-[13px] tracking-[0.04em] text-muted">
          {CAPABILITIES.join(" · ")}
        </div>
      </section>

      {/* WRITING — quiet list */}
      <section className="pb-[88px] pt-[72px]">
        <div className="container-site grid gap-12 nav:[grid-template-columns:220px_1fr]">
          <div className="eyebrow">§ 04 — Writing</div>
          <div>
            {POSTS.map((post) => (
              <Link
                key={post.title}
                href={post.href}
                className="block border-b border-line py-6 text-fg no-underline transition-all hover:pl-3"
              >
                <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                  Draft
                </div>
                <div className="font-display text-[clamp(18px,2vw,24px)] font-bold leading-tight tracking-[-0.01em]">
                  {post.title}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ink px-8 pb-[120px] pt-[130px] text-on-ink">
        <div className="container-site">
          <div className="mb-11 max-w-[14ch] font-display text-[clamp(40px,7vw,96px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            Let&rsquo;s talk about what you&rsquo;re building.
          </div>
          <Link href={site.cta.href} className="btn btn-primary !text-[17px]">
            {site.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
