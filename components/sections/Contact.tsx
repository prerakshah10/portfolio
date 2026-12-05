import { CONTACT } from "@/content/about";
import { SITE } from "@/content/site";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { LocalTime } from "@/components/layout/LocalTime";
import { TodoNote } from "@/components/ui/Todo";
import { val } from "@/lib/todo";

export function Contact() {
  const resume = val(SITE.resume);
  const lookingFor = val(SITE.lookingFor);
  const links = [
    { label: "Phone / WhatsApp", text: SITE.phone, href: SITE.whatsapp },
    { label: "LinkedIn", text: SITE.linkedin.replace(/^https:\/\/www\./, ""), href: SITE.linkedin },
    { label: "GitHub", text: SITE.github.replace(/^https:\/\//, ""), href: SITE.github },
    { label: "Medium", text: SITE.medium.replace(/^https:\/\//, ""), href: SITE.medium },
    ...(resume ? [{ label: "Résumé", text: "PDF", href: resume }] : []),
  ];

  return (
    <section id="contact" className="bg-panel pt-[clamp(64px,7vw,108px)] pb-10 text-panel-fg" aria-labelledby="contact-title">
      <div className="wrap">
        <span className="mono text-panel-fg2">(05) — Contact</span>
        <h2 id="contact-title" className="serif mt-5 mb-10 text-[clamp(40px,5vw,76px)] leading-none" data-rv>
          {CONTACT.heading[0]}<br />{CONTACT.heading[1]} <em className="text-accent">{CONTACT.emphasis}</em>
        </h2>

        <div className="flex flex-wrap items-center gap-5" data-rv>
          <a href={`mailto:${SITE.email}`} className="serif border-b-2 border-accent text-[clamp(28px,3.6vw,52px)] leading-tight transition-colors duration-200 hover:text-accent">
            {SITE.email}
          </a>
          <CopyEmail email={SITE.email} />
        </div>

        <ul className="mt-12 grid gap-x-8 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="me noopener"
                className="flex flex-col gap-1.5 border-b border-panel-rule py-5 transition-colors duration-200 hover:border-accent hover:text-accent"
              >
                <span className="mono text-panel-fg2">{l.label}</span>
                <span className="break-all">{l.text} <span className="arr arr-ne">↗</span></span>
              </a>
            </li>
          ))}
          {lookingFor && (
            <li className="flex flex-col gap-1.5 border-b border-panel-rule py-5">
              <span className="mono text-panel-fg2">Looking for</span>
              <span>{lookingFor}</span>
            </li>
          )}
        </ul>
        <div className="mt-4 flex flex-wrap gap-3"><TodoNote value={SITE.resume} /><TodoNote value={SITE.lookingFor} /></div>

        <footer className="mono mt-16 flex flex-wrap justify-between gap-4 text-panel-fg2">
          <span>© {new Date().getFullYear()} {SITE.name}</span>
          <span>{SITE.city} · <LocalTime /></span>
          <a href="#top" className="ul text-panel-fg">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}
