import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 20-minute call. Tell me what you're building or what's eating your time — I'll tell you honestly whether it's worth automating.",
  alternates: { canonical: "/contact" },
};

const calendly = process.env.NEXT_PUBLIC_CALENDLY_URL;

export default function ContactPage() {
  return (
    <section className="container-site grid items-start gap-[72px] pb-24 pt-[88px] [grid-template-columns:1fr] nav:[grid-template-columns:1fr_0.9fr]">
      <div>
        <div className="eyebrow mb-6">Contact</div>
        <h1 className="mb-7 max-w-[12ch] font-display text-[clamp(40px,6.4vw,88px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          Twenty minutes. No pitch.
        </h1>
        <p className="mb-10 max-w-[44ch] text-[17px] leading-[1.65] text-body">
          Tell me what you&rsquo;re building or what&rsquo;s eating your time. I&rsquo;ll tell you honestly whether it&rsquo;s worth automating — and if it isn&rsquo;t, I&rsquo;ll say so and save us both the project.
        </p>

        {calendly ? (
          <div className="mb-10">
            <a href={calendly} target="_blank" rel="noreferrer" className="btn btn-primary">
              {site.cta.label}
            </a>
            <p className="mt-3 text-sm text-muted">Pick a time that works — or send a message instead.</p>
          </div>
        ) : (
          <p className="mb-10 max-w-[46ch] text-[15px] leading-relaxed text-muted">
            Send the note and I&rsquo;ll reply within one business day with a couple of times for the call. No calendar gymnastics.
          </p>
        )}

        <div className="flex max-w-[440px] flex-col">
          <a
            href={`mailto:${site.email}`}
            className="flex items-baseline justify-between gap-4 border-t border-line py-5 no-underline transition-all hover:pl-2.5"
          >
            <span className="font-mono text-xs text-muted">Email</span>
            <span className="text-[15px] font-semibold text-fg">{site.email}</span>
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="flex items-baseline justify-between gap-4 border-t border-line py-5 no-underline transition-all hover:pl-2.5"
          >
            <span className="font-mono text-xs text-muted">LinkedIn</span>
            <span className="text-[15px] font-semibold text-fg">/in/huzaifahabib</span>
          </a>
          <div className="flex items-baseline justify-between gap-4 border-y border-line py-5">
            <span className="font-mono text-xs text-muted">Timezone</span>
            <span className="text-[15px] text-body">Karachi (UTC+5) · EU mornings · US afternoons</span>
          </div>
        </div>
      </div>

      <ContactForm />
    </section>
  );
}
