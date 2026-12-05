import Link from "next/link";
import { SITE } from "@/content/site";
import { LocalTime } from "./LocalTime";

/** Footer for inner pages (home ends with the Contact section instead). */
export function MiniFooter() {
  return (
    <footer className="bg-panel py-10 text-panel-fg2">
      <div className="wrap mono flex flex-wrap justify-between gap-4">
        <span>© {new Date().getFullYear()} {SITE.name}</span>
        <span>{SITE.city} · <LocalTime /></span>
        <Link href="/#contact" className="ul text-panel-fg">Get in touch →</Link>
      </div>
    </footer>
  );
}
