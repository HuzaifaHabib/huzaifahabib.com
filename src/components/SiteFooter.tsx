import Link from "next/link";
import { nav, site } from "@/lib/site";

/** Consistent footer across every page. */
export function SiteFooter() {
  return (
    <footer className="border-t border-ink-line bg-ink text-on-ink-muted">
      <div className="container-site grid gap-8 py-12 [grid-template-columns:1fr] nav:[grid-template-columns:2fr_1fr_1fr]">
        <div>
          <div className="mb-2.5 font-display text-[18px] font-extrabold text-on-ink">
            {site.name}
          </div>
          <p className="max-w-[36ch] text-sm leading-relaxed">
            {site.title}. {site.location} — working with clients internationally.
          </p>
        </div>

        <div>
          <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-on-ink-faint">
            Site
          </div>
          <div className="flex flex-col gap-2 text-sm">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-on-ink-muted no-underline transition-colors hover:text-on-ink"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.1em] text-on-ink-faint">
            Contact
          </div>
          <div className="flex flex-col gap-2 text-sm">
            <a
              href={`mailto:${site.email}`}
              className="text-on-ink-muted no-underline transition-colors hover:text-on-ink"
            >
              {site.email}
            </a>
            <a
              href={site.linkedin}
              className="text-on-ink-muted no-underline transition-colors hover:text-on-ink"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-ink-line">
        <div className="container-site py-[18px] font-mono text-xs text-on-ink-faint">
          © {new Date().getFullYear()} {site.name}
        </div>
      </div>
    </footer>
  );
}
