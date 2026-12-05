import { CERTS, EDUCATION } from "@/content/education";
import { TodoNote } from "@/components/ui/Todo";
import { val } from "@/lib/todo";
import { RoleList } from "./RoleList";

export function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <RoleList />

        <div className="mt-16 grid gap-14 lg:grid-cols-2" data-rv>
          <div>
            <h3 className="serif mb-6 text-5xl leading-none">Education</h3>
            <ul className="border-t border-fg">
              {EDUCATION.map((e) => (
                <li key={e.school} className="border-b border-rule py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="serif text-[28px] leading-tight">{e.school}</span>
                    <span className="mono text-fg2">{e.years}</span>
                  </div>
                  <p className="text-fg2">{e.degree}</p>
                  {e.courses.length > 0 && <p className="mono mt-2 text-[11px] text-fg2">{e.courses.join(" · ")}</p>}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="serif mb-6 text-5xl leading-none">Certifications</h3>
            <ul className="border-t border-fg">
              {CERTS.map((c) => {
                const url = val(c.url);
                const inner = (
                  <>
                    <span className="hover-accent">{c.name}</span>
                    <span className="mono shrink-0 text-fg2">
                      {val(c.issuer) ?? ""} {url && <span className="arr arr-ne">↗</span>}
                    </span>
                  </>
                );
                return (
                  <li key={c.name} className="border-b border-rule">
                    {url ? (
                      <a href={url} target="_blank" rel="noopener" className="flex items-baseline justify-between gap-4 py-4">{inner}</a>
                    ) : (
                      <div className="flex flex-wrap items-baseline justify-between gap-4 py-4">
                        {inner}
                        <TodoNote value={c.url} />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
