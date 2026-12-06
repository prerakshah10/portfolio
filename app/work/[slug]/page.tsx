import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categoryLabel, getProject, PROJECTS, projectIndex } from "@/content/projects";
import { SITE } from "@/content/site";
import { ProjectCover } from "@/components/ui/ProjectCover";
import { TodoNote, Txt } from "@/components/ui/Todo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Lines } from "@/components/motion/Lines";
import { CaseNav } from "@/components/sections/CaseNav";
import { MiniFooter } from "@/components/layout/MiniFooter";
import { SkillLogo } from "@/components/ui/SkillLogo";
import { skillForTerm } from "@/lib/skillUsage";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { isTodo, SHOW_TODOS } from "@/lib/todo";
import { abs, personId } from "@/lib/schema";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

/** Fit a meta description in ~160 chars: cut at the last whole word and end with "…", never mid-word. */
function clip(s: string, max = 160) {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,.;:—-]+$/, "")}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: clip(
      [`${p.summary} Built with ${p.stack.join(", ")}. A project by ${SITE.name}.`, `${p.summary} Built with ${p.stack.join(", ")}.`].find(
        (d) => d.length <= 160,
      ) ?? `${p.summary} Built with ${p.stack.join(", ")}.`,
    ),
    alternates: { canonical: "./" },
    openGraph: { type: "article", url: "./", title: `${p.title} — ${SITE.name}` },
  };
}

export default async function CaseStudy({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const i = PROJECTS.indexOf(p);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const [firstWord, ...rest] = p.title.split(" ");
  const facts = [
    { k: "Role", v: p.role },
    { k: "Year", v: p.year },
    { k: "Type", v: categoryLabel(p) },
    { k: "Outcome", v: p.outcome },
  ]
    // Unconfirmed facts show as notes in dev and are left out of production.
    .filter((r) => !isTodo(r.v) || SHOW_TODOS);
  const stack = p.stack.map((term) => ({ term, icon: skillForTerm(term)?.icon }));
  const sections = [
    { id: "overview", label: "Overview" },
    { id: "built", label: "What I built" },
    { id: "features", label: "Key features" },
    { id: "learned", label: "What I learned" },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "SoftwareSourceCode",
              name: p.title,
              description: p.summary,
              url: abs(`/work/${p.slug}/`),
              ...(p.links.code ? { codeRepository: p.links.code } : {}),
              programmingLanguage: p.stack.filter((s) => ["Python", "Java"].includes(s)),
              keywords: p.stack.join(", "),
              author: { "@id": personId, "@type": "Person", name: SITE.name },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
                { "@type": "ListItem", position: 2, name: "Work", item: abs("/work/") },
                { "@type": "ListItem", position: 3, name: p.title, item: abs(`/work/${p.slug}/`) },
              ],
            },
          ],
        }}
      />

      <article>
        <header className="pt-12 pb-16 md:pt-16">
          <div className="wrap">
            <nav aria-label="Breadcrumb" className="mono mb-10 flex flex-wrap gap-2.5 text-fg2">
              <Link href="/" className="ul">Home</Link><span>/</span>
              <Link href="/work/" className="ul">Work</Link><span>/</span>
              <span className="text-fg">{p.title}</span>
            </nav>

            <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(320px,1fr)]">
              <div>
                <p className="mono mb-5 text-accent" data-rv>
                  {projectIndex(p)} — {categoryLabel(p)}
                </p>
                <h1 className="serif text-[clamp(46px,6vw,96px)] leading-[0.95] tracking-[-0.01em]" data-rv>
                  <Lines lines={rest.length ? [firstWord, <em key="r" className="text-accent">{rest.join(" ")}</em>] : [p.title]} />
                </h1>
                <p className="mt-7 max-w-[54ch] text-[19px] text-fg2" data-rv>{p.summary}</p>
                <div className="mt-8 flex flex-wrap gap-3" data-rv>
                  {p.links.live && (
                    <a href={p.links.live} target="_blank" rel="noopener" className="btn btn-solid mono">Live demo <span className="arr arr-ne">↗</span></a>
                  )}
                  {p.links.code && (
                    <a href={p.links.code} target="_blank" rel="noopener" className="btn btn-ghost mono">Source code <span className="arr arr-ne">↗</span></a>
                  )}
                </div>
              </div>

              <aside className="overflow-hidden rounded-[4px] border border-rule bg-surface" aria-label="Project facts" data-rv>
                <ProjectCover project={p} size="sm" className="aspect-[3/1] !rounded-none !border-0 !border-b !border-rule" />
                <dl className="divide-y divide-rule px-6">
                  {facts.map((r) => (
                    <div key={r.k} className="grid grid-cols-[90px_minmax(0,1fr)] gap-4 py-3.5">
                      <dt className="mono pt-0.5 text-fg2">{r.k}</dt>
                      <dd className="text-[15px]"><Txt v={r.v} /></dd>
                    </div>
                  ))}
                  <div className="py-4">
                    <dt className="mono mb-3 text-fg2">Stack</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-1.5">
                        {stack.map((s) => (
                          <li key={s.term} className="flex items-center gap-1.5 rounded-full border border-rule bg-bg py-1 pr-3 pl-1.5 text-[13px]">
                            {s.icon ? <SkillLogo icon={s.icon} size={16} /> : <span className="ml-1.5" />}
                            {s.term}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </header>

        <div className="border-t border-rule">
          <div className="wrap grid gap-14 py-16 md:grid-cols-[200px_minmax(0,1fr)] md:py-20">
            <aside className="top-24 self-start max-md:hidden md:sticky">
              <CaseNav items={sections} />
            </aside>
            <div className="min-w-0 max-w-[780px] space-y-16">
              <section id="overview" className="scroll-mt-28" data-rv>
                <CaseHeading n="01">Overview</CaseHeading>
                {p.overview.map((t, n) => (
                  <p key={n} className={n ? "mt-4 text-fg2" : "text-[20px] leading-[1.55]"}>{t}</p>
                ))}
              </section>

              <section id="built" className="scroll-mt-28" data-rv>
                <CaseHeading n="02">What I <em className="text-accent">built</em></CaseHeading>
                <div className="space-y-4">
                  {p.built.map((t, n) => (
                    <p key={n} className="rounded-[3px] border-l-2 border-accent bg-surface px-5 py-4">{t}</p>
                  ))}
                </div>
                <TodoNote value={{ __todo: "Add a screenshot or architecture diagram (≥1600px wide)" }} className="mt-6" />
              </section>

              <section id="features" className="scroll-mt-28" data-rv>
                <CaseHeading n="03">Key features</CaseHeading>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.features.map((f, n) => (
                    <li key={n} className="flex gap-3 rounded-[3px] border border-rule p-4">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                        <Check size={14} aria-hidden />
                      </span>
                      <span className="text-[15px]">{f}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section id="learned" className="scroll-mt-28" data-rv>
                <CaseHeading n="04">What I <em className="text-accent">learned</em></CaseHeading>
                {isTodo(p.learned) ? (
                  <p className="text-fg2">
                    <TodoNote value={p.learned} />
                    {!SHOW_TODOS && (
                      <>Questions about this project? <Link href="/#contact" className="ul text-accent">Get in touch</Link>.</>
                    )}
                  </p>
                ) : (
                  <p>{p.learned}</p>
                )}
              </section>
            </div>
          </div>
        </div>

        <nav aria-label="More projects" className="wrap pb-16">
          <div className="grid gap-4 sm:grid-cols-2">
            {[{ p: prev, label: "Previous project", dir: "←" }, { p: next, label: "Next project", dir: "→" }].map(({ p: q, label, dir }, n) => (
              <Link
                key={label}
                href={`/work/${q.slug}/`}
                className={`card flex items-center gap-5 rounded-[4px] border border-rule p-6 ${n ? "sm:flex-row-reverse sm:text-right" : ""}`}
              >
                <span className="arr grid size-11 shrink-0 place-items-center rounded-full border border-rule text-xl" aria-hidden>{dir}</span>
                <span className="min-w-0">
                  <span className="mono block text-fg2">{label}</span>
                  <span className="serif row-title mt-1 block text-[clamp(24px,2.4vw,34px)] leading-[1.1]">{q.title}</span>
                  <span className="mono mt-1 block text-[11px] text-fg2">{categoryLabel(q)}</span>
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </article>
      <MiniFooter />
    </>
  );
}

function CaseHeading({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h2 className="serif mb-6 flex items-baseline gap-4 text-[clamp(34px,3.4vw,48px)] leading-none">
      <span className="mono text-accent">{n}</span>
      <span>{children}</span>
    </h2>
  );
}
