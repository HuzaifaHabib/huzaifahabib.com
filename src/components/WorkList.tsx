"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, type Category, type ProjectMeta } from "@/lib/work";

/** Filterable project rows (client — filter state). Rows with a case study link
 *  to their detail page; the rest render as static, listed-only rows. */
export function WorkList({ projects }: { projects: ProjectMeta[] }) {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap gap-2.5">
        {CATEGORIES.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={active}
              className={`min-h-11 rounded-sm border px-5 py-[11px] font-mono text-[13px] transition-colors ${
                active
                  ? "border-fg bg-fg text-bg"
                  : "border-line bg-transparent text-body hover:border-fg"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="mt-12">
        {shown.map((p) => {
          const inner = (
            <>
              <div
                className="font-mono text-[11px] uppercase tracking-[0.1em]"
                style={{ color: p.category === "AI" && p.hasCaseStudy ? "var(--accent)" : "var(--muted)" }}
              >
                {p.tag}
              </div>
              <div>
                <div className="mb-2 font-display text-[clamp(20px,2.4vw,28px)] font-bold tracking-[-0.015em]">
                  {p.title}
                </div>
                <div className="max-w-[56ch] text-[15px] leading-snug text-body">{p.outcome}</div>
                {p.hasCaseStudy && (
                  <div className="mt-3 text-sm font-semibold text-accent-strong">Read case study →</div>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 nav:justify-end">
                {p.stack.map((chip) => (
                  <span key={chip} className="chip whitespace-nowrap !text-[11.5px] !px-2.5 !py-[5px]">
                    {chip}
                  </span>
                ))}
              </div>
            </>
          );

          const cols = "grid grid-cols-1 items-baseline gap-6 border-t border-line py-[34px] nav:grid-cols-[180px_1fr_260px]";

          return p.hasCaseStudy ? (
            <Link
              key={p.slug}
              href={`/work/${p.slug}`}
              className={`${cols} text-fg no-underline transition-all hover:bg-[var(--accent-tint)] hover:pl-4`}
            >
              {inner}
            </Link>
          ) : (
            <div key={p.slug} className={`${cols} cursor-default`}>
              {inner}
            </div>
          );
        })}
        <div className="border-t border-line" />
      </div>
    </>
  );
}
