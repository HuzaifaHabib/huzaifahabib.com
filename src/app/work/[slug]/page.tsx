import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/work";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return {};
  return {
    title: study.title,
    description: study.intro,
    alternates: { canonical: `/work/${slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  return (
    <>
      {/* Header */}
      <section className="container-site pb-14 pt-[88px]">
        <Link href="/work" className="font-mono text-xs text-muted no-underline hover:text-accent">
          ← All work
        </Link>
        <div className="my-8 mb-6 font-mono text-[12px] uppercase tracking-eyebrow text-accent">
          {study.eyebrow}
        </div>
        <h1 className="mb-7 max-w-[15ch] font-display text-[clamp(40px,6.4vw,88px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          {study.title}
        </h1>
        <p className="mb-8 max-w-[56ch] text-[17px] leading-relaxed text-body">{study.intro}</p>
        <div className="flex flex-wrap gap-2">
          {study.stack.map((chip) => (
            <span key={chip} className="chip">
              {chip}
            </span>
          ))}
        </div>
      </section>

      {/* Demo video band */}
      <section className="bg-ink px-8 py-16">
        <div className="mx-auto max-w-[1100px]">
          <div className="grid aspect-video place-items-center gap-3 rounded-card border border-dashed border-ink-line bg-ink-3">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-accent text-[22px] text-white" aria-hidden="true">
              ▶
            </div>
            <div className="px-6 text-center font-mono text-xs text-on-ink-faint">
              demo video placeholder — policy answer · order lookup · graceful &ldquo;I don&rsquo;t know&rdquo;
            </div>
          </div>
          <div className="mt-4 text-center font-mono text-xs text-on-ink-faint">
            Northwind Outfitters is a fictional store running on sample data.
          </div>
        </div>
      </section>

      {/* Strict structure */}
      <section className="container-site py-[88px]">
        {study.sections.map((s) => (
          <div
            key={s.num}
            className="grid grid-cols-1 gap-12 border-t border-line py-12 nav:grid-cols-[340px_1fr]"
          >
            <div>
              <div className="mb-3 font-display text-[48px] font-extrabold leading-none text-line">
                {s.num}
              </div>
              <div className="font-display text-[clamp(22px,2.6vw,30px)] font-bold tracking-[-0.015em]">
                {s.title}
              </div>
            </div>
            <div className="max-w-[64ch] text-[16px] leading-[1.7] text-body">
              {s.paras.map((para, i) => (
                <p key={i} className="mb-4 last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
        <div className="border-t border-line" />
      </section>

      {/* Handoff to landing */}
      <section className="bg-accent py-24 text-white">
        <div className="container-site flex flex-wrap items-end justify-between gap-10">
          <div>
            <div className="mb-5 font-mono text-[12px] uppercase tracking-eyebrow text-on-accent-muted">
              Run an online store?
            </div>
            <div className="max-w-[16ch] font-display text-[clamp(30px,4.6vw,56px)] font-extrabold leading-none tracking-[-0.025em]">
              This is the assistant I&rsquo;d build on your real policies.
            </div>
          </div>
          <Link href="/ai-support-assistant" className="btn btn-paper whitespace-nowrap">
            See the AI Support Assistant →
          </Link>
        </div>
      </section>
    </>
  );
}
