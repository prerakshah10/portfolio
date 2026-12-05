import Link from "next/link";
import { type Project } from "@/content/projects";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { val } from "@/lib/todo";

/** Compact project card: short cover banner, title, two-line summary, stack tags. Same size for every project. */
export function ProjectCard({ project: p }: { project: Project }) {
  const year = val(p.year);
  return (
    <Link
      href={`/work/${p.slug}/`}
      className="card group flex h-full flex-col overflow-hidden rounded-[4px] border border-rule bg-bg"
    >
      <ProjectCover project={p} size="sm" className="aspect-[5/2] !rounded-none !border-0 !border-b !border-rule" />
      <div className="flex flex-1 flex-col p-5">
        {year && <p className="mono mb-2 text-fg2">{year}</p>}
        <h3 className="serif hover-accent mb-2 text-[26px] leading-[1.1]">{p.title}</h3>
        <p className="mb-4 line-clamp-2 text-[15px] text-fg2">{p.summary}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {p.stack.slice(0, 4).map((s) => (
            <li key={s} className="rounded-full border border-rule px-2.5 py-1 text-[12px] text-fg2">{s}</li>
          ))}
        </ul>
        <span className="mono mt-5 flex items-center justify-between border-t border-rule pt-4 text-fg2 transition-colors duration-200 group-hover:text-accent">
          Case study <span className="arr">→</span>
        </span>
      </div>
    </Link>
  );
}
