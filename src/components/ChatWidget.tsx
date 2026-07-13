"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Signature element #2 (landing hero): the live demo assistant. A scripted
 * typewriter simulation — 3 clickable questions, a typing indicator, a
 * character-by-character answer, an expandable source, and graceful reset.
 *
 * It is honest about being a demo on sample data for a fictional store
 * (spec §11). The scripted content is structured so a real RAG backend can
 * later replace `askQuestion` without touching the markup.
 */
type QA = {
  text: string;
  answer: string;
  source: string;
  sourceDoc: string;
  quote: string;
};

const QA_LIST: QA[] = [
  {
    text: "Where’s my order #1234?",
    answer:
      "Order #1234 shipped yesterday via UPS and should arrive in 2–3 business days. I can send the tracking link to your email if you’d like.",
    source: "Order tracking",
    sourceDoc: "northwind.com/orders · live lookup",
    quote:
      "Orders ship within 1 business day. Tracking numbers are issued at dispatch and delivery takes 2–5 business days within the US.",
  },
  {
    text: "Can I return a worn jacket?",
    answer:
      "Yes — items can be returned within 30 days as long as the tags are still attached. Want me to start the return for you?",
    source: "Returns policy",
    sourceDoc: "returns-policy.md · section 2",
    quote:
      "Items may be returned within 30 days of delivery provided original tags remain attached and the item shows no damage beyond normal try-on wear.",
  },
  {
    text: "Do you ship to Canada?",
    answer:
      "We do. Shipping to Canada takes 5–8 business days, and duties are calculated at checkout so there are no surprises at the door.",
    source: "Shipping policy",
    sourceDoc: "shipping-policy.md · international",
    quote:
      "International orders to Canada are delivered in 5–8 business days. All duties and taxes are shown and collected at checkout.",
  },
];

type ChatState = "idle" | "typing" | "answering" | "done";

export function ChatWidget() {
  const [chatState, setChatState] = useState<ChatState>("idle");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [typedCount, setTypedCount] = useState(0);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [caretOn, setCaretOn] = useState(true);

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

  function askQuestion(index: number) {
    if (typerRef.current) clearInterval(typerRef.current);
    setChatState("typing");
    setActiveIndex(index);
    setTypedCount(0);
    setSourceOpen(false);

    typingTimeoutRef.current = setTimeout(() => {
      setChatState("answering");
      const full = QA_LIST[index].answer;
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
    setActiveIndex(null);
    setTypedCount(0);
    setSourceOpen(false);
  }

  const active = activeIndex !== null ? QA_LIST[activeIndex] : null;
  const showPrompts = chatState === "idle";
  const hasAsked = chatState !== "idle";
  const isTyping = chatState === "typing";
  const showAnswer = chatState === "answering" || chatState === "done";
  const answerDone = chatState === "done";
  const typedAnswer = active ? active.answer.slice(0, typedCount) : "";

  return (
    <div className="w-full max-w-[440px]">
      <div className="overflow-hidden rounded-widget border border-line bg-surface shadow-widget">
        {/* Header */}
        <div className="flex items-center gap-3 bg-ink px-5 py-[18px] text-on-ink">
          <div className="grid h-9 w-9 place-items-center rounded-[8px] bg-accent font-display text-[15px] font-extrabold text-white">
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
              Hi — I&rsquo;m Northwind&rsquo;s assistant. Ask me anything about orders, shipping, or returns.
            </div>
          </div>

          {/* Idle prompts */}
          {showPrompts && (
            <div className="mt-0.5 flex flex-col gap-2">
              {QA_LIST.map((q, i) => (
                <button
                  key={q.text}
                  type="button"
                  onClick={() => askQuestion(i)}
                  className="min-h-11 rounded-[10px] border border-line bg-surface px-4 py-3 text-left font-sans text-sm font-medium text-fg transition-all hover:translate-x-[3px] hover:border-accent hover:bg-accent-callout"
                >
                  {q.text}
                </button>
              ))}
            </div>
          )}

          {/* Asked question bubble */}
          {hasAsked && active && (
            <div className="max-w-[85%] animate-msgIn self-end rounded-[12px_12px_3px_12px] bg-ink px-[15px] py-[11px] text-sm text-on-ink">
              {active.text}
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

          {/* Answer */}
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
                    className="flex animate-msgIn items-center gap-1.5 bg-transparent px-0.5 py-2 font-mono text-[11.5px] text-accent"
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

          {answerDone && (
            <button
              type="button"
              onClick={resetDemo}
              className="self-start py-1.5 font-sans text-[13px] font-semibold text-muted transition-colors hover:text-accent"
            >
              ← ask another question
            </button>
          )}
        </div>

        {/* Composer (visual only in the demo) */}
        <div className="flex items-center gap-2.5 border-t border-surface-line bg-surface px-4 py-3.5">
          <div className="flex-1 rounded-[10px] bg-bg px-4 py-3 text-[13.5px] text-muted">
            Ask about shipping, returns, orders…
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-[10px] bg-accent text-white" aria-hidden="true">
            ↑
          </div>
        </div>
      </div>
      <div className="mt-3.5 text-center font-mono text-[11.5px] text-muted">
        Live demo — a fictional store, sample data. Yours would run on your real policies.
      </div>
    </div>
  );
}
