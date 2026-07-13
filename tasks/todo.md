# Build Plan — huzaifahabib.com (Pass 1: Foundation + Home + Landing)

Source of truth: `huzaifa-website-build-spec.md` (structure/copy/facts/honesty) + Claude
Design project `huzaifahabib.com` (all visual decisions). Where they disagree on *looks*,
design wins; on *claims/funnel*, spec wins — flag conflicts.

Decisions locked with the user:
- Scope this pass: project foundation + `/` Home + `/ai-support-assistant`.
- Signature elements: **front-end simulation** (scripted chat widget, CSS-animated diagram).
- Repo: git now, Vercel-ready config + `.env.example`. No push/deploy without asking.
- Stack (spec §10): Next.js App Router + TS + Tailwind + MDX (MDX deferred to blog pass).
- Dark mode: persisted toggle required by spec. Design only ships light tokens → I derive
  a dark palette and **flag** it (design phase didn't deliver dark values).

## Foundation
- [ ] Scaffold Next.js 15 + TS + Tailwind v3 (manual, no interactive create-next-app)
- [ ] Fonts via next/font: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono
- [ ] Design tokens → CSS vars (light + derived dark) in globals.css; map into tailwind.config.ts
- [ ] Base component classes (eyebrow, btn-primary/secondary/paper/ghost, chip, card, container)
- [ ] Keyframes (nodeLight, packetMove, heroRise, typingBounce, msgIn, statusBlink), reduced-motion
- [ ] `ThemeToggle` + no-flash inline theme script, localStorage persist
- [ ] `SiteHeader` (sticky ink nav, desktop + mobile menu, theme toggle)
- [ ] `SiteFooter` (consistent across every page)
- [ ] `layout.tsx` — fonts, metadata defaults, skip-to-content link, header/footer
- [ ] On-brand `not-found.tsx` (404 → home)

## Signature elements (client components)
- [ ] `ArchitectureDiagram` — prototype lane + production pipeline nodes lighting in sequence, status ticker
- [ ] `ChatWidget` — scripted typewriter demo: 3 clickable Qs, typing, answer, source disclosure, escalation, reset; labelled demo/sample data

## Pages
- [ ] `/` Home — hero + living-system diagram, thesis band, what-I-build rows, featured work, funnel handoff band, capability strip, writing list, final CTA
- [ ] `/ai-support-assistant` — hero + live widget, problem, solution+demo, why-not-a-plugin table, proof, offer tiers, risk-reversal band, about, final CTA

## Repo & verify
- [ ] `.gitignore`, `.env.example` (Calendly, form endpoint, analytics), README (run/deploy/edit points)
- [ ] `npm run build` passes; dev server renders both pages, light + dark, at 360px + desktop
- [ ] `git init` + initial commit (no remote/push)

## Review — Pass 1 complete

**Built:** full project foundation (Next.js 15 + TS + Tailwind v3), design tokens
(light + derived dark) in `globals.css` mapped through `tailwind.config.ts`, shared
`SiteHeader`/`SiteFooter`, persisted no-flash theme toggle, both signature elements
(`ArchitectureDiagram`, `ChatWidget`), `/` Home, `/ai-support-assistant`, on-brand 404,
`.env.example`, `.gitignore`, README, Vercel-ready config.

**Verification (functional — the screenshot subsystem was unresponsive in this env, so
I verified via DOM/console/computed-styles instead):**
- `npm run build` — passes; all routes prerender static (Home 107 kB, landing 108 kB First Load JS).
- Home renders every section, correct order, single `<h1>`, all diagram nodes.
- Landing widget interactive: click question → typing → typed answer → source disclosure → reset. ✓
- Theme tokens swap correctly: light `#F1EDE3`/ink text, dark `#0F1319`/paper text; accent constant `#2b4fe0`. ✓
- Fixed a real **hydration mismatch** on `<html data-theme>` (added `suppressHydrationWarning`); fresh tab = zero console errors. ✓

**Fixed during build:** Next.js CVE-2025-66478 (bumped 15.1.6 → 15.5.20); `<html>` hydration warning; two invalid `py-4.5` utilities.

**Known / deferred:** dark palette is derived (design shipped light-only) — flag for design;
Northwind widget is a labelled scripted demo (no backend); remaining routes and SEO/OG/sitemap
are later passes. Screenshots couldn't be captured in this environment — worth a visual pass on the user's machine.

---

## Pass 2 — /work, /work/[slug], /services, /about (complete)

- [x] Active-nav highlighting in `SiteHeader` (underline current section, `aria-current`)
- [x] `lib/work.ts` — projects + Northwind case study as content-data
- [x] `/work` index with client-side category filter (`WorkList`), Northwind linked to detail
- [x] `/work/[slug]` case study (SSG via generateStaticParams) — strict problem→next structure
- [x] `/services` — AI flagship ink band + services 02/03 + 4-step process
- [x] `/about` — story, principles, record, **Person JSON-LD** (spec §10)

**Verified:** `npm run build` passes (9 routes; `/work/northwind` SSG). Work filter works
(Cloud → only CRM + Email services). Case study shows all 5 sections. Services flagship +
cross-link to landing present. About JSON-LD valid (`@type: Person`), 4 principles + 5 facts.
Fresh-tab console clean on new pages (the `seed` tab's repeated `data-theme` warnings are the
known stale MCP buffer, not real — a fresh tab load shows zero errors).

**Note:** had to stop the dev server before `next build` — concurrent processes lock `.next` (EPERM).

## Next passes
- `/blog` + MDX infra + 3 draft stubs, `/blog/[slug]`
- `/contact` (Calendly + form), `/resume` (+PDF), `/uses`
- SEO/perf: sitemap.xml, robots.txt, RSS, per-page OG images, Lighthouse
