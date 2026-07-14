"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";
import { PaletteControl } from "./PaletteControl";

/**
 * Sticky ink header — consistent across every page, landing page included
 * (spec §8). Desktop nav collapses to a menu below the `nav` breakpoint.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-line bg-ink/[0.92] backdrop-blur-md">
      <div className="container-site flex items-center justify-between gap-6 py-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="font-display text-[18px] font-extrabold tracking-[-0.01em] text-on-ink no-underline"
        >
          {site.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-9 text-sm font-medium nav:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`no-underline transition-colors hover:text-on-ink ${
                isActive(item.href)
                  ? "border-b-2 border-accent-bright pb-0.5 text-on-ink"
                  : "text-on-ink-muted"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href={site.cta.href} className="btn btn-primary !px-[22px] !py-3 !text-sm">
            {site.cta.label}
          </Link>
          <PaletteControl />
          <ThemeToggle />
        </nav>

        {/* Mobile controls */}
        <div className="flex items-center gap-3 nav:hidden">
          <PaletteControl />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-sm border border-ink-border"
          >
            <span className="flex w-[18px] flex-col gap-[4px]" aria-hidden="true">
              <span className="h-[2px] bg-on-ink" />
              <span className="h-[2px] bg-on-ink" />
              <span className="h-[2px] bg-on-ink" />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-0.5 border-t border-ink-line bg-ink px-8 pb-6 pt-2 nav:hidden">
          {nav.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`py-3.5 text-[17px] font-medium no-underline ${
                isActive(item.href) ? "text-accent-bright" : "text-on-ink"
              } ${i > 0 ? "border-t border-ink-line" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={site.cta.href}
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-3.5 w-full"
          >
            {site.cta.label}
          </Link>
        </nav>
      )}
    </header>
  );
}
