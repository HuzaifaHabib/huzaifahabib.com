import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Uses",
  description:
    "The tools and stack Huzaifa Habib reaches for — AI/RAG, backend, frontend, and cloud — when building production AI systems.",
  alternates: { canonical: "/uses" },
};

const GROUPS = [
  {
    num: "01",
    title: "AI & retrieval",
    items: ["LangChain", "OpenAI Agents SDK", "OpenAI API", "ChromaDB", "Llama 3.3 (Groq)", "RAG pipelines", "prompt & eval design"],
  },
  {
    num: "02",
    title: "Backend",
    items: ["Python", "FastAPI", "Flask", "Node.js", "Express", "PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    num: "03",
    title: "Frontend",
    items: ["React", "Next.js", "Angular", "TypeScript", "Redux", "Tailwind", "Material UI", "D3.js"],
  },
  {
    num: "04",
    title: "Cloud & ops",
    items: ["AWS (Lambda, S3, EC2, ECS, SES)", "Docker", "Google Cloud", "Firebase", "Cloudflare", "Stripe", "QuickBooks", "Shopify"],
  },
];

export default function UsesPage() {
  return (
    <>
      <section className="container-site pb-8 pt-[88px]">
        <div className="eyebrow mb-6">Uses</div>
        <h1 className="mb-7 max-w-[16ch] font-display text-[clamp(44px,7vw,96px)] font-extrabold leading-[0.96] tracking-[-0.035em]">
          The tools I reach <span className="text-muted">for.</span>
        </h1>
        <p className="max-w-[52ch] text-[17px] leading-relaxed text-body">
          Not a gadget list — the working stack behind the AI systems, integrations, and
          full-stack products I ship. Chosen because they hold up in production.
        </p>
      </section>

      <section className="container-site pb-24 pt-8">
        {GROUPS.map((g) => (
          <div
            key={g.num}
            className="grid grid-cols-1 gap-8 border-t border-line py-12 nav:grid-cols-[180px_1fr]"
          >
            <div className="flex items-baseline gap-4">
              <span className="font-display text-[44px] font-extrabold leading-none text-line">
                {g.num}
              </span>
              <span className="font-display text-[22px] font-bold tracking-[-0.015em]">
                {g.title}
              </span>
            </div>
            <div className="flex flex-wrap gap-2 self-center">
              {g.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
        <div className="border-t border-line" />
        <p className="mt-8 max-w-[56ch] text-[15px] leading-relaxed text-body">
          Curious whether one of these is right for your problem?{" "}
          <Link href={site.cta.href} className="text-accent-strong hover:underline">
            Book a free 20-minute call
          </Link>{" "}
          and I&rsquo;ll tell you honestly.
        </p>
      </section>
    </>
  );
}
