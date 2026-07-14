/**
 * Work — shared types and constants (no filesystem access, safe to import from
 * client components). The actual content lives in `src/content/work/*.mdx` and
 * is read by `work.server.ts`.
 */
export type Category = "AI" | "Full-Stack" | "Cloud";

export const CATEGORIES: Array<"All" | Category> = ["All", "AI", "Full-Stack", "Cloud"];

/** One project as shown in the /work index. */
export type ProjectMeta = {
  slug: string;
  title: string;
  category: Category;
  tag: string;
  outcome: string;
  stack: string[];
  order: number;
  /** True when the file has a case-study body → gets a /work/[slug] page. */
  hasCaseStudy: boolean;
};

export type CaseStudySection = { title: string; body: string };

export type CaseStudy = ProjectMeta & {
  eyebrow: string;
  intro: string;
  sections: CaseStudySection[];
};
