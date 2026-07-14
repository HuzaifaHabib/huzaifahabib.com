import type { Metadata } from "next";
import Link from "next/link";
import { WorkList } from "@/components/WorkList";
import { getProjects } from "@/lib/work.server";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Production AI agents, PCI DSS-compliant fintech systems, and full-stack products — shipped, not just demoed. Selected work by Huzaifa Habib, AI engineer.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <section className="container-site pb-12 pt-[88px]">
        <div className="eyebrow mb-6">Work</div>
        <h1 className="mb-7 max-w-[13ch] font-display text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          Shipped, not just <span className="text-muted">demoed.</span>
        </h1>
        <p className="mb-12 max-w-[52ch] text-[17px] leading-relaxed text-body">
          Production AI agents, fintech systems, and full-stack products. Outcomes first, stack after.
        </p>
        <WorkList projects={getProjects()} />
      </section>

      <section className="bg-ink py-[110px] text-on-ink">
        <div className="container-site">
          <div className="mb-10 max-w-[15ch] font-display text-[clamp(36px,6vw,80px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
            Have something like this in mind?
          </div>
          <Link href={site.cta.href} className="btn btn-primary">
            {site.cta.label}
          </Link>
        </div>
      </section>
    </>
  );
}
