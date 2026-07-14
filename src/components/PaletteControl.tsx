"use client";

import { useEffect, useRef, useState } from "react";
import { PALETTES, usePalette, type Mode } from "./PaletteProvider";

/** Header control for the accent colour. Pure UI — the state and cycle timer
 *  live in PaletteProvider, so rendering this in both the desktop and mobile
 *  navs is safe. */
export function PaletteControl() {
  const { mode, current, choose } = usePalette();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(m: Mode) {
    choose(m);
    setOpen(false);
  }

  const currentColor = PALETTES.find((p) => p.id === current)?.color ?? "var(--accent)";

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Accent colour"
        title="Accent colour"
        className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-ink-border text-on-ink-muted transition-colors hover:text-on-ink"
      >
        <span
          className="h-4 w-4 rounded-full ring-1 ring-inset ring-white/20"
          style={{ background: currentColor }}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-52 overflow-hidden rounded-[10px] border border-line bg-surface p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.28)]"
        >
          <div className="px-2.5 pb-1.5 pt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Accent colour
          </div>

          <button
            type="button"
            role="menuitemradio"
            aria-checked={mode === "auto"}
            onClick={() => pick("auto")}
            className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--accent-tint)] ${
              mode === "auto" ? "text-fg" : "text-body"
            }`}
          >
            <span
              className="h-4 w-4 shrink-0 rounded-full ring-1 ring-inset ring-black/10"
              style={{ background: "conic-gradient(#ff5a1f,#17b877,#14b6ce,#9a6bff,#ff4d9d,#ff5a1f)" }}
              aria-hidden="true"
            />
            <span className="flex-1 font-medium">Auto — cycle</span>
            {mode === "auto" && <span className="text-accent-strong" aria-hidden="true">✓</span>}
          </button>

          <div className="my-1 border-t border-surface-line" />

          {PALETTES.map((p) => {
            const active = mode === p.id;
            return (
              <button
                key={p.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => pick(p.id)}
                className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-sm transition-colors hover:bg-[var(--accent-tint)] ${
                  active ? "text-fg" : "text-body"
                }`}
              >
                <span
                  className="h-4 w-4 shrink-0 rounded-full ring-1 ring-inset ring-black/10"
                  style={{ background: p.color }}
                  aria-hidden="true"
                />
                <span className="flex-1 font-medium">{p.name}</span>
                {active && <span className="text-accent-strong" aria-hidden="true">✓</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
