import Link from "next/link";
import { categoryLabel, projectIndex, type Project } from "@/content/projects";
import { val } from "@/lib/todo";

export function ProjectRow({ project }: { project: Project }) {
  const year = val(project.year);
  return (
    <Link
      href={`/work/${project.slug}/`}
      className="row -mx-4 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-b border-rule px-4 py-6"
    >
      <span className="mono w-10 text-fg2">{projectIndex(project)}</span>
      <span className="serif row-title flex-[1_1_300px] text-[clamp(28px,3vw,36px)] leading-[1.1]">{project.title}</span>
      <span className="mono flex-[0_1_240px] text-fg2">{categoryLabel(project)}</span>
      <span className="mono flex-[0_1_200px] text-fg2 max-md:hidden">{project.stack.slice(0, 3).join(" · ")}</span>
      {year && <span className="mono w-12 text-fg2">{year}</span>}
      <span className="arr text-2xl" aria-hidden>→</span>
    </Link>
  );
}
