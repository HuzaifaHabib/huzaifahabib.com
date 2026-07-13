# huzaifahabib.com

Personal brand site + AI support-assistant conversion funnel for **Huzaifa Habib —
AI Engineer & Full-Stack Developer**. Built from `huzaifa-website-build-spec.md` and
the Claude Design system (project *huzaifahabib.com*).

- **Stack:** Next.js 15 (App Router) · TypeScript · Tailwind CSS
- **Design tokens:** CSS variables in `src/app/globals.css`, mapped in `tailwind.config.ts`
- **Fonts:** Bricolage Grotesque (display) · IBM Plex Sans (body) · IBM Plex Mono (annotations)

## Status — Pass 1 (foundation)

Built so far:

- Design system: tokens (light + derived dark), type scale, buttons, chips, cards, forms
- Shared `SiteHeader` (sticky ink nav + mobile menu + theme toggle) and `SiteFooter`
- Persisted light/dark theme with no-flash inline script
- **`/` Home** — with signature element #1, the animated "living system" architecture diagram
- **`/ai-support-assistant`** — the conversion funnel, with signature element #2, the live
  (scripted) chat widget
- On-brand `not-found` (404)

Not yet built (later passes): `/work` + case studies, `/services`, `/about`, `/blog`
(+ MDX infra and 3 draft stubs), `/contact`, `/resume`, `/uses`, sitemap/robots/RSS,
per-page OG images.

> **Dark mode note:** the Claude Design phase delivered light-mode tokens only. The dark
> palette here is *derived* (kept quiet and ink-forward per spec §8). Revisit once design
> ships official dark values.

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
