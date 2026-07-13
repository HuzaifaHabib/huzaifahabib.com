"use client";

import { useEffect, useState } from "react";

/**
 * Signature element #1 (home hero): the "living system". A dashed prototype
 * lane that visibly breaks, above a production pipeline whose nodes light in
 * sequence with a packet travelling each connector. Embodies the
 * prototype-vs-production thesis rather than decorating it (spec §8).
 *
 * All motion is CSS (see tailwind keyframes) and disabled under
 * prefers-reduced-motion; only the status ticker is JS.
 */
const NODES = [
  { label: "Customer", sub: "web · chat · email" },
  { label: "Guardrails", sub: "scope + safety" },
  { label: "Retrieval", sub: "your real data" },
  { label: "Agent logic", sub: "decide + act" },
  { label: "Actions", sub: "orders · returns" },
  { label: "Human handoff", sub: "when unsure" },
];

const STATUSES = [
  "guardrails: pass · sources: 3 · confidence: high",
  "retrieval: returns-policy.md · 42ms",
  "action: order #1234 status → shipped",
  "handoff: not needed · answer grounded",
];

export function ArchitectureDiagram() {
  const [statusIndex, setStatusIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStatusIndex((i) => (i + 1) % STATUSES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="overflow-hidden rounded-card border border-ink-line bg-ink-3">
      {/* Prototype lane */}
      <div className="flex flex-wrap items-center gap-6 border-b border-dashed border-ink-line px-8 py-7">
        <div className="w-[110px] shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-on-ink-faint">
          Prototype
        </div>
        <div className="flex animate-protoFlicker items-center gap-3.5">
          <div className="rounded-md border border-dashed border-ink-border px-4 py-2.5 font-mono text-[13px] text-on-ink-dim">
            model + prompt
          </div>
          <div className="h-px w-12 border-t border-dashed border-ink-border" />
          <div className="font-mono text-[13px] text-on-ink-faint">✕ breaks on real customers</div>
        </div>
      </div>

      {/* Production lane */}
      <div className="px-8 pb-5 pt-10">
        <div className="mb-7 font-mono text-[11px] uppercase tracking-[0.12em] text-accent-bright">
          Production — what I ship
        </div>
        <div className="flex flex-wrap items-stretch nav:flex-nowrap">
          {NODES.map((node, i) => {
            const delay = `${i * 0.7}s`;
            const hasNext = i < NODES.length - 1;
            return (
              <div
                key={node.label}
                className="flex min-w-[46%] flex-1 items-center nav:min-w-0"
              >
                <div
                  className="w-full shrink-0 animate-nodeLight rounded-md border border-ink-line bg-ink-2 px-[18px] py-4"
                  style={{ animationDelay: delay }}
                >
                  <div className="mb-1 font-display text-[15px] font-bold text-on-ink">
                    {node.label}
                  </div>
                  <div className="font-mono text-[11px] text-on-ink-dim">{node.sub}</div>
                </div>
                {hasNext && (
                  <div className="relative hidden h-[1.5px] w-11 shrink-0 bg-ink-line nav:block">
                    <div
                      className="absolute -top-[2.5px] h-[7px] w-[7px] animate-packetMove rounded-full bg-accent-bright"
                      style={{ animationDelay: delay }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-7 flex flex-wrap justify-between gap-4 font-mono text-xs text-on-ink-faint">
          <span aria-live="off">{STATUSES[statusIndex]}</span>
          <span>uptime — this is the difference</span>
        </div>
      </div>
    </div>
  );
}
