import { ogImage, ogSize } from "@/lib/og";
import { categoryLabel, getProject, PROJECTS } from "@/content/projects";
import { SITE } from "@/content/site";

export const dynamic = "force-static";
export const dynamicParams = false;
export const alt = "Project by Prerak Shah";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)!;
  return ogImage({ kicker: categoryLabel(p), title: p.title, footer: `${p.stack.join(" · ")} — ${SITE.name}` });
}
