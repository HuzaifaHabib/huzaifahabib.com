import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Category, CaseStudy, CaseStudySection, ProjectMeta } from "./work";

/**
 * File-based work/portfolio. A project is an .mdx file in src/content/work with
 * frontmatter. If the file has a body (one or more `## Section` headings), it's
 * a full case study with a /work/[slug] page; otherwise it's a listed-only
 * sample. Adding either means dropping in a file — see `npm run new:work`.
 */
const WORK_DIR = path.join(process.cwd(), "src", "content", "work");

type RawProject = ProjectMeta & { eyebrow: string; intro: string; body: string };

function readAll(): RawProject[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  return fs
    .readdirSync(WORK_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(WORK_DIR, file), "utf8");
      const { data, content } = matter(raw);
      const body = content.trim();
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title ?? ""),
        category: (data.category as Category) ?? "AI",
        tag: String(data.tag ?? ""),
        outcome: String(data.outcome ?? ""),
        stack: Array.isArray(data.stack) ? data.stack.map(String) : [],
        order: Number.isFinite(data.order) ? Number(data.order) : 999,
        eyebrow: String(data.eyebrow ?? "Case study"),
        intro: String(data.intro ?? data.outcome ?? ""),
        body,
        hasCaseStudy: body.length > 0,
      };
    })
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

/** Split a case-study body into sections by `## ` headings. */
function parseSections(body: string): CaseStudySection[] {
  return body
    .split(/\n(?=## )/g)
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.startsWith("## "))
    .map((chunk) => {
      const nl = chunk.indexOf("\n");
      const heading = (nl === -1 ? chunk : chunk.slice(0, nl)).replace(/^##\s+/, "").trim();
      const rest = (nl === -1 ? "" : chunk.slice(nl + 1)).trim();
      return { title: heading, body: rest };
    })
    .filter((s) => s.title.length > 0);
}

export function getProjects(): ProjectMeta[] {
  return readAll().map(({ eyebrow: _e, intro: _i, body: _b, ...meta }) => meta);
}

export function getCaseStudySlugs(): string[] {
  return readAll()
    .filter((p) => p.hasCaseStudy)
    .map((p) => p.slug);
}

export function getCaseStudy(slug: string): CaseStudy | null {
  const p = readAll().find((x) => x.slug === slug);
  if (!p || !p.hasCaseStudy) return null;
  const { body, ...meta } = p;
  return { ...meta, sections: parseSections(body) };
}
