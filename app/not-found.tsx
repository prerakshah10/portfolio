import Link from "next/link";
import { MiniFooter } from "@/components/layout/MiniFooter";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <section className="wrap flex min-h-[70svh] flex-col justify-center py-24">
        <p className="mono mb-6 text-accent">404 — Not found</p>
        <h1 className="display">This layer <em className="text-accent">doesn&apos;t exist.</em></h1>
        <p className="mt-8 max-w-[46ch] text-[19px] text-fg2">The page may have moved when the site was rebuilt.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-solid mono">Back home <span className="arr">→</span></Link>
          <Link href="/work/" className="btn btn-ghost mono">See all projects <span className="arr">→</span></Link>
        </div>
      </section>
      <MiniFooter />
    </>
  );
}
