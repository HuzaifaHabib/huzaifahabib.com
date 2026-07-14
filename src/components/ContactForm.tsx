"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

/** Message form for /contact. Posts to /api/contact, which forwards to the
 *  configured endpoint (or acknowledges in demo mode). */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-card border border-line bg-surface p-10 shadow-[0_24px_64px_rgba(20,24,31,0.08)]">
        <div className="py-12 text-center">
          <div className="mx-auto mb-6 grid h-14 w-14 place-items-center rounded-full bg-accent text-2xl text-on-accent">
            ✓
          </div>
          <div className="mb-3 font-display text-[24px] font-bold tracking-[-0.015em]">
            Got it. Talk soon.
          </div>
          <div className="mx-auto max-w-[36ch] text-[15px] leading-relaxed text-body">
            I&rsquo;ll reply within one business day with a couple of times for the call. Check your inbox.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-card border border-line bg-surface p-10 shadow-[0_24px_64px_rgba(20,24,31,0.08)]">
      <div className="mb-2 font-display text-[22px] font-bold tracking-[-0.015em]">
        Send a message
      </div>
      <p className="mb-7 text-sm leading-relaxed text-muted">
        Tell me what you&rsquo;re working on and I&rsquo;ll reply within one business day with a couple of times for the call.
      </p>
      <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
        <div>
          <label htmlFor="name" className="field-label">Name</label>
          <input id="name" name="name" required placeholder="Jane Doe" className="field" />
        </div>
        <div>
          <label htmlFor="email" className="field-label">Email</label>
          <input id="email" name="email" type="email" required placeholder="jane@yourstore.com" className="field" />
        </div>
        <div>
          <label htmlFor="storeUrl" className="field-label">
            Store / company URL{" "}
            <span className="normal-case tracking-normal text-muted">(optional)</span>
          </label>
          <input id="storeUrl" name="storeUrl" placeholder="yourstore.com" className="field" />
        </div>
        <div>
          <label htmlFor="message" className="field-label">What&rsquo;s eating your time?</label>
          <textarea
            id="message"
            name="message"
            required
            rows={4}
            placeholder="e.g. we answer 'where's my order' forty times a week…"
            className="field resize-y"
          />
        </div>

        {status === "error" && (
          <p role="alert" className="text-sm text-error">
            {error}
          </p>
        )}

        <button type="submit" disabled={status === "sending"} className="btn btn-primary disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send — I reply within one business day"}
        </button>
      </form>
    </div>
  );
}
