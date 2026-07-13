import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain-English writing about shipping AI that works — for business owners deciding whether to trust AI with their customers. No jargon, no hype.",
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/feed.xml" },
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="container-site pb-12 pt-[88px]">
        <div className="eyebrow mb-6">Writing</div>
        <h1 className="mb-7 max-w-[14ch] font-display text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          Plain English about AI that <span className="text-muted">works.</span>
        </h1>
        <p className="max-w-[52ch] text-[17px] leading-relaxed text-body">
          For business owners deciding whether to trust AI with their customers — no jargon, no hype.
        </p>
      </section>

      <section className="container-site pb-24 pt-6">
        {posts.map((post) => {
          const meta = post.draft ? "Draft" : `${formatDate(post.date)} · ${post.readingMinutes} min`;
          const inner = (
            <>
              <div className="font-mono text-xs text-muted">{meta}</div>
              <div>
                <div className="mb-2.5 font-display text-[clamp(22px,2.8vw,32px)] font-bold leading-[1.15] tracking-[-0.015em]">
                  {post.title}
                </div>
                <div className="max-w-[60ch] text-[15px] leading-snug text-body">
                  {post.description}
                </div>
              </div>
            </>
          );
          const cols =
            "grid grid-cols-1 items-baseline gap-6 border-t border-line py-9 nav:grid-cols-[200px_1fr]";

          return post.draft ? (
            <div key={post.slug} className={cols}>
              {inner}
            </div>
          ) : (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`${cols} text-fg no-underline transition-all hover:bg-[var(--accent-tint)] hover:pl-4`}
            >
              {inner}
            </Link>
          );
        })}
        <div className="border-t border-line" />
        <div className="mt-6 font-mono text-xs text-muted">
          More coming — one honest post at a time, not a content farm.
        </div>
      </section>
    </>
  );
}
