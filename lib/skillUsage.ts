import { SKILLS, type Skill } from "@/content/skills";
import { PROJECTS } from "@/content/projects";
import { ROLES, yearSpan } from "@/content/experience";
import { val } from "@/lib/todo";

export type SkillUsage = {
  roles: { company: string; title: string; when: string }[];
  projects: { slug: string; title: string }[];
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Whole-word, case-insensitive ("Java" must not match "JavaScript"). */
const matcher = (s: Skill) => {
  const names = [s.name, ...(s.match ?? [])].map(esc).join("|");
  return new RegExp(`(?<![\\w#+.])(?:${names})(?![\\w#+])`, "i");
};

/** Where each skill shows up: experience bullets and project stacks. Computed at build time. */
export function skillUsage(s: Skill): SkillUsage {
  const re = matcher(s);
  return {
    roles: ROLES.filter((r) => (val(r.bullets) ?? []).some((b) => re.test(b))).map((r) => ({
      company: r.company,
      title: r.title,
      when: yearSpan(r),
    })),
    projects: PROJECTS.filter((p) => p.stack.some((t) => re.test(t))).map((p) => ({ slug: p.slug, title: p.title })),
  };
}

/** The skill (and its logo) that a project's stack entry refers to, if any. */
export function skillForTerm(term: string): Skill | undefined {
  for (const g of SKILLS) for (const s of g.items) if (matcher(s).test(term)) return s;
  return undefined;
}
