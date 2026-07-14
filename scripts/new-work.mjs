#!/usr/bin/env node
// Scaffold a new work sample / case study. Usage: npm run new:work -- "Project title"
import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Usage: npm run new:work -- "Project title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const dir = join(process.cwd(), "src", "content", "work");
mkdirSync(dir, { recursive: true });
const file = join(dir, `${slug}.mdx`);
if (existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

// Body is pre-filled with the case-study structure. Leave it to get a full
// /work/[slug] page; delete everything below the frontmatter for a listed-only
// sample (no detail page).
const template = `---
title: "${title.replace(/"/g, '\\"')}"
category: "AI"            # AI | Full-Stack | Cloud
tag: "AI · production"
outcome: "One-line outcome shown on the /work index."
stack: ["Tool", "Tool", "Tool"]
order: 0                  # lower = earlier in the list
eyebrow: "Case study"
intro: "A sentence or two of context shown under the title on the detail page."
---

## The problem


## What I built


## How it works


## The outcome


## What I'd do next

`;

writeFileSync(file, template);
console.log(`✓ Created src/content/work/${slug}.mdx`);
console.log(`  Full case study: keep the ## sections. Listed-only: delete them.`);
console.log(`  Images → public/work/${slug}/…  referenced as /work/${slug}/name.png`);
