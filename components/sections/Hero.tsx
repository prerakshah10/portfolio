import { GraduationCap, MapPin } from "lucide-react";
import { HERO } from "@/content/about";
import { SITE } from "@/content/site";
import { Lines } from "@/components/motion/Lines";
import { StackStrata } from "./StackStrata";

export function Hero() {
  const socials = [
    { label: "GitHub", href: SITE.github },
    { label: "LinkedIn", href: SITE.linkedin },
    { label: "Medium", href: SITE.medium },
  ];
  return (
    <section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-16" aria-labelledby="hero-title">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[10vw] -top-[10vw] -z-10 size-[56vw] max-h-[720px] max-w-[720px]"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 16%, transparent), transparent)" }}
      />
      <div className="wrap grid items-center gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div>
          <ul className="mb-9 flex flex-wrap gap-2 text-[14px]" data-rv>
            <li className="flex items-center gap-2 rounded-full bg-accent-soft py-1.5 pr-3.5 pl-3 text-accent">
              <span className="relative flex size-2">
                {/* Pulses only when "open to roles" is switched on in content/site.ts. */}
                {SITE.availability.enabled && <span className="absolute inset-0 rounded-full bg-accent opacity-60 motion-safe:animate-ping" />}
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              {SITE.availability.enabled ? `${HERO.role} · ${SITE.availability.label}` : HERO.role}
            </li>
            <li className="flex items-center gap-1.5 rounded-full border border-rule py-1.5 pr-3.5 pl-3 text-fg2">
              <MapPin size={14} aria-hidden /> {HERO.place}
            </li>
            <li className="flex items-center gap-1.5 rounded-full border border-rule py-1.5 pr-3.5 pl-3 text-fg2">
              <GraduationCap size={15} aria-hidden /> {HERO.school}
            </li>
          </ul>

          <h1 id="hero-title" data-rv>
            <span className="serif mb-4 block text-[clamp(22px,2.2vw,30px)] italic leading-tight text-fg2">{HERO.greeting}</span>
            <span className="serif block text-[clamp(42px,5vw,80px)] leading-[1.02] tracking-[-0.01em]">
              <Lines
                lines={[
                  "full-stack products,",
                  "solid backends,",
                  <>and the <em className="text-accent">AI</em> inside them.</>,
                ]}
                step={0.12}
              />
            </span>
          </h1>

          <p className="mt-7 mb-9 max-w-[54ch] border-l-2 border-accent pl-5 text-[17px] text-fg2" data-rv>{HERO.statement}</p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4" data-rv>
            <div className="flex flex-wrap gap-3">
              <a href="#work" className="btn btn-solid mono">See projects <span className="arr">↓</span></a>
              <a href={`mailto:${SITE.email}`} className="btn btn-ghost mono">Email me <span className="arr">→</span></a>
            </div>
            <ul className="mono flex gap-4 text-fg2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="me noopener" className="ul">{s.label} <span className="arr arr-ne">↗</span></a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <StackStrata />
      </div>
    </section>
  );
}
