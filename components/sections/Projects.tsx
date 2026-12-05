import Link from "next/link";
import { PROJECTS } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHead } from "@/components/ui/SectionHead";

/** How many projects the home page shows; the rest are one click away in /work/. */
const HOME_LIMIT = 6;

/** Every project gets the same card — none is ranked above another. Newest first. */
export function Projects() {
  const shown = PROJECTS.slice(0, HOME_LIMIT);
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead id="work-title" index="01" label="Projects">
          Things I&apos;ve <em className="text-accent">built</em>
        </SectionHead>

        <ul className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr))] lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.slug} data-rv>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>

        <Link
          href="/work/"
          data-rv
          className="mt-10 flex items-center justify-between gap-4 rounded-[2px] border border-rule bg-surface px-7 py-6 transition-colors duration-200 hover:border-accent hover:bg-accent-soft"
        >
          <span>
            <span className="mono mb-1.5 block text-fg2">Archive — filter by category, list or grid</span>
            <span className="serif text-[clamp(28px,3vw,40px)] leading-none">
              {PROJECTS.length > HOME_LIMIT ? <>View all projects <em className="text-accent">({PROJECTS.length})</em></> : <>Browse the <em className="text-accent">archive</em></>}
            </span>
          </span>
          <span className="arr text-3xl" aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
