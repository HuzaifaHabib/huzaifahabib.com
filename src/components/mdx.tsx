import type { Components } from "react-markdown";
import Link from "next/link";

/** Prose styling for rendered post bodies (react-markdown component map).
 *  `node` is stripped so it never lands on a DOM element. */
export const markdownComponents: Components = {
  h2: ({ node: _n, ...props }) => (
    <h2 className="mb-4 mt-12 font-display text-[28px] font-bold tracking-[-0.015em] text-fg" {...props} />
  ),
  h3: ({ node: _n, ...props }) => (
    <h3 className="mb-3 mt-8 font-display text-[22px] font-bold tracking-[-0.01em] text-fg" {...props} />
  ),
  p: ({ node: _n, ...props }) => <p className="mb-6 text-[17px] leading-[1.75] text-body" {...props} />,
  ul: ({ node: _n, ...props }) => (
    <ul className="mb-6 list-disc pl-6 text-[17px] leading-[1.75] text-body" {...props} />
  ),
  ol: ({ node: _n, ...props }) => (
    <ol className="mb-6 list-decimal pl-6 text-[17px] leading-[1.75] text-body" {...props} />
  ),
  li: ({ node: _n, ...props }) => <li className="mb-2" {...props} />,
  blockquote: ({ node: _n, ...props }) => (
    <blockquote
      className="mb-6 rounded-[0_8px_8px_0] border-l-2 border-accent bg-surface px-6 py-5 text-[15.5px] leading-[1.65] text-body [&>p]:mb-0 [&>p]:text-[15.5px]"
      {...props}
    />
  ),
  code: ({ node: _n, ...props }) => (
    <code className="rounded-sm bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-fg" {...props} />
  ),
  a: ({ node: _n, href = "#", ...props }) => {
    const external = href.startsWith("http");
    return external ? (
      <a href={href} className="text-accent-strong underline-offset-2 hover:underline" target="_blank" rel="noreferrer" {...props} />
    ) : (
      <Link href={href} className="text-accent-strong underline-offset-2 hover:underline" {...props} />
    );
  },
};
