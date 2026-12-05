"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV, SITE } from "@/content/site";
import { val } from "@/lib/todo";
import { cn } from "@/lib/cn";
import { LocalTime } from "./LocalTime";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const resume = val(SITE.resume);

  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setHidden(y > last && y > 320);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Mobile menu: lock scroll, close on Esc, keep focus inside.
  useEffect(() => {
    if (!open) return;
    const root = menuRef.current;
    document.body.style.overflow = "hidden";
    root?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key !== "Tab" || !root) return;
      const f = [...root.querySelectorAll<HTMLElement>("a,button")];
      const first = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
    };
    addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", onKey); };
  }, [open]);

  const SectionLink = ({ id, children, className, onClick }: { id: string; children: React.ReactNode; className?: string; onClick?: () => void }) =>
    onHome ? (
      <a href={`#${id}`} className={className} onClick={onClick}>{children}</a>
    ) : (
      <Link href={`/#${id}`} className={className} onClick={onClick}>{children}</Link>
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-rule backdrop-blur-md transition-transform duration-500 no-print",
        hidden && !open && "-translate-y-full",
      )}
      style={{ background: "color-mix(in srgb, var(--bg) 88%, transparent)" }}
    >
      <nav aria-label="Primary" className="wrap flex items-center justify-between gap-6 py-3.5">
        <Link href="/" className="flex items-baseline gap-2.5" aria-label={`${SITE.name} — home`}>
          <span className="serif text-[26px] leading-none">{SITE.name}</span>
          <span className="mono text-fg2" suppressHydrationWarning>{SITE.initials}/{String(new Date().getFullYear()).slice(2)}</span>
        </Link>

        <div className="mono hidden items-center gap-6 lg:flex">
          {NAV.map((n, i) => (
            <SectionLink key={n.id} id={n.id} className="ul">
              <span className="mr-1 text-fg2">{String(i + 1).padStart(2, "0")}</span>
              {n.label}
            </SectionLink>
          ))}
          {resume && (
            <a href={resume} target="_blank" rel="noopener" className="ul text-accent">Résumé ↗</a>
          )}
        </div>

        <div className="flex items-center gap-4">
          <span className="mono hidden items-center gap-2 text-fg2 md:flex">
            {SITE.availability.enabled && (
              <span className="inline-block size-[7px] rounded-full bg-accent" aria-hidden />
            )}
            {SITE.availability.enabled ? `${SITE.availability.label} · ` : `${SITE.city} `}
            <LocalTime />
          </span>
          <ThemeToggle />
          <button
            type="button"
            className="lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      <div ref={bar} className="absolute -bottom-px left-0 h-0.5 w-full origin-left scale-x-0 bg-accent" aria-hidden />

      {open && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 top-full h-[calc(100svh-100%)] bg-panel text-panel-fg lg:hidden"
        >
          <div className="wrap flex h-full flex-col justify-between py-10">
            <ul className="space-y-2">
              {NAV.map((n, i) => (
                <li key={n.id}>
                  <SectionLink id={n.id} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-1">
                    <span className="mono text-panel-fg2">{String(i + 1).padStart(2, "0")}</span>
                    <span className="serif text-6xl hover-accent">{n.label}</span>
                  </SectionLink>
                </li>
              ))}
              <li>
                <Link href="/work/" className="flex items-baseline gap-4 py-1">
                  <span className="mono text-panel-fg2">→</span>
                  <span className="serif text-6xl italic hover-accent">All projects</span>
                </Link>
              </li>
            </ul>
            <div className="mono flex flex-wrap gap-6 text-panel-fg2">
              {resume && <a href={resume} target="_blank" rel="noopener" className="ul text-panel-fg">Résumé ↗</a>}
              <a href={`mailto:${SITE.email}`} className="ul">{SITE.email}</a>
              <span>{SITE.city} · <LocalTime /></span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
