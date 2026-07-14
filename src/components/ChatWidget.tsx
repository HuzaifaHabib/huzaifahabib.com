"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Signature element #2 (landing hero): the live demo assistant. A scripted
 * simulation that demonstrates the two things the whole site promises —
 * answers grounded in a cited source, and a graceful "I don't know → escalate
 * to a human" when the question is outside the store's policies.
 *
 * The composer is functional: visitors can tap a sample question OR type their
 * own. Known topics (returns / shipping / order status) get a grounded answer
 * with its real source; anything else escalates. It's honest about being a demo
 * on sample data (spec §11), and structured so a real RAG backend can replace
 * `resolve()` without touching the markup.
 */
type QA = {
  id: "order" | "returns" | "shipping";
  text: string;
  answer: string;
  source: string;
  sourceDoc: string;
  quote: string;
  /** Matches a typed question to this answer. */
  match: RegExp;
};

const QA_LIST: QA[] = [
  {
    id: "order",
    text: "Where’s my order #1234?",
    // Grounded in the shipping/tracking policy shown as the source. Live,
    // order-specific lookup is offered as the "connected" step, not claimed here.
    answer:
      "Orders ship within one business day, and you’ll get a tracking link by email the moment yours goes out — delivery is 2–5 business days in the US. To pull the live status of #1234 specifically, I’d need to be connected to the store’s orders — want me to hand you to the team for that?",
    source: "Shipping & tracking policy",
    sourceDoc: "shipping-policy.md · tracking",
    quote:
      "Orders ship within 1 business day. Tracking numbers are issued by email at dispatch; delivery takes 2–5 business days within the US.",
    match: /order|track|package|dispatch|where.*(order|package|it)|#?\d{2,}/i,
  },
  {
    id: "returns",
    text: "Can I return a worn jacket?",
    answer:
      "Yes — items can be returned within 30 days as long as the tags are still attached. Want me to start the return for you?",
    source: "Returns policy",
    sourceDoc: "returns-policy.md · section 2",
    quote:
      "Items may be returned within 30 days of delivery provided original tags remain attached and the item shows no damage beyond normal try-on wear.",
    match: /return|refund|worn|exchange|tags?|send.*back/i,
  },
  {
    id: "shipping",
    text: "Do you ship to Canada?",
    answer:
      "We do. Shipping to Canada takes 5–8 business days, and duties are calculated at checkout so there are no surprises at the door.",
    source: "Shipping policy",
    sourceDoc: "shipping-policy.md · international",
    quote:
      "International orders to Canada are delivered in 5–8 business days. All duties and taxes are shown and collected at checkout.",
    match: /ship|deliver|canada|international|abroad|overseas|customs|dut(y|ies)/i,
  },
];

/** A sample question deliberately outside the policies, to show escalation.
 *  Kept clear of every intent keyword so it always falls through to escalate. */
const UNKNOWN_PROMPT = "Do you sell gift cards?";

const SAMPLE_PROMPTS = [...QA_LIST.map((q) => q.text), UNKNOWN_PROMPT];

const ESCALATION_MESSAGE =
  "I don’t have anything about that in Northwind’s policies, so I won’t guess. I’ve flagged it for the team — a real person will follow up by email.";

/** Resolve a free-text question to a known answer, or null to escalate. */
function resolve(text: string): QA | null {
  return QA_LIST.find((q) => q.match.test(text)) ?? null;
}

type ChatState = "idle" | "typing" | "answering" | "done" | "escalated";

export function ChatWidget() {
  const [chatState, setChatState] = useState<ChatState>("idle");
  const [active, setActive] = useState<QA | null>(null);
  const [askedText, setAskedText] = useState("");
  const [typedCount, setTypedCount] = useState(0);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [caretOn, setCaretOn] = useState(true);
  const [input, setInput] = useState("");

  const typerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const caretRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const stateRef = useRef<ChatState>("idle");
  stateRef.current = chatState;

  useEffect(() => {
    caretRef.current = setInterval(() => {
      if (stateRef.current === "answering") setCaretOn((v) => !v);
    }, 450);
    return () => {
      if (caretRef.current) clearInterval(caretRef.current);
      if (typerRef.current) clearInterval(typerRef.current);
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, []);

  function ask(text: string) {
    const question = text.trim();
    if (!question) return;
    if (typerRef.current) clearInterval(typerRef.current);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);

    const matched = resolve(question);
    setAskedText(question);
    setActive(matched);
    setTypedCount(0);
    setSourceOpen(false);
    setInput("");
    setChatState("typing");

    typingTimeoutRef.current = setTimeout(() => {
      if (!matched) {
        setChatState("escalated");
        return;
      }
      setChatState("answering");
      const full = matched.answer;
      typerRef.current = setInterval(() => {
        setTypedCount((prev) => {
          const next = prev + 2;
          if (next >= full.length) {
            if (typerRef.current) clearInterval(typerRef.current);
            setChatState("done");
            return full.length;
          }
          return next;
        });
      }, 24);
    }, 1100);
  }

  function resetDemo() {
    if (typerRef.current) clearInterval(typerRef.current);
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    setChatState("idle");
    setActive(null);
    setAskedText("");
    setTypedCount(0);
    setSourceOpen(false);
  }

  const showPrompts = chatState === "idle";
  const hasAsked = chatState !== "idle";
  const isTyping = chatState === "typing";
  const showAnswer = chatState === "answering" || chatState === "done";
  const answerDone = chatState === "done";
  const escalated = chatState === "escalated";
  const canReset = answerDone || escalated;
  const busy = chatState === "typing" || chatState === "answering";
  const typedAnswer = active ? active.answer.slice(0, typedCount) : "";

  return (
    <div className="w-full max-w-[440px]">
      <div className="overflow-hidden rounded-widget border border-line bg-surface shadow-widget">
        {/* Header */}
        <div className="flex items-center gap-3 bg-ink px-5 py-[18px] text-on-ink">
          <div className="grid h-9 w-9 place-items-center rounded-[8px] bg-accent font-display text-[15px] font-extrabold text-on-accent">
            N
          </div>
          <div className="flex-1">
            <div className="font-display text-[15px] font-bold">Northwind Outfitters</div>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-on-ink-dim">
              <span className="inline-block h-1.5 w-1.5 animate-statusBlink rounded-full bg-success" />
              answers from store policies · demo
            </div>
          </div>
        </div>

        {/* Conversation */}
        <div
          className="flex min-h-[340px] flex-col gap-3.5 p-5"
          style={{ background: "linear-gradient(180deg,var(--widget-grad-top),var(--surface))" }}
          aria-live="polite"
        >
          {/* Greeting */}
          <div className="max-w-[88%] animate-msgIn self-start">
            <div className="rounded-[12px_12px_12px_3px] bg-bg px-4 py-3 text-sm leading-normal text-fg">
              Hi — I&rsquo;m Northwind&rsquo;s assistant. Ask me anything about orders, shipping, or returns — or something I <em>won&rsquo;t</em> know, and watch what I do.
            </div>
          </div>

          {/* Idle prompts */}
          {showPrompts && (
            <div className="mt-0.5 flex flex-col gap-2">
              {SAMPLE_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="min-h-11 rounded-[10px] border border-line bg-surface px-4 py-3 text-left font-sans text-sm font-medium text-fg transition-all hover:translate-x-[3px] hover:border-accent hover:bg-accent-callout"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Asked question bubble */}
          {hasAsked && (
            <div className="max-w-[85%] animate-msgIn self-end rounded-[12px_12px_3px_12px] bg-ink px-[15px] py-[11px] text-sm text-on-ink">
              {askedText}
            </div>
          )}

          {/* Typing */}
          {isTyping && (
            <div className="flex animate-msgIn gap-[5px] self-start rounded-[12px_12px_12px_3px] bg-bg px-[17px] py-[13px]">
              <span className="h-1.5 w-1.5 animate-typingBounce rounded-full bg-muted" />
              <span className="h-1.5 w-1.5 animate-typingBounce rounded-full bg-muted [animation-delay:0.15s]" />
              <span className="h-1.5 w-1.5 animate-typingBounce rounded-full bg-muted [animation-delay:0.3s]" />
            </div>
          )}

          {/* Grounded answer */}
          {showAnswer && active && (
            <div className="max-w-[92%] self-start">
              <div className="rounded-[12px_12px_12px_3px] bg-bg px-[17px] py-[13px] text-sm leading-relaxed text-fg">
                {typedAnswer}
                <span style={{ opacity: chatState === "answering" ? (caretOn ? 1 : 0) : 0 }}>▍</span>
              </div>

              {answerDone && (
                <>
                  <button
                    type="button"
                    onClick={() => setSourceOpen((v) => !v)}
                    className="flex animate-msgIn items-center gap-1.5 bg-transparent px-0.5 py-2 font-mono text-[11.5px] text-accent-strong"
                  >
                    <span>{sourceOpen ? "▾" : "▸"}</span>
                    <span>Source: {active.source}</span>
                  </button>
                  {sourceOpen && (
                    <div className="animate-msgIn rounded-[0_8px_8px_0] border-l-2 border-accent bg-accent-callout px-3.5 py-3 text-[12.5px] leading-relaxed text-body">
                      &ldquo;{active.quote}&rdquo;
                      <div className="mt-2 font-mono text-[10.5px] text-muted">{active.sourceDoc}</div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Graceful escalation — the "I don't know" path */}
          {escalated && (
            <div className="max-w-[92%] animate-msgIn self-start">
              <div className="rounded-[12px_12px_12px_3px] border border-[rgba(196,67,61,0.28)] bg-[rgba(196,67,61,0.08)] px-[17px] py-[13px] text-sm leading-relaxed text-fg">
                {ESCALATION_MESSAGE}
              </div>
              <div className="flex items-center gap-1.5 px-0.5 py-2 font-mono text-[11.5px] text-error">
                <span aria-hidden="true">⚠</span>
                <span>No source — handed off to a human</span>
              </div>
            </div>
          )}

          {canReset && (
            <button
              type="button"
              onClick={resetDemo}
              className="self-start py-1.5 font-sans text-[13px] font-semibold text-muted transition-colors hover:text-accent-strong"
            >
              ← ask another question
            </button>
          )}
        </div>

        {/* Composer — functional */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-2.5 border-t border-surface-line bg-surface px-4 py-3.5"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={busy}
            aria-label="Ask the demo assistant a question"
            placeholder="Ask about shipping, returns, orders…"
            className="min-w-0 flex-1 rounded-[10px] bg-bg px-4 py-3 text-[13.5px] text-fg outline-none placeholder:text-muted focus:ring-2 focus:ring-[rgba(255,90,31,0.4)] disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send question"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] bg-accent text-on-accent transition-colors hover:bg-accent-bright disabled:opacity-40"
          >
            ↑
          </button>
        </form>
      </div>
      <div className="mt-3.5 text-center font-mono text-[11.5px] text-muted">
        Live demo — a fictional store, sample data. Tap a question or type your own.
      </div>
    </div>
  );
}
