"use client";
import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { ROLES, yearSpan, type Role } from "@/content/experience";
import { TodoNote } from "@/components/ui/Todo";
import { isTodo, SHOW_TODOS } from "@/lib/todo";
import { cn } from "@/lib/cn";

/**
 * Roles as accessible disclosures. The sticky column shows the role in view
 * (full year range) and a clickable mini-timeline of every role.
 */
export function RoleList() {
  // A role has details to show unless they're still a placeholder (production hides those).
  const hasBody = (i: number) => !isTodo(ROLES[i].bullets) || SHOW_TODOS;
  const withBody = ROLES.map((_, i) => i).filter(hasBody);
  const [open, setOpen] = useState<Set<number>>(() => new Set(withBody.slice(0, 1)));
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setCurrent(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const toggle = (i: number) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(i)) n.delete(i);
      else { n.add(i); setCurrent(i); }
      return n;
    });
  const allOpen = withBody.every((i) => open.has(i));
  const jump = (i: number) => {
    setCurrent(i);
    if (hasBody(i)) setOpen((s) => new Set(s).add(i));
    refs.current[i]?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
  };

  const role = ROLES[current];
  const first = ROLES[ROLES.length - 1].startYear;

  return (
    <div className="grid items-start gap-x-14 gap-y-10 md:grid-cols-[minmax(220px,300px)_minmax(0,1fr)]">
      <div className="top-24 md:sticky">
        <span className="mono text-fg2">(04) — Experience</span>
        <h2 id="experience-title" className="serif mt-3 text-[clamp(40px,5vw,76px)] leading-none">
          Where I&apos;ve <em className="text-accent">worked</em>
        </h2>
        <p className="mono mt-3 text-fg2">{ROLES.length} roles · since {first}</p>

        <div className="mt-8 rounded-[3px] border border-rule bg-surface p-5 max-md:hidden" aria-hidden>
          <span key={current} className="block motion-safe:animate-[yr_.45s_cubic-bezier(.2,.7,.2,1)]">
            <span className="serif block text-[clamp(44px,4.4vw,64px)] leading-none text-accent">{yearSpan(role)}</span>
            <span className="mt-2 block text-[15px]">{role.company}</span>
            <span className="mono block text-[11px] text-fg2">{role.title}</span>
          </span>
        </div>

        <nav aria-label="Jump to a role" className="mt-6 max-md:hidden">
          <ol className="relative border-l border-rule">
            {ROLES.map((r, i) => (
              <li key={r.company + r.start}>
                <button
                  type="button"
                  onClick={() => jump(i)}
                  className={cn(
                    "relative flex w-full items-baseline gap-3 py-1.5 pl-5 text-left text-[13px] transition-colors duration-200",
                    current === i ? "text-accent" : "text-fg2 hover:text-fg",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-1/2 -left-[4.5px] size-2 -translate-y-1/2 rounded-full border transition-all duration-300",
                      current === i ? "scale-125 border-accent bg-accent" : "border-rule bg-bg",
                    )}
                    aria-hidden
                  />
                  <span className="mono w-[4.75rem] shrink-0 whitespace-nowrap">{yearSpan(r)}</span>
                  <span className="truncate">{r.company}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <div className="min-w-0">
        {withBody.length > 1 && (
          <div className="mb-3 flex justify-end">
            <button
              type="button"
              className="mono ul text-fg2"
              onClick={() => setOpen(allOpen ? new Set() : new Set(withBody))}
            >
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          </div>
        )}
        <ol className="border-t border-fg">
          {ROLES.map((r, i) => {
            const isOpen = open.has(i);
            return (
              <li
                key={r.company + r.start}
                ref={(el) => { refs.current[i] = el; }}
                data-i={i}
                className={cn("scroll-mt-28 border-b border-rule transition-colors duration-300", isOpen && "bg-accent-soft/40")}
              >
                <h3>
                  {hasBody(i) ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`role-${i}`}
                      onClick={() => toggle(i)}
                      className="group grid w-full grid-cols-[72px_minmax(0,1fr)_auto] items-baseline gap-4 px-3 py-6 text-left sm:grid-cols-[96px_minmax(0,1fr)_auto]"
                    >
                      <RoleHead r={r} active={current === i} />
                      <span
                        className={cn(
                          "grid size-9 place-items-center self-center rounded-full border transition-all duration-300",
                          isOpen ? "rotate-45 border-accent bg-accent text-on-accent" : "border-rule group-hover:border-accent group-hover:text-accent",
                        )}
                        aria-hidden
                      >
                        <Plus size={18} />
                      </span>
                    </button>
                  ) : (
                    <div className="grid grid-cols-[72px_minmax(0,1fr)] items-baseline gap-4 px-3 py-6 sm:grid-cols-[96px_minmax(0,1fr)]">
                      <RoleHead r={r} active={current === i} />
                    </div>
                  )}
                </h3>
                {hasBody(i) && (
                  <div id={`role-${i}`} className="disclose" data-open={isOpen}>
                    <div>
                      <div className="pr-3 pb-7 pl-3 sm:pl-[calc(96px+1.75rem)]">
                        {isTodo(r.bullets) ? (
                          <TodoNote value={r.bullets} />
                        ) : (
                          <ul className="max-w-[66ch] space-y-2">
                            {r.bullets.map((b, j) => (
                              <li key={j} className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-accent">
                                {b}
                              </li>
                            ))}
                          </ul>
                        )}
                        {r.note && <p className="mt-4"><TodoNote value={r.note} /></p>}
                      </div>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function RoleHead({ r, active }: { r: Role; active: boolean }) {
  return (
    <>
      <span className={cn("mono transition-colors duration-300", active ? "text-accent" : "text-fg2")}>{yearSpan(r)}</span>
      <span className="min-w-0">
        <span className="serif block text-[clamp(26px,2.6vw,34px)] leading-[1.1] transition-colors duration-200 group-hover:text-accent">
          {r.company}
        </span>
        <span className="mt-1 block text-[15px]">{r.title}</span>
        <span className="mono block text-[11px] text-fg2">
          {r.location} · {r.start} — {r.end}
        </span>
      </span>
    </>
  );
}
