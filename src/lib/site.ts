/**
 * Single source of truth for site-wide identity, navigation, and the one CTA.
 * Facts here come from the build spec §4 — verified content only.
 */
export const site = {
  name: "Huzaifa Habib",
  title: "AI Engineer & Full-Stack Developer",
  url: "https://huzaifahabib.com",
  location: "Karachi, Pakistan",
  email: "huzaifa.dj@gmail.com",
  linkedin: "https://www.linkedin.com/in/huzaifahabib",
  positioning:
    "I build AI systems that actually ship — agents, assistants, and automations, backed by 4+ years of production full-stack and cloud engineering.",
  /** Single primary CTA — identical wording everywhere (spec §3). */
  cta: {
    label: "Book a free 20-minute call",
    href: "/contact",
  },
} as const;

/** Primary navigation. `/contact` is the CTA button, kept separate. */
export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
] as const;
