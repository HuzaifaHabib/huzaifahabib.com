#!/usr/bin/env node
// Scaffold a new blog post. Usage: npm run new:post -- "My post title"
import { writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
  console.error('Usage: npm run new:post -- "My post title"');
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "");

const dir = join(process.cwd(), "src", "content", "blog");
mkdirSync(dir, { recursive: true });
const file = join(dir, `${slug}.mdx`);
if (existsSync(file)) {
  console.error(`Already exists: ${file}`);
  process.exit(1);
}

const date = new Date().toISOString().slice(0, 10);
const template = `---
title: "${title.replace(/"/g, '\\"')}"
description: ""
date: "${date}"
tags: []
draft: true
---

Write your post here. Set \`draft: false\` when it's ready to publish.
`;

writeFileSync(file, template);
console.log(`✓ Created src/content/blog/${slug}.mdx (draft)`);
console.log(`  Images → public/blog/${slug}/…  referenced as /blog/${slug}/name.png`);
