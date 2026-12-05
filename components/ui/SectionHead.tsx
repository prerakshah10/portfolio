import type { ReactNode } from "react";

export function SectionHead({ id, index, label, children }: { id: string; index: string; label: string; children: ReactNode }) {
  return (
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4" data-rv>
      <h2 id={id} className="h2">{children}</h2>
      <span className="mono text-fg2">({index}) — {label}</span>
    </div>
  );
}
