import { SITE } from "@/content/site";
import { SKILLS } from "@/content/skills";
import { EDUCATION } from "@/content/education";

export const abs = (path = "/") => `${SITE.url}${path}`;

export const personId = abs("/#person");

export const personSchema = {
  "@type": "Person",
  "@id": personId,
  name: SITE.name,
  jobTitle: SITE.role,
  url: abs("/"),
  email: `mailto:${SITE.email}`,
  image: abs("/opengraph-image.png"),
  worksFor: { "@type": "Organization", name: "Keepsake Automation" },
  alumniOf: EDUCATION.slice(0, 2).map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
  address: { "@type": "PostalAddress", addressLocality: SITE.city, addressRegion: SITE.region, addressCountry: SITE.country },
  knowsLanguage: ["English", "Hindi", "Gujarati"],
  knowsAbout: SKILLS.flatMap((g) => g.items.map((s) => s.name)),
  sameAs: [SITE.linkedin, SITE.github, SITE.medium],
};
