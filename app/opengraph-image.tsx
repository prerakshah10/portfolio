import { ogImage, ogSize } from "@/lib/og";
import { SITE } from "@/content/site";

export const dynamic = "force-static";
export const alt = `${SITE.name} — ${SITE.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    kicker: `${SITE.role} — ${SITE.city}, India`,
    title: SITE.name,
    italic: "works down the stack.",
    footer: "Python · Django · FastAPI · Frappe · Applied AI",
  });
}
