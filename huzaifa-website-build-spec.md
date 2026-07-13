# Build Spec — huzaifahabib.com
### Personal brand site + AI support-assistant conversion funnel

> **Paste this entire file into Claude Code, Cursor, v0, or Lovable.**
> It is the complete brief. Build it in the order given in §9.

---

## 1. What this is

One website, two jobs:

1. **The brand hub** — establishes Huzaifa Habib as an AI Engineer who ships
   production systems. Serves clients, recruiters, and peers.
2. **A conversion funnel** — a dedicated landing page (`/ai-support-assistant`)
   that turns e-commerce store owners into booked calls.

**They live on one domain, not two.** SEO authority, backlinks, and traffic
compound into a single site. Upwork proposals and cold outreach point directly
at the landing page; the homepage sells the whole engineer.

**Titles:**
- Site-wide: **AI Engineer & Full-Stack Developer**
- Landing page: positioned entirely around the e-commerce buyer, not the engineer.

---

## 2. The core thesis (this is the site's spine)

> **Anyone can prototype an AI demo. I've shipped AI agents into a PCI
> DSS-compliant fintech.**

Most people building AI right now can prototype. Very few can *deploy, integrate,
secure, and maintain* it inside a real business. That gap — prototype vs
production — is the story every page tells. Give this claim its own visual band
on the homepage.

**Positioning line:**
> I build AI systems that actually ship — agents, assistants, and automations,
> backed by 4+ years of production full-stack and cloud engineering.

---

## 3. Audiences & conversion goals

| Priority | Audience | Wants | Goal |
|---|---|---|---|
| 1 | **E-commerce / Shopify store owners** | Stop drowning in repetitive support tickets. Non-technical — never seen the word "RAG." | Book a call (via `/ai-support-assistant`) |
| 2 | **Clients hiring for AI/automation** | Someone who can ship, not just demo. | Book a call (via `/` or `/services`) |
| 3 | **Recruiters / hiring managers** | Verify depth quickly. | Read `/work`, download résumé |
| 4 | **Peers / developers** | Arrive via blog or GitHub; build reputation. | Read, share, follow |

**Single primary CTA across the whole site:** *"Book a free 20-minute call."*
Identical wording everywhere. Never compete it with a second primary CTA.

---

## 4. Verified content — the only facts that may be used

> ⚠️ **Do not invent anything beyond this section.** No fake testimonials, no
> fake client logos, no invented metrics, no fabricated percentages.

### Identity
- **Name:** Huzaifa Habib
- **Title:** AI Engineer & Full-Stack Developer
- **Location:** Karachi, Pakistan — works with clients internationally
- **Experience:** 4+ years shipping production software
- **Email:** huzaifa.dj@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/huzaifahabib
- **Phone:** +92 343 2643175 *(résumé page only — not site-wide)*

### Experience (frame as outcomes, never task lists)

**Contour Software Pvt Ltd — Karachi** · *Software Developer (current)*
- Full-stack (MEAN) engineer on a cloud ERP and financial-management platform
  serving utility providers and governments across the US and Canada.

**Nexnology Pvt Ltd — Karachi** · *Lead Software Engineer · Aug 2021 – Jul 2025*
- Built **production AI agents** with **FastAPI** and **OpenAI's Agents SDK**
  automating invoice payment reminders and customer communications — improving
  collection efficiency. Integrated into an Angular web app.
- Built an **AI analytics agent** turning transaction and customer data into
  actionable financial insight.
- Architected **PCI DSS-compliant fintech systems** (Angular, React) — improved
  transaction efficiency, payment-gateway integrations.
- Built a **billing & invoicing engine** (React, RTK Query, Material UI).
- Led a **Next.js POS app** integrated with **Intuit QuickBooks** (OAuth,
  accounting, inventory) and **Stripe**.
- Built a **Shopify plugin** for appointment scheduling (React, React Query,
  Polaris UI).
- Built a customer invoice-payment portal (Angular, Tailwind, Material UI).

**Goddard Discovery — Karachi** · *Software Engineer · 2021 – 2025*
- Designed and deployed **scalable AWS infrastructure** (EC2, S3, ECS, Lambda).
- Built and deployed full-stack JavaScript apps on AWS.
- Built an **automated email notification service** (AWS Lambda + SES).

### Projects

1. **AI Support Assistant for E-commerce — "Northwind Outfitters"** ⭐ *flagship*
   A demo storefront with an embedded AI assistant answering customer questions
   from the store's shipping, returns, warranty, and product-care policies. Shows
   the source document under every answer; escalates to a human when it doesn't
   know.
   **Stack:** LangChain, FastAPI, ChromaDB, Llama 3.3 (Groq), embeddable widget.
   → Must link prominently to `/ai-support-assistant`.
   ⚠️ **Label clearly as a demo on sample data for a fictional store.** Never
   imply a real client.

2. **AI Invoice & Communications Agents** *(production — Nexnology)* ⭐
   Agents that chased overdue invoices and handled customer comms automatically.
   FastAPI, OpenAI Agents SDK, Angular integration.
   **This is the strongest credibility asset on the site — real, shipped,
   agentic AI inside a fintech.**

3. **AI Analytics Agent** *(production)* — surfaced insights from transaction and
   customer data.

4. **Shopify Appointment-Scheduling Plugin** *(production)* — React, React Query,
   Polaris UI. *(Proof of real Shopify-ecosystem experience.)*

5. **POS App with QuickBooks + Stripe** *(production)* — Next.js, OAuth,
   inventory, payments.

6. **Real-Time Classroom Activity App** — collaborative brainstorming and
   fishbone-diagram platform. Angular, Node, Express, D3.js, Socket.IO, MySQL.

7. **CRM Data Sync Service** — Python service syncing lead data between Pipedrive
   and ActiveCampaign.

8. **Email Notification Service** — AWS Lambda + SES; cut response time by 50%.
   *(The only metric permitted anywhere on this site. Invent no others.)*

### Skills (group these — never dump one flat list)
- **AI/ML:** LangChain, RAG (retrieval-augmented generation), OpenAI Agents SDK,
  OpenAI API, LLM integration, vector databases (Chroma), agentic workflows,
  prompt engineering
- **Backend:** Python, FastAPI, Flask, Node.js, Express
- **Frontend:** React, Next.js, Angular, Redux, TypeScript, Tailwind, Material UI
- **Cloud & DevOps:** AWS (Lambda, S3, EC2, ECS, SES), Docker, Google Cloud,
  Firebase, Cloudflare
- **Data:** PostgreSQL, MongoDB, MySQL, MSSQL
- **Languages:** JavaScript, TypeScript, Python, Bash

### Education & certifications
- **MCS**, University of Karachi (2020–2022)
- **BSc**, Federal Urdu University (2014–2017)
- **Certified Artificial Intelligence Developer** — PIAIC
- **AWS Cloud Solution Architecture** — Contour Software (Techlift)
- **Diploma in Big Data Analytics** — IBA-CICT Karachi
- Frontend Development with React; Server-side Development with Node.js —
  Coursera (HKUST)

---

## 5. Site architecture

| Route | Purpose | Priority |
|---|---|---|
| `/` | **Home** — brand pitch, proof, routes to everything | Must |
| `/ai-support-assistant` | **Niche funnel** — the conversion landing page (§7) | Must |
| `/work` | Projects index, filterable | Must |
| `/work/[slug]` | Case-study detail | Must |
| `/services` | Broader offer menu | Must |
| `/about` | The human — story, philosophy, credentials | Must |
| `/blog` | Writing — SEO & authority engine | Must |
| `/blog/[slug]` | MDX post detail | Must |
| `/contact` | Convert — call booking + form | Must |
| `/resume` | HTML résumé + PDF download | Must |
| `/uses` | Tools & stack — cheap, good long-tail SEO | Nice |
| `/404` | Custom, on-brand, routes home | Must |

Plus: `sitemap.xml`, `robots.txt`, blog RSS feed, per-page OG images.

---

## 6. The brand site — page specs

### `/` HOME
A curated route to everything, not a wall of it.

- **Hero** — name, title, positioning line. One sentence on what he builds and
  for whom. CTAs: **Book a free 20-minute call** (primary), **See my work**
  (secondary). No stock photo.
- **Thesis band** — the §2 claim, given room to breathe. The site's core message.
- **What I build** — 3 cards: *AI Agents & Assistants*, *AI Integration &
  Automation*, *Full-Stack Product Engineering*. One line each → `/services`.
- **Featured work** — 3 cards max (the Northwind assistant, the production AI
  agents, one full-stack piece) → `/work`.
- **Niche funnel handoff** — a visually distinct band:
  *"Run an online store? I build AI support assistants that answer your
  customers' questions instantly."* → CTA into `/ai-support-assistant`. Obvious,
  not garish.
- **Capability strip** — stack logos (AWS, Python, React, LangChain, FastAPI…).
  **Not** fake client logos.
- **Latest writing** — 2–3 recent posts.
- **Final CTA.**

### `/services`
Each service, in this order: the problem in the buyer's language → what he
delivers → the stack.
1. **AI Agents & Automation** — systems that *take action*, not just answer.
2. **AI Assistants & RAG Systems** — chat over your documents, products,
   knowledge base. *(Cross-link to `/ai-support-assistant`.)*
3. **AI Integration into Existing Products** — adding AI to an app that already
   exists and can't be rebuilt.
4. **Full-Stack Development** — React/Next/Angular front ends, Python/Node back
   ends.
5. **Cloud & Deployment** — AWS, Docker, CI/CD. Making sure it actually runs.

Close with **"How I work"**: scope honestly, communicate clearly, ship in small
increments, say plainly what AI can't do. *Sell judgment, not a résumé.* Then the
standard CTA.

### `/work` + `/work/[slug]`
- Index: filterable cards (AI / Full-Stack / Cloud) — title, one-line outcome,
  stack chips, thumbnail.
- Detail pages follow a strict structure:
  **The problem → What I built → How it works (+ stack) → The outcome → What I'd
  do next.**
- The Northwind case study embeds the demo video and links to the landing page.
- On production work (Nexnology / Goddard): describe capabilities and outcomes,
  never proprietary internals or client names beyond the employers listed.

### `/about`
First-person, human, no corporate voice.
- **The story:** full-stack engineer for 4+ years — fintech, payments, ERP — who
  moved into AI and found the interesting problem isn't making a model *talk*,
  it's making it reliable enough for a business to trust with real customers.
- **What he believes:** working software beats impressive demos; scope honestly;
  say "AI can't do that" when it can't.
- Real photo. Education, certifications, one line of life outside work.
- CTA → `/contact`.

### `/blog` + `/blog/[slug]`
The long game — SEO, authority, inbound leads.
- MDX-based (a post is just a file). Tags, reading time, date, RSS.
- Ship 3 **draft stubs** — titles + outlines only, clearly marked as drafts.
  **Do not generate fake published posts.**
  1. *"Why your AI chatbot keeps making things up (and how to stop it)"*
  2. *"Prototype vs production: what actually breaks when you ship an AI agent"*
  3. *"Chat over your docs: how RAG really works, in plain English"*
- Post pages: OG images, `Article` JSON-LD, and an end-of-post CTA routing to
  `/contact` or the landing page.

### `/contact`
- **Book a call** — Calendly embed placeholder (primary).
- **Or send a message** — name, email, what you're building, optional budget
  select. Wire to a placeholder endpoint (Formspree/Resend), key as env var.
- Reassurance: honest reply, no pitch, he'll say if it's not a fit.
- Email + LinkedIn as fallback.

### `/resume`
Clean, semantic, printable HTML résumé + **Download PDF** button.

---

## 7. `/ai-support-assistant` — the conversion funnel

A standalone landing page that **inherits the site's header, footer, and design
tokens** but runs its own funnel. This page is not a portfolio page — it is a
sales page with one job: **book the call.**

### Audience discipline
Written for a **non-technical store owner**. They do not know what RAG,
LangChain, or a vector database is. They know their inbox is full of *"where's my
order?"* They must grasp the value in **5 seconds**. A technical evaluator may
scroll deeper — serve them, but never at the cost of confusing the buyer.

### Funnel structure — build the page in exactly this order

| Stage | Section | Job |
|---|---|---|
| Attention | **Hero** | Name the pain in the visitor's own words. Earn the scroll. |
| Interest | **Problem** | Agitate — what the status quo costs them today. |
| Desire | **Solution + Demo** | Show the working product. Proof, not promises. |
| Objection | **Why not a plugin?** | Kill the cheapest competing alternative. |
| Credibility | **Proof** | This isn't a hobbyist. |
| Offer | **Tiers + risk reversal** | Make the decision easy and de-risked. |
| Trust | **About** | The human behind the work. |
| Action | **CTA** | Low-friction next step. |

**Rules:** one CTA, repeated after every major section, identical wording. Lead
with the buyer's problem, close with the buyer's outcome. Every claim sits next
to its proof.

### HERO
- Headline speaks the pain, not the tech. Direction (rewrite, don't copy):
  *"Your customers keep asking the same three questions. Your inbox knows it."*
- Subhead: an AI assistant trained on your store's own products and policies —
  answering instantly, 24/7, without making things up.
- CTA: **Book a free 20-minute call.** Quiet secondary: *See it working ↓*
- 🔑 **SIGNATURE ELEMENT — the single most important build decision on the site:**
  embed a **live, interactive mini chat window in the hero**, pre-loaded with 3
  clickable questions:
  *"Where's my order #1234?"* · *"Can I return a worn jacket?"* · *"Do you ship
  to Canada?"*
  The visitor **experiences the product in the first 5 seconds** instead of
  reading about it. If no live API is wired, build a scripted/typewriter
  simulation — but it must feel real and be labelled as the demo assistant.

### PROBLEM
Three concrete costs of the status quo, in the buyer's language: repetitive
tickets eating the team's day; customers waiting hours for answers that already
exist on a policy page; *"where's my order?"* as the #1 ticket, endlessly. Tight —
3 cards. **No invented statistics.**

### SOLUTION + DEMO
Plain English, 3 steps:
1. It learns your store's real content — products, shipping, returns, FAQs.
2. It answers customers instantly in a chat widget on your existing site.
3. It shows its sources, and escalates to a human when it doesn't know.

Then the **demo**: the Northwind storefront with an embedded video/GIF showing —
a policy question answered, an order-status lookup, and the assistant *gracefully
admitting it doesn't know something.* Caption it as sample data. CTA below.

### "WHY NOT JUST USE A PLUGIN?"
Two-column comparison — **Off-the-shelf plugin** vs **Custom-built**:
who sets it up (you vs done-for-you) · trained on your real data (generic vs
specific) · makes things up (yes vs grounded, shows sources) · integrates with
live order data (limited vs yes) · fits your workflow (rigid vs custom) · who
owns it (rent forever vs built for you).

Be **fair, not sneering** — acknowledge plugins suit some stores. Fairness reads
as confidence.

### PROOF
Lead with the production AI-agent work and the Shopify plugin — the most relevant
trust signals. Frame as outcomes:
> *"Built AI agents that chased overdue invoices automatically, so a fintech's
> team didn't have to."*

Include the **PCI DSS** line explicitly — it answers the unspoken *"can I trust
you with my customer data?"* objection. Stack strip for technical readers, kept
visually secondary.

### OFFER — the ladder
Three ascending tiers. Show that clients typically start at 1 and climb.

1. **Starter — Support Assistant**
   Answers from your products, policies, FAQs. Embeddable widget. Sources shown;
   escalates when unsure. *~2 weeks.*
2. **Connected — Live Store Integration** *(mark **MOST POPULAR**)*
   Everything in Starter, plus live store data — real order-status and tracking
   lookups. Answers the #1 question customers actually ask.
3. **Automated — Agent & Workflows**
   Everything in Connected, plus it *takes action*: initiates returns, sends
   proactive shipping updates, syncs with CRM/helpdesk, escalates intelligently.

Quiet fourth line: **Ongoing care — monthly retainer.** Keeps the knowledge base
current, monitors accuracy, improves it over time.

- **PRICING: every price is an editable `[PRICE]` placeholder.** Invent no
  numbers. Cards must work with or without a visible price — include a "Starting
  from" slot and a "Request a quote" fallback.

- 🔑 **RISK REVERSAL — lifts conversion more than anything else on the page.**
  Visually emphasise:
  > **"Send me your store URL and I'll build a working assistant on your actual
  > policies — free, before you pay anything."**
  Deliverable in ~10 minutes of rework. Almost no competitor offers this.

### CTA / CONTACT
Two options only:
1. **Book a free 20-minute call** (Calendly placeholder)
2. **Or just send your store URL** — name, email, store URL, and one textarea:
   *"What are your customers always asking?"*

Reassurance beneath: no pitch, no obligation — he'll tell you honestly if this
isn't a fit for your store.

---

## 8. Design direction

**Feel:** confident, engineered, calm. This should look like the site of someone
who ships production systems — precise, uncluttered, real hierarchy. Restraint
signals competence. The landing page in particular must look like a **trustworthy
product company a store owner would happily wire money to.**

**Avoid entirely:** dark-mode neon "AI startup" look · purple gradients ·
glassmorphism · terminal/matrix motifs · floating particles · generic dev-portfolio
templates. Also avoid the AI-default palettes: cream + high-contrast serif +
terracotta; near-black + acid green; broadsheet hairline rules.

**Palette:** commit to one distinctive scheme and derive everything from it. A
deep saturated ink or slate for accent surfaces, a warm neutral paper ground, one
confident accent for CTAs, one muted secondary. Support dark mode as an *option*,
not as the personality.

**Type:** a characterful display face (restrained, for headings) + a highly
readable body face + a mono face for code and stack chips. Type carries the
personality; it is not a neutral delivery vehicle.

**Signature elements — spend boldness in exactly two places, nowhere else:**
1. **Homepage:** a quiet, animated **architecture diagram** in the hero — nodes
   and connections lighting up in sequence. It *embodies* the prototype-vs-
   production thesis instead of decorating it. Not a photo, not a blob.
2. **Landing page:** the **live hero chat widget** (§7).

Everything around those stays disciplined and quiet.

**Motion:** purposeful only — scroll reveals, hover micro-interactions, one
orchestrated page-load sequence. Respect `prefers-reduced-motion`.

Header and footer stay consistent across **every** page, landing page included.

---

## 8b. DESIGN PHASE — read this if you are designing, not coding

> This project is designed first (in Claude Design or similar), then built. If
> you are in the **design phase**, this section is your brief. If you are
> **building from an approved design**, skip to §9 and treat the delivered
> designs as the source of truth for all visual decisions.

### What the design phase must produce

1. **Design tokens** — the non-negotiable handoff artifact. Everything else is
   derived from these:
   - Colour palette with **exact hex values** and semantic names (`--ink`,
     `--paper`, `--accent`, `--accent-cta`, `--muted`, `--line`), in **both light
     and dark mode**.
   - Type scale — actual font families (with Google Fonts links or equivalent),
     sizes, weights, line-heights, letter-spacing, for: display/h1, h2, h3, body,
     small, mono.
   - Spacing scale (e.g. 4/8/12/16/24/32/48/64/96).
   - Border radii, shadow/elevation levels, border widths.
   - Breakpoints.

2. **Component inventory** — designed once, reused everywhere:
   button (primary / secondary / ghost, all states incl. hover, focus, disabled),
   card, nav header (desktop + mobile menu), footer, form input + textarea +
   select, stack/tag chip, section heading + eyebrow, pricing/tier card,
   comparison table, blog post card, project card, chat widget (collapsed
   launcher + open panel + message bubbles + typing indicator + source
   disclosure), CTA band, testimonial card (designed but hidden until real ones
   exist).

3. **Page designs — desktop and mobile for each:**
   - `/` Home *(with the animated architecture-diagram hero)*
   - `/ai-support-assistant` **← design this most carefully; it is the money page**
   - `/work` index and one `/work/[slug]` case study
   - `/services`
   - `/about`
   - `/blog` index and one `/blog/[slug]` post
   - `/contact`
   - `/resume`
   - `/404`

4. **The two signature elements, designed in detail** (see §8) — the homepage
   architecture diagram and the landing-page live chat widget. Design their
   **states**, not just their resting appearance: idle, hover, loading/typing,
   answered-with-sources, error, and the mobile-collapsed form.

### Design constraints (do not violate)

- **Mobile-first is not a slogan here.** Most store owners will open the landing
  page on a phone. Design mobile *before* desktop, and make the hero chat widget
  excellent at 360px — that is the make-or-break screen.
- **The landing page and the brand pages share one design system.** The landing
  page may lean more commercial; it must not look like a different website.
- **Two bold moments, no more** (§8). Everything else stays quiet. Before
  finishing, remove one decorative element you were fond of.
- **Real content only.** Design with the actual copy and facts from §4 — no lorem
  ipsum, no placeholder client logos, no invented testimonials. Designing against
  real text is the only way to know whether the layout holds.
- **Accessibility is a design decision, not a dev fix:** WCAG AA contrast on every
  colour pair, visible focus states designed for every interactive element, tap
  targets ≥44px, and no meaning conveyed by colour alone.
- Design the **empty, loading, and error states** for the chat widget and the
  contact form. Most designs skip these and the build then invents them badly.

### Design deliverable checklist (all must exist before coding starts)

- [ ] Token sheet — every hex, font, size, radius, shadow, breakpoint
- [ ] Component library with all interactive states
- [ ] Every page, desktop + mobile
- [ ] Both signature elements, all states
- [ ] Dark mode
- [ ] Error / empty / loading states
- [ ] Real copy in place, not placeholder text

---

## 9. Build order

> **If an approved design has been handed to you:** the design is the source of
> truth for every visual decision — colours, type, spacing, layout, components,
> states. This spec remains the source of truth for **structure, copy, funnel
> logic, facts (§4), and the honesty constraints (§11)**. Where the design and
> this spec disagree on *how something looks*, follow the design. Where they
> disagree on *what is claimed or how the funnel flows*, follow this spec — and
> flag the conflict rather than silently resolving it.
>
> Extract the design tokens into `tailwind.config.ts` and CSS variables **first**,
> before building any page. Never hardcode a colour or font size that should be a
> token.

1. **Design system first** — tokens, type scale, palette, header, footer, layout
   primitives. Everything else inherits these.
2. **`/` Home** — establishes the thesis and the visual language.
3. **`/ai-support-assistant`** — the funnel. Highest commercial value; build it
   while the design system is fresh.
4. **`/work` + case studies**, then **`/services`**, **`/about`**.
5. **`/blog`** infrastructure + 3 draft stubs.
6. **`/contact`**, **`/resume`**, **`/404`**, **`/uses`**.
7. **SEO + performance pass** — metadata, schema, sitemap, OG images, Lighthouse.

---

## 10. Technical requirements

- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS. MDX for blog and
  projects. Deployable on Vercel.
- **Content as files** — projects and posts are MDX/JSON. Adding one means
  dropping in a file, not editing code.
- **Responsive**, mobile-first, tested to 360px. *Most store owners will open the
  landing page on a phone — the hero chat widget must be excellent there.*
- **Accessible:** semantic HTML, visible keyboard focus, skip-to-content link, alt
  text, correct heading order, WCAG AA contrast.
- **Performance:** Lighthouse 90+. `next/image`, lazy-loaded video, minimal JS.
  Sub-2s load on the landing page.
- **SEO:** per-page metadata, OG + Twitter cards, `sitemap.xml`, `robots.txt`,
  `Person` JSON-LD on `/about`, `Article` on posts. One `<h1>` per page.
  Work these keywords into **natural sentences, never stuffed**: *AI customer
  support · ecommerce chatbot · Shopify chatbot · AI support assistant · customer
  support automation · RAG chatbot · AI chatbot developer · AI engineer.*
- **Analytics:** Plausible or GA slot (env var).
- **Dark/light toggle**, persisted.

---

## 11. Copywriting rules — enforce on every line

- Plain, direct, human. Contractions. Short sentences. No corporate voice.
- **Banned:** cutting-edge · revolutionary · leverage · synergy · passionate ·
  ninja · rockstar · "solutions" as a noun · "highly motivated…"
- Lead with the problem or the outcome. Technology comes *after*.
- Specific over clever. *"Agents that chased overdue invoices so the finance team
  didn't have to"* beats *"AI-powered automation solutions."*
- Active voice. Buttons say exactly what happens when clicked.
- Write from the customer's side of the screen — name things by what *they*
  control and recognise, never by how the system is built.

### Honesty constraints — non-negotiable
- **No fake testimonials. No fake client logos. No invented metrics or
  percentages.** Build the testimonial section into the layout but ship it
  hidden until real ones exist.
- The **Northwind assistant is a demo on sample data** — label it as such
  everywhere it appears. It is honest, and stronger, to say: *"A demo store I
  built to show exactly what yours would do."*
- Everything in §4 is real and may be stated plainly. **Nothing beyond §4 may be
  claimed.**
- The only permitted metric on the entire site is the **50% email response-time
  improvement**.

---

## 12. Deliverable

A production-ready Next.js site, deployable to Vercel, with a README covering:

- How to run it locally and deploy.
- How to add a project (drop an MDX file) and a blog post.
- Where to set the real prices (`[PRICE]` placeholders on the landing page).
- Where to paste the Calendly link, analytics key, and form endpoint.
- Where the résumé PDF and demo video/GIF go.
- Where the testimonial section is waiting to be switched on.
