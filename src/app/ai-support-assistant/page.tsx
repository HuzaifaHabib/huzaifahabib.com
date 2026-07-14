import type { Metadata } from "next";
import Link from "next/link";
import { ChatWidget } from "@/components/ChatWidget";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI Support Assistant for online stores",
  description:
    "An AI customer-support assistant trained on your store's own products and policies — answering instantly, 24/7, without making things up. A Shopify-friendly RAG chatbot built for e-commerce.",
  alternates: { canonical: "/ai-support-assistant" },
};

const PROBLEMS = [
  {
    num: "01",
    title: "Repetitive tickets eat your day",
    desc: "The same handful of questions, over and over, instead of the work that grows the store.",
  },
  {
    num: "02",
    title: "Customers wait hours",
    desc: "For answers that already exist on a policy page — they just couldn't find them in time.",
  },
  {
    num: "03",
    title: "“Where’s my order?” — endlessly",
    desc: "The #1 support ticket, asked again and again by different customers.",
  },
];

const STEPS = [
  { num: "01", title: "It learns your store", desc: "Products, shipping, returns, FAQs — your real content, not a generic script." },
  { num: "02", title: "It answers instantly", desc: "A chat widget on your existing site, live 24/7." },
  { num: "03", title: "It shows its sources", desc: "And escalates to a human the moment it isn't sure." },
];

const COMPARISON = [
  { label: "Who sets it up", plugin: "You do", custom: "Done for you" },
  { label: "Trained on your real data", plugin: "Generic", custom: "Specific to your store" },
  { label: "Makes things up", plugin: "Sometimes", custom: "Grounded, shows sources" },
  { label: "Live order data", plugin: "Limited", custom: "Yes" },
  { label: "Fits your workflow", plugin: "Rigid", custom: "Custom" },
  { label: "Who owns it", plugin: "Rent forever", custom: "Built for you" },
];

const PROOF = [
  {
    text: "Built AI agents that chased overdue invoices automatically, so a fintech's team didn't have to.",
    meta: "Production · FastAPI + OpenAI Agents SDK",
  },
  {
    text: "Built a Shopify appointment-scheduling plugin — real Shopify-ecosystem experience.",
    meta: "Production · React + Polaris UI",
    shopify: true,
  },
];

const STACK_CHIPS = ["LangChain", "FastAPI", "ChromaDB", "Llama 3.3", "Groq", "React", "AWS", "Shopify"];

export default function AiSupportAssistantPage() {
  return (
    <>
      {/* HERO — widget carries the weight */}
      <section className="container-site grid items-center gap-14 pb-[88px] pt-[72px] nav:[grid-template-columns:1.05fr_0.95fr]">
        <div className="animate-heroRise">
          <div className="mb-6 font-mono text-[13px] uppercase tracking-eyebrow text-accent-strong">
            AI Support Assistant for online stores
          </div>
          <h1 className="mb-6 max-w-[15ch] font-display text-[clamp(38px,5.4vw,68px)] font-extrabold leading-none tracking-[-0.03em]">
            Your customers keep asking the same three questions.{" "}
            <span className="text-muted">Your inbox knows it.</span>
          </h1>
          <p className="mb-9 max-w-[42ch] text-[17px] leading-relaxed text-body">
            An assistant trained on your store&rsquo;s own products and policies — answering instantly, 24/7, without making things up.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href={site.cta.href} className="btn btn-primary">
              {site.cta.label}
            </Link>
            <a href="#demo" className="text-[15px] font-semibold text-body no-underline hover:text-fg">
              Try it, right there →
            </a>
          </div>
        </div>

        {/* Signature #2 — the live widget */}
        <div id="demo" className="animate-heroRise justify-self-center [animation-delay:0.15s] nav:justify-self-end">
          <ChatWidget />
        </div>
      </section>

      {/* PROBLEM — numbered rows */}
      <section className="border-t border-line py-[88px]">
        <div className="container-site">
          <div className="eyebrow mb-10">§ 01 — The problem</div>
          <h2 className="mb-14 max-w-[18ch] font-display text-[clamp(30px,4.4vw,54px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
            The status quo costs more than it looks like.
          </h2>
          <div className="grid gap-0 nav:grid-cols-3">
            {PROBLEMS.map((p) => (
              <div key={p.num} className="border-t-2 border-fg pr-6 pt-7">
                <div className="mb-4 font-display text-[48px] font-extrabold leading-none text-line">
                  {p.num}
                </div>
                <div className="mb-2.5 font-display text-[21px] font-bold tracking-[-0.01em]">
                  {p.title}
                </div>
                <div className="max-w-[34ch] text-[15px] leading-relaxed text-body">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION — full-bleed ink */}
      <section className="bg-ink py-[110px] text-on-ink">
        <div className="container-site">
          <div className="mb-10 font-mono text-[12px] uppercase tracking-eyebrow text-on-ink-dim">
            § 02 — How it works
          </div>
          <div className="grid items-start gap-14 nav:[grid-template-columns:0.9fr_1.1fr]">
            <h2 className="m-0 max-w-[13ch] font-display text-[clamp(32px,4.6vw,58px)] font-extrabold leading-none tracking-[-0.025em]">
              Three steps. Plain English.
            </h2>
            <div className="flex flex-col">
              {STEPS.map((s, i) => (
                <div
                  key={s.num}
                  className={`flex gap-6 border-t border-ink-line py-7 ${
                    i === STEPS.length - 1 ? "border-b" : ""
                  }`}
                >
                  <div className="w-8 shrink-0 font-mono text-sm text-accent-bright">{s.num}</div>
                  <div>
                    <div className="mb-1.5 font-display text-[20px] font-bold">{s.title}</div>
                    <div className="max-w-[48ch] text-[15px] leading-relaxed text-on-ink-muted">
                      {s.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Demo callout */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-8 rounded-card border border-ink-line bg-ink-3 p-9">
            <div className="max-w-[52ch]">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.1em] text-on-ink-dim">
                Demo — Northwind Outfitters · sample data
              </div>
              <div className="mb-2.5 font-display text-[22px] font-bold tracking-[-0.01em]">
                A demo store I built to show exactly what yours would do.
              </div>
              <div className="text-sm leading-relaxed text-on-ink-muted">
                A policy question answered, an order-status lookup, and the assistant gracefully admitting when it doesn&rsquo;t know.
              </div>
            </div>
            <div className="grid h-[140px] w-[240px] shrink-0 place-items-center rounded-card border border-dashed border-ink-line bg-ink font-mono text-xs text-on-ink-faint">
              demo video / GIF
            </div>
          </div>
          <div className="mt-12">
            <Link href={site.cta.href} className="btn btn-primary">
              {site.cta.label}
            </Link>
          </div>
        </div>
      </section>

      {/* WHY NOT A PLUGIN */}
      <section className="py-[88px]">
        <div className="container-site">
          <div className="eyebrow mb-10">§ 03 — The honest comparison</div>
          <h2 className="mb-4 max-w-[18ch] font-display text-[clamp(30px,4.4vw,54px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
            &ldquo;Why not just use a plugin?&rdquo;
          </h2>
          <p className="mb-12 max-w-[56ch] text-[16px] text-body">
            A fair question. Off-the-shelf plugins suit some stores — here&rsquo;s the honest difference.
          </p>
          <div className="overflow-hidden rounded-card border border-line bg-surface">
            <div className="grid grid-cols-[1.3fr_1fr_1fr]">
              <div className="px-6 py-[18px]" />
              <div className="border-l border-surface-line px-6 py-[18px] font-display text-[15px] font-bold text-muted">
                Off-the-shelf plugin
              </div>
              <div className="border-l border-surface-line bg-ink px-6 py-[18px] font-display text-[15px] font-bold text-on-ink">
                Custom-built
              </div>
            </div>
            {COMPARISON.map((row) => (
              <div key={row.label} className="grid grid-cols-[1.3fr_1fr_1fr] border-t border-surface-line">
                <div className="px-6 py-4 text-sm text-body">{row.label}</div>
                <div className="border-l border-surface-line px-6 py-4 text-sm text-muted">
                  {row.plugin}
                </div>
                <div className="border-l border-surface-line bg-ink px-6 py-4 text-sm font-medium text-on-ink">
                  {row.custom}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="border-t border-line py-[88px]">
        <div className="container-site">
          <div className="eyebrow mb-10">§ 04 — Proof</div>
          <div className="grid items-start gap-14 nav:[grid-template-columns:0.9fr_1.1fr]">
            <h2 className="m-0 max-w-[13ch] font-display text-[clamp(30px,4.4vw,54px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
              This isn&rsquo;t a hobbyist project.
            </h2>
            <div className="flex flex-col">
              {PROOF.map((p) => (
                <div key={p.text} className="border-t border-line py-7">
                  <div className="mb-2.5 font-display text-[clamp(19px,2.2vw,24px)] font-bold leading-[1.35] tracking-[-0.01em]">
                    {p.text}
                  </div>
                  <div className="font-mono text-xs text-muted">{p.meta}</div>
                </div>
              ))}
              <div className="border-y border-line py-7">
                <div className="mb-2.5 font-display text-[clamp(19px,2.2vw,24px)] font-bold leading-[1.35] tracking-[-0.01em]">
                  Architected <span className="border-b-[3px] border-accent">PCI DSS-compliant</span> fintech systems handling real transactions.
                </div>
                <div className="font-mono text-xs text-muted">
                  The answer to &ldquo;can I trust you with my customer data?&rdquo;
                </div>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                {STACK_CHIPS.map((chip) => (
                  <span key={chip} className="chip">
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFER */}
      <section className="border-t border-line py-[88px]">
        <div className="container-site">
          <div className="eyebrow mb-10">§ 05 — The offer</div>
          <h2 className="mb-4 max-w-[20ch] font-display text-[clamp(30px,4.4vw,54px)] font-extrabold leading-[1.02] tracking-[-0.025em]">
            Start where it makes sense. Climb when it earns it.
          </h2>
          <p className="mb-14 max-w-[56ch] text-[16px] text-body">
            Most clients start at Starter and move up as the assistant proves itself.
          </p>

          <div className="mb-6 grid items-stretch gap-5 nav:grid-cols-3">
            {/* Starter */}
            <div className="card card-hover [--tw-shadow:0_16px_48px_rgba(20,24,31,0.1)] flex flex-col p-9">
              <div className="mb-1 font-display text-[24px] font-extrabold">Starter</div>
              <div className="mb-5 font-mono text-xs text-muted">Support Assistant · ~2 weeks</div>
              <div className="mb-6 flex-1 text-[14.5px] leading-relaxed text-body">
                Answers from your products, policies, FAQs. Embeddable widget. Sources shown, escalates when unsure.
              </div>
              <div className="mb-5 font-mono text-[13px] text-muted">
                Starting from <strong className="text-fg">[PRICE]</strong>
              </div>
              <Link href={site.cta.href} className="btn btn-secondary w-full">
                {site.cta.label}
              </Link>
            </div>

            {/* Connected — most popular */}
            <div className="relative flex flex-col rounded-card bg-ink p-9 text-on-ink shadow-lift">
              <div className="absolute -top-3 left-9 rounded-sm bg-accent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-on-accent">
                Most popular
              </div>
              <div className="mb-1 mt-1.5 font-display text-[24px] font-extrabold">Connected</div>
              <div className="mb-5 font-mono text-xs text-on-ink-dim">Live Store Integration</div>
              <div className="mb-6 flex-1 text-[14.5px] leading-relaxed text-on-ink-muted">
                Everything in Starter, plus live order-status and tracking lookups — the #1 question customers actually ask.
              </div>
              <div className="mb-5 font-mono text-[13px] text-on-ink-dim">
                Starting from <strong className="text-on-ink">[PRICE]</strong>
              </div>
              <Link href={site.cta.href} className="btn btn-primary w-full">
                {site.cta.label}
              </Link>
            </div>

            {/* Automated */}
            <div className="card card-hover [--tw-shadow:0_16px_48px_rgba(20,24,31,0.1)] flex flex-col p-9">
              <div className="mb-1 font-display text-[24px] font-extrabold">Automated</div>
              <div className="mb-5 font-mono text-xs text-muted">Agent &amp; Workflows</div>
              <div className="mb-6 flex-1 text-[14.5px] leading-relaxed text-body">
                Everything in Connected, plus it takes action: initiates returns, sends proactive updates, syncs with CRM/helpdesk.
              </div>
              <div className="mb-5 font-mono text-[13px] text-muted">Request a quote</div>
              <Link href={site.cta.href} className="btn btn-secondary w-full">
                {site.cta.label}
              </Link>
            </div>
          </div>
          <div className="font-mono text-[13px] text-muted">
            + Ongoing care — a monthly retainer keeps the knowledge base current and monitors accuracy.
          </div>
        </div>
      </section>

      {/* RISK REVERSAL — the loud accent moment */}
      <section className="bg-accent py-[110px] text-on-accent">
        <div className="container-site">
          <div className="mb-7 font-mono text-[12px] uppercase tracking-eyebrow text-on-accent-muted">
            Try before you pay
          </div>
          <div className="mb-7 max-w-[20ch] font-display text-[clamp(32px,5.4vw,68px)] font-extrabold leading-none tracking-[-0.03em]">
            Send me your store URL. I&rsquo;ll build a working assistant on your actual policies — free, before you pay anything.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link href={site.cta.href} className="btn btn-paper">
              Send my store URL
            </Link>
            <div className="text-sm text-on-accent-muted">
              Ready in about 10 minutes of rework. Almost no one else offers this.
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-[88px]">
        <div className="container-site grid items-center gap-12 nav:[grid-template-columns:300px_1fr]">
          <div className="grid aspect-square w-full max-w-[260px] place-items-center rounded-card bg-[#e4dfd3] font-mono text-xs text-muted dark:bg-surface">
            photo — placeholder
          </div>
          <div>
            <div className="eyebrow mb-5">§ 06 — The human behind it</div>
            <div className="mb-4 font-display text-[clamp(24px,3vw,34px)] font-extrabold tracking-[-0.02em]">
              {site.name}
            </div>
            <p className="mb-3.5 max-w-[56ch] text-[16px] leading-relaxed text-body">
              Full-stack engineer for 4+ years across fintech, payments, and ERP — now building AI systems. The interesting problem was never making a model talk. It&rsquo;s making it reliable enough for a business to trust with real customers.
            </p>
            <p className="m-0 text-[15px] text-muted">
              Karachi, Pakistan — working with store owners internationally.
            </p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ink py-[120px] text-on-ink">
        <div className="container-site">
          <div className="mb-11 max-w-[15ch] font-display text-[clamp(36px,6.4vw,88px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            Get your customers real answers, instantly.
          </div>
          <div className="mb-6 flex flex-wrap gap-4">
            <Link href={site.cta.href} className="btn btn-primary">
              {site.cta.label}
            </Link>
            <Link href={site.cta.href} className="btn btn-on-ink">
              Or just send your store URL
            </Link>
          </div>
          <div className="text-sm text-on-ink-dim">
            No pitch, no obligation — I&rsquo;ll tell you honestly if this isn&rsquo;t a fit for your store.
          </div>
        </div>
      </section>
    </>
  );
}
