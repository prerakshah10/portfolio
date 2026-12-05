"use client";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/** Sticky "On this page" list; highlights the section being read. */
export function CaseNav({ items }: { items: { id: string; label: string }[] }) {
  const [cur, setCur] = useState(items[0]?.id);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCur(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    items.forEach((i) => { const el = document.getElementById(i.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="mono border-l border-rule">
      <p className="mb-3 ml-4 text-fg2">On this page</p>
      <ol>
        {items.map((i, n) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              aria-current={cur === i.id ? "true" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-2 pl-4 transition-colors duration-200",
                cur === i.id ? "border-accent text-accent" : "border-transparent text-fg2 hover:text-fg",
              )}
            >
              {String(n + 1).padStart(2, "0")} {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
