import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { formatDate, getPost, getPublishedPosts } from "@/lib/blog";
import { markdownComponents } from "@/components/mdx";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      url: `${site.url}/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    keywords: post.tags.join(", "),
    mainEntityOfPage: `${site.url}/blog/${slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <article className="mx-auto max-w-[760px] px-8 pb-16 pt-[88px]">
        <Link href="/blog" className="font-mono text-xs text-muted no-underline hover:text-accent-strong">
          ← All writing
        </Link>
        <div className="my-8 mb-5 font-mono text-[12px] uppercase tracking-[0.1em] text-muted">
          {formatDate(post.date)} · {post.readingMinutes} min read
        </div>
        <h1 className="mb-6 font-display text-[clamp(34px,5vw,56px)] font-extrabold leading-[1.02] tracking-[-0.03em]">
          {post.title}
        </h1>
        <p className="mb-12 text-[19px] leading-relaxed text-body">{post.description}</p>

        <div className="[&>p:first-of-type]:text-fg">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {post.content}
          </ReactMarkdown>
        </div>

        {post.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="chip">
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>

      {/* Soft CTA */}
      <section className="mx-auto max-w-[760px] px-8 pb-24">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-fg pt-8">
          <div className="max-w-[26ch] font-display text-[20px] font-bold tracking-[-0.01em]">
            Running a store and tired of the same three questions?
          </div>
          <Link href="/ai-support-assistant" className="btn btn-primary !px-[26px] !py-[15px] !text-[15px]">
            See the AI Support Assistant →
          </Link>
        </div>
      </section>
    </>
  );
}
