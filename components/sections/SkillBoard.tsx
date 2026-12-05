"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Briefcase, FolderGit2 } from "lucide-react";
import type { SkillUsage } from "@/lib/skillUsage";
import { SkillLogo } from "@/components/ui/SkillLogo";
import { TodoNote } from "@/components/ui/Todo";
import { isTodo, SHOW_TODOS, type Maybe } from "@/lib/todo";
import { cn } from "@/lib/cn";

export type SkillData = { name: string; icon: string; note?: Maybe; usage: SkillUsage };
export type SkillGroupData = { label: string; items: SkillData[] };
type Ref = { g: number; i: number };

const ease = [0.2, 0.7, 0.2, 1] as const;
const keysOf = (s: SkillData) => [...s.usage.roles.map((r) => `r:${r.company}`), ...s.usage.projects.map((p) => `p:${p.slug}`)];

/** Logo tiles grouped by area. Pick one to see where it was used, and what it was used with. */
export function SkillBoard({ groups }: { groups: SkillGroupData[] }) {
  const [sel, setSel] = useState<Ref>({ g: 0, i: 0 });
  const skill = groups[sel.g].items[sel.i];
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  // Skills that share a job or a project with the selected one, most shared first.
  const related = useMemo(() => {
    const mine = new Set(keysOf(skill));
    const out: (Ref & { n: number })[] = [];
    groups.forEach((g, gi) =>
      g.items.forEach((s, i) => {
        if (s === skill) return;
        const n = keysOf(s).filter((k) => mine.has(k)).length;
        if (n) out.push({ g: gi, i, n });
      }),
    );
    return out.sort((a, b) => b.n - a.n).slice(0, 8);
  }, [groups, skill]);
  const isRelated = (gi: number, i: number) => related.some((r) => r.g === gi && r.i === i);

  const panel = (
    <Where
      s={skill}
      group={groups[sel.g].label}
      related={related.map((r) => ({ ...r, s: groups[r.g].items[r.i] }))}
      onPick={setSel}
    />
  );

  return (
    <>
      <p className="mb-8 max-w-[62ch] text-fg2" data-rv>
        {total} tools across {groups.length} areas. Pick any one to see where I&apos;ve used it — and what I used it with.
      </p>
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="border-b border-rule" data-rv>
          {groups.map((g, gi) => (
            <div key={g.label} className="grid gap-4 border-t border-rule py-6 md:grid-cols-[180px_minmax(0,1fr)]">
              <h3 className="mono pt-1 text-fg2">
                {g.label} <sup className="opacity-70">{g.items.length}</sup>
              </h3>
              <ul className="grid gap-2 [grid-template-columns:repeat(auto-fill,minmax(104px,1fr))]">
                {g.items.map((s, i) => (
                  <li key={s.name}>
                    <button
                      type="button"
                      className="skill"
                      data-related={isRelated(gi, i) || undefined}
                      aria-pressed={sel.g === gi && sel.i === i}
                      aria-controls="skill-where"
                      onClick={() => setSel({ g: gi, i })}
                    >
                      <SkillLogo icon={s.icon} size={30} className="skill-img" />
                      <span className="skill-name">{s.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {sel.g === gi && <div className="md:col-start-2 lg:hidden" aria-live="polite">{panel}</div>}
            </div>
          ))}
        </div>
        <aside id="skill-where" className="sticky top-24 max-lg:hidden" aria-live="polite">
          <p className="mono mb-3 flex items-center justify-between text-fg2">
            Where I used it
            <span className="flex items-center gap-1.5"><span className="inline-block size-2 rounded-full bg-accent" /> related</span>
          </p>
          {panel}
        </aside>
      </div>
    </>
  );
}

function Where({
  s,
  group,
  related,
  onPick,
}: {
  s: SkillData;
  group: string;
  related: (Ref & { s: SkillData })[];
  onPick: (r: Ref) => void;
}) {
  const reduce = useReducedMotion();
  const { roles, projects } = s.usage;
  const note = isTodo(s.note) ? undefined : s.note;

  const list = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.05, delayChildren: reduce ? 0 : 0.1 } },
  };
  const item = reduce
    ? { hidden: { opacity: 1 }, show: { opacity: 1 } }
    : { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } } };

  return (
    <div className="overflow-hidden rounded-[3px] border border-rule bg-surface">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={s.name}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -6, transition: { duration: 0.15 } }}
          transition={{ duration: 0.3, ease }}
          className="p-6"
        >
          <div className="flex items-center gap-4">
            <motion.span
              className="grid size-16 shrink-0 place-items-center rounded-[3px] border border-rule bg-bg"
              initial={reduce ? false : { scale: 0.8, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <SkillLogo icon={s.icon} size={38} />
            </motion.span>
            <span className="min-w-0">
              <span className="mono block text-fg2">{group}</span>
              <span className="serif mt-1 block text-[30px] leading-[1.05]">{s.name}</span>
            </span>
          </div>

          {(roles.length > 0 || projects.length > 0) && (
            <div className="mono mt-5 flex gap-2">
              {roles.length > 0 && (
                <span className="rounded-full bg-accent-soft px-3 py-1.5 text-accent">
                  {roles.length} {roles.length === 1 ? "role" : "roles"}
                </span>
              )}
              {projects.length > 0 && (
                <span className="rounded-full bg-accent-soft px-3 py-1.5 text-accent">
                  {projects.length} {projects.length === 1 ? "project" : "projects"}
                </span>
              )}
            </div>
          )}

          <motion.div variants={list} initial="hidden" animate="show">
            {roles.length > 0 && (
              <div className="mt-6">
                <p className="mono mb-2 flex items-center gap-2 text-fg2"><Briefcase size={13} aria-hidden /> At work</p>
                <ul className="border-l border-accent-line">
                  {roles.map((r) => (
                    <motion.li key={r.company} variants={item} className="relative py-1.5 pl-4 text-[15px]">
                      <span className="absolute top-[13px] -left-[4px] size-[7px] rounded-full bg-accent" aria-hidden />
                      <span className="mono mr-2 text-fg2">{r.when}</span>
                      {r.company}
                      <span className="block text-[13px] text-fg2">{r.title}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {projects.length > 0 && (
              <div className="mt-6">
                <p className="mono mb-2 flex items-center gap-2 text-fg2"><FolderGit2 size={13} aria-hidden /> In projects</p>
                <ul className="space-y-1.5">
                  {projects.map((p) => (
                    <motion.li key={p.slug} variants={item}>
                      <Link
                        href={`/work/${p.slug}/`}
                        className="flex items-center justify-between gap-3 rounded-[3px] border border-rule bg-bg px-3.5 py-2.5 text-[15px] transition-colors duration-200 hover:border-accent hover:text-accent"
                      >
                        {p.title} <span className="arr">→</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}

            {note && <motion.p variants={item} className="mt-6 text-[15px] text-fg2">{note}</motion.p>}
            {SHOW_TODOS && isTodo(s.note) && <div className="mt-6"><TodoNote value={s.note} /></div>}

            {related.length > 0 && (
              <motion.div variants={item} className="mt-6 border-t border-rule pt-5">
                <p className="mono mb-3 text-fg2">Used together with</p>
                <ul className="flex flex-wrap gap-1.5">
                  {related.map((r) => (
                    <li key={r.s.name}>
                      <button
                        type="button"
                        onClick={() => onPick({ g: r.g, i: r.i })}
                        className={cn(
                          "flex items-center gap-1.5 rounded-full border border-rule bg-bg py-1 pr-3 pl-1.5 text-[13px] transition-colors duration-200 hover:border-accent hover:text-accent",
                        )}
                      >
                        <SkillLogo icon={r.s.icon} size={16} /> {r.s.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
