"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

/** Accent palettes — must match the [data-palette] blocks in globals.css. */
export const PALETTES = [
  { id: "tangerine", name: "Tangerine", color: "#ff5a1f" },
  { id: "emerald", name: "Emerald", color: "#17b877" },
  { id: "cyan", name: "Cyan", color: "#14b6ce" },
  { id: "magenta", name: "Magenta", color: "#ff4d9d" },
  { id: "violet", name: "Violet", color: "#9a6bff" },
] as const;

export type PaletteId = (typeof PALETTES)[number]["id"];
export type Mode = "auto" | PaletteId;

const CYCLE_MS = 12000;

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Module-level singletons: the palette is global (it lives on <html>), so its
// timers must be too — this defends against duplicate intervals from React
// StrictMode double-invokes or dev Fast Refresh remounts.
let switchTimer: ReturnType<typeof setTimeout> | undefined;
let cycleTimer: ReturnType<typeof setInterval> | undefined;
function stopCycle() {
  if (cycleTimer) {
    clearInterval(cycleTimer);
    cycleTimer = undefined;
  }
}
/** Apply a palette to <html>, with a brief cross-fade unless motion is reduced. */
function applyPalette(id: string) {
  const el = document.documentElement;
  const animate = !prefersReducedMotion();
  if (animate) el.classList.add("palette-switching");
  el.setAttribute("data-palette", id);
  try {
    localStorage.setItem("palette-last", id);
  } catch {
    /* storage may be unavailable */
  }
  if (animate) {
    clearTimeout(switchTimer);
    switchTimer = setTimeout(() => el.classList.remove("palette-switching"), 600);
  }
}

type Ctx = { mode: Mode; current: string; choose: (m: Mode) => void };
const PaletteContext = createContext<Ctx | null>(null);

/** Owns the accent-palette state and the single auto-cycle timer. Mounted once
 *  so multiple PaletteControl buttons (desktop + mobile) share one source of
 *  truth and never fight over the timer. */
export function PaletteProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>("auto");
  const [current, setCurrent] = useState<string>("tangerine");
  const currentRef = useRef(current);

  useEffect(() => {
    currentRef.current = current;
  }, [current]);

  // Initialise from storage + the pre-paint attribute.
  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem("palette");
    } catch {
      /* ignore */
    }
    const dom = document.documentElement.getAttribute("data-palette") || "tangerine";
    currentRef.current = dom;
    setCurrent(dom);
    setMode((stored as Mode) || "auto");
  }, []);

  // Drive auto-cycling / pinning.
  useEffect(() => {
    stopCycle();
    if (mode === "auto") {
      if (prefersReducedMotion()) return; // don't animate; leave it where it is
      cycleTimer = setInterval(() => {
        const i = PALETTES.findIndex((p) => p.id === currentRef.current);
        const next = PALETTES[(i + 1) % PALETTES.length].id;
        applyPalette(next);
        currentRef.current = next;
        setCurrent(next);
      }, CYCLE_MS);
    } else {
      applyPalette(mode);
      currentRef.current = mode;
      setCurrent(mode);
    }
    return () => stopCycle();
  }, [mode]);

  function choose(m: Mode) {
    setMode(m);
    try {
      localStorage.setItem("palette", m);
    } catch {
      /* ignore */
    }
  }

  return (
    <PaletteContext.Provider value={{ mode, current, choose }}>{children}</PaletteContext.Provider>
  );
}

export function usePalette() {
  const ctx = useContext(PaletteContext);
  if (!ctx) throw new Error("usePalette must be used within PaletteProvider");
  return ctx;
}
