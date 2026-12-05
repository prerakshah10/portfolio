import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} — ${SITE.role}`,
    short_name: SITE.name,
    start_url: "/portfolio/",
    display: "browser",
    background_color: "#f7f5f0",
    theme_color: "#2f4fd8",
    icons: [{ src: "/portfolio/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}
