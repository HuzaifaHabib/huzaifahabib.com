# huzaifahabib.com

Personal brand site + AI support-assistant conversion funnel for **Huzaifa Habib —
AI Engineer & Full-Stack Developer**. Built from `huzaifa-website-build-spec.md` and
the Claude Design system (project *huzaifahabib.com*).

- **Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS
- **Design tokens:** CSS variables in `src/app/globals.css`, mapped in `tailwind.config.ts`
- **Fonts:** Bricolage Grotesque (display) · IBM Plex Sans (body) · IBM Plex Mono (annotations)

## Status — all core routes built

- Design system: tokens (light + derived dark), type scale, buttons, chips, cards, forms
- Shared `SiteHeader` (sticky ink nav + mobile menu + active state + theme toggle) and `SiteFooter`
- Persisted light/dark theme with no-flash inline script
- **`/`** Home — signature element #1, the animated "living system" architecture diagram
- **`/ai-support-assistant`** — the conversion funnel, signature element #2, the live (scripted) chat widget
- **`/work`** (filterable) + **`/work/[slug]`** case study (Northwind)
- **`/services`**, **`/about`** (Person JSON-LD)
- **`/blog`** + **`/blog/[slug]`** — file-based Markdown posts, one published + draft stubs
- **`/contact`** (form → `/api/contact`), **`/resume`**, **`/uses`**, on-brand `404`
- SEO: `sitemap.xml`, `robots.txt`, RSS `feed.xml`, default OG image, per-page metadata + JSON-LD

Deferred: per-post OG images, testimonial section (built hidden until real ones exist),
analytics wiring, a real RAG backend for the Northwind widget, Lighthouse pass.

> **Two spec-vs-design notes (spec §9 asks these be flagged, not silently resolved):**
> - **Dark mode** is *derived* — the Claude Design phase shipped light-mode tokens only.
>   Kept quiet and ink-forward per spec §8; revisit once design ships official dark values.
> - **Blog:** the design authored the "hallucination" post as *published*; spec §6 says ship
>   draft stubs. Since that post is genuine, honest content, it's published and the rest are
>   clearly-marked drafts. **Résumé** uses the verified §4 facts (the design had placeholder
>   education/dates).

## Adding content

Both blog posts and work samples are Markdown files with frontmatter — add one by
dropping in a file, then commit and push (Vercel redeploys automatically). Use the
generators so you never hand-write frontmatter:

```bash
npm run new:post -- "Why your AI keeps hallucinating"   # → src/content/blog/<slug>.mdx
npm run new:work -- "Realtime inventory sync"           # → src/content/work/<slug>.mdx
```

- **Blog post** (`src/content/blog/*.mdx`) — frontmatter: `title`, `description`,
  `date` (ISO), `tags` (array), `draft` (bool). New posts start as `draft: true`
  (unpublished — never shown on the site); flip to `false` to publish. Reading time is
  computed automatically.
- **Work sample / case study** (`src/content/work/*.mdx`) — frontmatter: `title`,
  `category` (`AI` | `Full-Stack` | `Cloud`), `tag`, `outcome`, `stack` (array),
  `order` (lower = earlier), plus `eyebrow` + `intro` for the detail page. **If the file
  has a body** (the `## Section` headings from the template), it becomes a full
  `/work/[slug]` case study; **delete the body** for a listed-only sample (no detail page).
- **Images:** drop into `public/blog/<slug>/` or `public/work/<slug>/` and reference them
  as `/blog/<slug>/name.png`.

This is a plain file layout on purpose: a git-based CMS UI (e.g. Keystatic) can be added
later over the exact same `src/content/**` files with no migration.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

Requires Node 18.18+ (developed on Node 20).

## Deploy (Vercel)

The project is Vercel-ready — no custom config needed. Import the repo in Vercel and
deploy; set the environment variables below in the Vercel dashboard.

## Environment variables

Copy `.env.example` → `.env.local`. All are optional for rendering:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_CALENDLY_URL` | Scheduling link behind the "Book a free 20-minute call" CTA |
| `CONTACT_FORM_ENDPOINT` | `/contact` form submission endpoint (Formspree/Resend) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` / `NEXT_PUBLIC_GA_ID` | Analytics |
| `NEXT_PUBLIC_ASSISTANT_API_URL` | Real RAG backend for the Northwind widget (blank = scripted demo) |

## Where things live / editing points

- **Design tokens (colours, fonts, radii, shadows):** `src/app/globals.css` + `tailwind.config.ts`
- **Site identity, nav, the single CTA:** `src/lib/site.ts`
- **Landing-page prices:** `[PRICE]` placeholders in `src/app/ai-support-assistant/page.tsx` (Offer section)
- **Chat widget demo content:** `QA_LIST` in `src/components/ChatWidget.tsx`
- **Architecture diagram nodes/status:** `src/components/ArchitectureDiagram.tsx`
- **Résumé PDF / demo video / GIF:** drop into `public/` and wire the placeholders when those pages land

## Content & honesty rules

Only the verified facts in the build spec (§4) may be stated. No fake testimonials, no
invented metrics — the only permitted metric is the 50% email response-time improvement.
The Northwind assistant is always labelled a demo on sample data for a fictional store.
