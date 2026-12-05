"use client";
import { useMemo } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { LayoutGrid, List } from "lucide-react";
import { CATEGORIES, categoryLabel, PROJECTS, type Category } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { ProjectRow } from "@/components/ui/ProjectRow";
import { useUrlParams } from "@/lib/useUrlParams";

type Filter = "all" | Category;
type View = "list" | "grid";
type Sort = "default" | "az";

/** Search and sort appear once the archive is big enough to need them. */
const SHOW_TOOLS = PROJECTS.length > 12;
const ease = [0.2, 0.7, 0.2, 1] as const;

export function ProjectArchive() {
  const reduce = useReducedMotion();
  const [params, setParam] = useUrlParams();

  // Filter, layout, search and sort live in the URL, so any view can be shared.
  const f = params.get("filter");
  const filter: Filter = f && f in CATEGORIES ? (f as Category) : "all";
  const view: View = params.get("view") === "grid" ? "grid" : "list";
  const q = SHOW_TOOLS ? params.get("q") ?? "" : "";
  const sort: Sort = SHOW_TOOLS && params.get("sort") === "az" ? "az" : "default";
  const setFilter = (v: Filter) => setParam("filter", v === "all" ? null : v);
  const setView = (v: View) => setParam("view", v === "list" ? null : v);
  const setQ = (v: string) => setParam("q", v || null);
  const setSort = (v: Sort) => setParam("sort", v === "default" ? null : v);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PROJECTS.length };
    for (const k of Object.keys(CATEGORIES)) c[k] = PROJECTS.filter((p) => p.categories.includes(k as Category)).length;
    return c;
  }, []);

  const items = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const list = PROJECTS.filter(
      (p) =>
        (filter === "all" || p.categories.includes(filter)) &&
        (!needle || `${p.title} ${p.summary} ${p.stack.join(" ")} ${categoryLabel(p)}`.toLowerCase().includes(needle)),
    );
    return sort === "az" ? [...list].sort((a, b) => a.title.localeCompare(b.title)) : list;
  }, [filter, q, sort]);

  const anim = reduce
    ? {}
    : {
        layout: true,
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 8, transition: { duration: 0.2 } },
        transition: { duration: 0.45, ease },
      };

  const chips: Filter[] = ["all", ...(Object.keys(CATEGORIES) as Category[]).filter((k) => counts[k] > 0)];

  return (
    <div>
      <div className="sticky top-[62px] z-20 flex flex-wrap items-center justify-between gap-4 border-b border-fg bg-bg py-4 transition-colors">
        <div className="mono flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {chips.map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>
              {k === "all" ? "All" : CATEGORIES[k]}
              <sup className="ml-1 opacity-70">{counts[k]}</sup>
            </button>
          ))}
        </div>
        <div className="mono flex flex-wrap items-center gap-2.5">
          {SHOW_TOOLS && (
            <>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search…"
                aria-label="Search projects"
                className="w-48 rounded-full border border-rule bg-transparent px-4 py-2 outline-none transition-colors focus:border-accent"
              />
              <div className="seg" role="group" aria-label="Sort">
                <button type="button" aria-pressed={sort === "default"} onClick={() => setSort("default")}>Newest</button>
                <button type="button" aria-pressed={sort === "az"} onClick={() => setSort("az")}>A–Z</button>
              </div>
            </>
          )}
          <div className="seg" role="group" aria-label="Layout">
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>
              <List size={14} aria-hidden /> List
            </button>
            <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
              <LayoutGrid size={14} aria-hidden /> Grid
            </button>
          </div>
        </div>
      </div>

      <p className="mono mt-5 text-fg2" aria-live="polite">
        Showing {items.length} of {PROJECTS.length}
      </p>

      <LayoutGroup>
        {items.length === 0 ? (
          <p className="serif py-20 text-center text-4xl italic text-fg2">Nothing matches — try another filter.</p>
        ) : view === "list" ? (
          <ul className="mt-2">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((p) => (
                <motion.li key={p.slug} {...anim}>
                  <ProjectRow project={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <ul className="mt-8 grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))]">
            <AnimatePresence mode="popLayout" initial={false}>
              {items.map((p) => (
                <motion.li key={p.slug} {...anim} className="h-full">
                  <ProjectCard project={p} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </LayoutGroup>
    </div>
  );
}
