import { SKILLS } from "@/content/skills";
import { skillUsage } from "@/lib/skillUsage";
import { SectionHead } from "@/components/ui/SectionHead";
import { SkillBoard, type SkillGroupData } from "./SkillBoard";

/** Server side: work out "where I used it" at build time; the board only handles selection. */
export function Skills() {
  const groups: SkillGroupData[] = SKILLS.map((g) => ({
    label: g.label,
    items: g.items.map((s) => ({ name: s.name, icon: s.icon, note: s.note, usage: skillUsage(s) })),
  }));

  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead id="skills-title" index="03" label="Toolkit">
          What I <em className="text-accent">work with</em>
        </SectionHead>
        <SkillBoard groups={groups} />
      </div>
    </section>
  );
}
