import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="bg-ink text-on-ink">
      <div className="container-site flex min-h-[70vh] flex-col justify-center py-[120px]">
        <div className="mb-7 font-mono text-[13px] uppercase tracking-eyebrow text-on-ink-dim">
          404 — Page not found
        </div>
        <h1 className="mb-8 max-w-[16ch] font-display text-[clamp(44px,8vw,110px)] font-extrabold leading-[0.95] tracking-[-0.035em]">
          That page didn&rsquo;t <span className="text-accent-bright">ship.</span>
        </h1>
        <p className="mb-11 max-w-[46ch] text-[17px] leading-relaxed text-on-ink-muted">
          The link may be broken or the page may have moved. Let&rsquo;s get you back to solid ground.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href={site.cta.href} className="btn btn-on-ink">
            {site.cta.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
