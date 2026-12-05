import Image from "next/image";
import portrait from "@/images/profile.webp";
import { ABOUT } from "@/content/about";
import { PUBLICATION } from "@/content/education";
import { SITE } from "@/content/site";
import { Lines } from "@/components/motion/Lines";
import { TodoNote } from "@/components/ui/Todo";
import { val } from "@/lib/todo";

export function About() {
  const pubUrl = val(PUBLICATION.url);
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap flex flex-wrap items-start gap-x-18 gap-y-12">
        <figure className="frame m-0 w-full max-w-[400px] md:mt-14 md:w-[30%] md:flex-none" data-rv>
          <Image
            src={portrait}
            alt={`Portrait of ${SITE.name}`}
            sizes="(min-width: 768px) 380px, 90vw"
            className="aspect-[4/5] h-auto w-full object-cover object-top"
            placeholder="blur"
          />
        </figure>

        <div className="min-w-0 flex-[999_1_520px]">
          <span className="mono text-fg2">(02) — About</span>
          <h2 id="about-title" className="serif mt-4 mb-8 text-[clamp(40px,5vw,76px)] leading-none" data-rv>
            <Lines lines={[ABOUT.heading[0], <em key="e" className="text-accent">{ABOUT.heading[1]}</em>]} />
          </h2>
          <div className="gap-12 [columns:2_300px]" data-rv>
            {ABOUT.paragraphs.map((p, i) => (
              <p key={i} className="mb-5 break-inside-avoid">{p}</p>
            ))}
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-fg pt-8 sm:grid-cols-2 xl:grid-cols-4" data-rv>
            <div className="sm:col-span-2">
              <h3 className="mono mb-3 text-fg2">How I work</h3>
              <ol className="space-y-2">
                {ABOUT.principles.map((p, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mono pt-1 text-accent">{String(i + 1).padStart(2, "0")}</span>
                    {p}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="mono mb-3 text-fg2">Interests</h3>
              <p>{ABOUT.interests.join(", ")}</p>
              <h3 className="mono mt-6 mb-3 text-fg2">Languages</h3>
              <p>{ABOUT.languages.join(", ")}</p>
            </div>
            <div>
              <h3 className="mono mb-3 text-fg2">Publication</h3>
              <p>
                {pubUrl ? (
                  <a href={pubUrl} target="_blank" rel="noopener" className="ul italic">{PUBLICATION.title} ↗</a>
                ) : (
                  <em>{PUBLICATION.title}</em>
                )}
              </p>
              <TodoNote value={PUBLICATION.url} />
              {val(ABOUT.offKeyboard) ? (
                <>
                  <h3 className="mono mt-6 mb-3 text-fg2">Off the keyboard</h3>
                  <p>{val(ABOUT.offKeyboard)}</p>
                </>
              ) : (
                <TodoNote value={ABOUT.offKeyboard} className="mt-6" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
