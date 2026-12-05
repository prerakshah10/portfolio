import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";
import { abs } from "@/lib/schema";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: abs("/"), lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: abs("/work/"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...PROJECTS.map((p) => ({ url: abs(`/work/${p.slug}/`), lastModified: now, changeFrequency: "yearly" as const, priority: 0.6 })),
  ];
}
