import type { ReactNode } from "react";

/** Line-mask reveal. Each child line slides up; staggered. Content is in the HTML either way. */
export function Lines({ lines, step = 0.1, delay = 0 }: { lines: ReactNode[]; step?: number; delay?: number }) {
  return (
    <>
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span style={{ transitionDelay: `${delay + i * step}s` }}>{l}</span>
        </span>
      ))}
    </>
  );
}
