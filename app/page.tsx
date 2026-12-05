import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Contact } from "@/components/sections/Contact";
import { JsonLd } from "@/components/ui/JsonLd";
import { SITE } from "@/content/site";
import { abs, personId } from "@/lib/schema";

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: abs("/"),
          name: SITE.title,
          mainEntity: { "@id": personId },
        }}
      />
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
