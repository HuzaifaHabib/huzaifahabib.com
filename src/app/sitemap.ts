import type { MetadataRoute } from "next";
import { getPublishedPosts } from "@/lib/blog";
import { getCaseStudySlugs } from "@/lib/work.server";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/ai-support-assistant",
    "/work",
    "/services",
    "/about",
    "/blog",
    "/contact",
    "/resume",
    "/uses",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "" || path === "/ai-support-assistant" ? 1 : 0.7,
  }));

  const caseStudyRoutes = getCaseStudySlugs().map((slug) => ({
    url: `${site.url}/work/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const postRoutes = getPublishedPosts().map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...routes, ...caseStudyRoutes, ...postRoutes];
}
