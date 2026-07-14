import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

/**
 * File-based blog. A post is just an .mdx file in src/content/blog with
 * frontmatter — adding one means dropping in a file, not editing code
 * (spec §10). Drafts (`draft: true`) are unpublished: they never appear on the
 * site — no index row, no detail page, no sitemap or RSS entry. The files stay
 * in the repo as works-in-progress until you flip `draft` to false.
 */
const BLOG_DIR = path.join(process.cwd(), "src", "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO
  tags: string[];
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { content: string };

function readAll(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? ""),
        description: String(data.description ?? ""),
        date: String(data.date ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: Boolean(data.draft ?? false),
        readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
        content,
      };
    });
}

const byDateDesc = (a: PostMeta, b: PostMeta) =>
  (b.date || "").localeCompare(a.date || "");

/** Published posts only, newest first. Drafts are never surfaced publicly. */
export function getPublishedPosts(): PostMeta[] {
  return readAll()
    .filter((p) => !p.draft)
    .sort(byDateDesc)
    .map(({ content: _content, ...meta }) => meta);
}

/** A single published post by slug (drafts are treated as not found). */
export function getPost(slug: string): Post | null {
  const post = readAll().find((p) => p.slug === slug);
  if (!post || post.draft) return null;
  return post;
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}
