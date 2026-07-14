import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI agents and assistants, AI integration and automation, and full-stack product engineering — built to production standards. Every engagement starts with a free 20-minute call.",
  alternates: { canonical: "/services" },
};

const PROCESS = [
  { num: "01", title: "Free 20-minute call", desc: "You describe the problem. I tell you honestly if it's worth building — and if it isn't, I say so." },
  { num: "02", title: "Fixed-scope proposal", desc: "What gets built, what it costs, when it ships. No hourly meter running." },
  { num: "03", title: "Build, with weekly demos", desc: "You see working software every week, not a big reveal at the end." },
  { num: "04", title: "Ship + care", desc: "Deployed to your infrastructure, documented, with optional ongoing care." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="container-site pb-16 pt-[88px]">
        <div className="eyebrow mb-6">Services</div>
        <h1 className="mb-7 max-w-[14ch] font-display text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          Three ways I can <span className="text-accent-strong">help.</span>
        </h1>
        <p className="max-w-[52ch] text-[17px] leading-relaxed text-body">
          Every engagement starts the same way: a free 20-minute call where I tell you honestly whether this is worth building.
        </p>
      </section>

      {/* Service 01 — AI flagship (ink) */}
      <section className="bg-ink py-24 text-on-ink">
        <div className="container-site grid items-start gap-14 nav:[grid-template-columns:0.9fr_1.1fr]">
          <div>
            <div className="font-display text-[clamp(56px,8vw,120px)] font-extrabold leading-none text-ink-line">
              01
            </div>
            <div className="mt-4 font-display text-[clamp(28px,3.8vw,48px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
              AI Agents &amp; Assistants
            </div>
            <div className="mt-4 font-mono text-[12px] uppercase tracking-[0.08em] text-accent-bright">
              The flagship
            </div>
          </div>
          <div>
            <p className="mb-7 max-w-[58ch] text-[16px] leading-[1.7] text-on-ink-muted">
              Customer support assistants trained on your real content. Agents that don&rsquo;t just answer — they act: look up orders, initiate returns, chase invoices, sync your tools. Grounded in your data so they don&rsquo;t make things up, with a human handoff the moment confidence drops.
            </p>
            <div className="flex flex-col">
              <div className="flex gap-5 border-t border-ink-line py-[18px] text-[15px]">
                <span className="w-6 shrink-0 font-mono text-[13px] text-accent-bright">→</span>
                <span className="text-on-ink">
                  Support assistants for stores and SaaS —{" "}
                  <Link href="/ai-support-assistant" className="text-accent-bright">
                    productized for e-commerce here
                  </Link>
                </span>
              </div>
              <div className="flex gap-5 border-t border-ink-line py-[18px] text-[15px]">
                <span className="w-6 shrink-0 font-mono text-[13px] text-accent-bright">→</span>
                <span className="text-on-ink">Action-taking agents — invoices, comms, workflows</span>
              </div>
              <div className="flex gap-5 border-y border-ink-line py-[18px] text-[15px]">
                <span className="w-6 shrink-0 font-mono text-[13px] text-accent-bright">→</span>
                <span className="text-on-ink">Chat-over-your-docs (RAG) for internal knowledge</span>
              </div>
            </div>
            <div className="mt-6 font-mono text-xs text-on-ink-faint">
              Proof: production agents in a PCI DSS-compliant fintech · Northwind demo
            </div>
          </div>
        </div>
      </section>

      {/* Services 02 + 03 (paper) */}
      <section className="container-site py-[88px]">
        <div className="grid items-start gap-14 border-b border-line pb-16 nav:[grid-template-columns:0.9fr_1.1fr]">
          <div>
            <div className="font-display text-[clamp(56px,8vw,120px)] font-extrabold leading-none text-line">
              02
            </div>
            <div className="mt-4 font-display text-[clamp(26px,3.4vw,42px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
              AI Integration &amp; Automation
            </div>
          </div>
          <div>
            <p className="mb-6 max-w-[58ch] text-[16px] leading-[1.7] text-body">
              You have a product that already works and can&rsquo;t be rebuilt. I add the AI layer: document processing, smart search, automated comms, data-sync between the tools you already run — without disturbing what&rsquo;s live.
            </p>
            <div className="font-mono text-xs text-muted">
              Proof: CRM sync (Pipedrive ↔ ActiveCampaign) · AWS email service, −50% response time
            </div>
          </div>
        </div>
        <div className="grid items-start gap-14 pt-16 nav:[grid-template-columns:0.9fr_1.1fr]">
          <div>
            <div className="font-display text-[clamp(56px,8vw,120px)] font-extrabold leading-none text-line">
              03
            </div>
            <div className="mt-4 font-display text-[clamp(26px,3.4vw,42px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
              Full-Stack Product Engineering
            </div>
          </div>
          <div>
            <p className="mb-6 max-w-[58ch] text-[16px] leading-[1.7] text-body">
              The foundation under everything: React, Next.js, and Angular front ends on Python and Node back ends, deployed on AWS. Payments, OAuth, real-time — the unglamorous parts done properly.
            </p>
            <div className="font-mono text-xs text-muted">
              Proof: POS with QuickBooks + Stripe · Shopify plugin · PCI DSS fintech architecture
            </div>
          </div>
        </div>
      </section>

      {/* How working together works */}
      <section className="border-t border-line py-[88px]">
        <div className="container-site">
          <div className="eyebrow mb-12">How working together works</div>
          <div className="grid grid-cols-1 gap-x-0 gap-y-10 nav:grid-cols-4">
            {PROCESS.map((p) => (
              <div key={p.num} className="border-t-2 border-fg pr-8 pt-7">
                <div className="mb-3.5 font-display text-[44px] font-extrabold leading-none text-line">
                  {p.num}
                </div>
                <div className="mb-2 font-display text-[19px] font-bold tracking-[-0.01em]">
                  {p.title}
                </div>
                <div className="text-[14.5px] leading-relaxed text-body">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-[120px] text-on-ink">
        <div className="container-site">
          <div className="mb-11 max-w-[15ch] font-display text-[clamp(36px,6.4vw,88px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            Not sure which one you need?
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={site.cta.href} className="btn btn-primary">
              {site.cta.label}
            </Link>
            <div className="text-sm text-on-ink-dim">That&rsquo;s what the call is for.</div>
          </div>
        </div>
      </section>
    </>
  );
}
