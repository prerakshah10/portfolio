import type { Metadata } from "next";
import Link from "next/link";
import { ProjectArchive } from "@/components/sections/ProjectArchive";
import { MiniFooter } from "@/components/layout/MiniFooter";
import { Lines } from "@/components/motion/Lines";
import { JsonLd } from "@/components/ui/JsonLd";
import { PROJECTS } from "@/content/projects";
import { abs, personId } from "@/lib/schema";

export const metadata: Metadata = {
  title: "All projects",
  description:
    "Every project by Prerak Shah — generative AI apps with RAG and Gemini, machine-learning models, Flask and FastAPI web apps, and an Android app. Filter by category.",
  alternates: { canonical: "./" },
  openGraph: { url: "./" },
};

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CollectionPage",
              url: abs("/work/"),
              name: "All projects — Prerak Shah",
              author: { "@id": personId },
              mainEntity: {
                "@type": "ItemList",
                itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/work/${p.slug}/`), name: p.title })),
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
                { "@type": "ListItem", position: 2, name: "Work", item: abs("/work/") },
              ],
            },
          ],
        }}
      />
      <section className="pt-20 pb-32">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mono mb-10 flex gap-2.5 text-fg2">
            <Link href="/" className="ul">Home</Link><span>/</span><span className="text-fg">Work</span>
          </nav>
          <h1 className="display" data-rv>
            <Lines lines={[<>All <em className="text-accent">projects</em></>]} />
          </h1>
          <p className="mt-10 mb-14 max-w-[54ch] text-[19px]" data-rv>
            Everything I&apos;ve built — from LLM apps to ML models to mobile. Filter by area or switch between list and grid; the
            address keeps your choice, so you can share it.
          </p>
          <ProjectArchive />
        </div>
      </section>
      <MiniFooter />
    </>
  );
}
