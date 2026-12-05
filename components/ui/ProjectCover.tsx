import { categoryLabel, PROJECTS, type Project } from "@/content/projects";
import { cn } from "@/lib/cn";

/**
 * Typographic cover built from the accent. Swap for a real screenshot when one exists.
 * - "sm": a short banner for cards (category + number; the title sits below the cover).
 * - "md" / "lg": title and number on the cover.
 */
export function ProjectCover({ project, size = "md", className }: { project: Project; size?: "sm" | "md" | "lg"; className?: string }) {
  const i = PROJECTS.indexOf(project);
  const n = String(i + 1).padStart(2, "0");
  return (
    <div className={cn("frame", className)}>
      <div className={cn("cover", `tone-${i % 4}`, size === "sm" && "!p-4")}>
        <span className="mono opacity-75">{categoryLabel(project)}</span>
        {size === "sm" ? (
          <span className="serif self-end text-[52px] leading-[0.8]">{n}</span>
        ) : (
          <div className="flex items-end justify-between gap-4">
            <span className={cn("serif max-w-[12ch] leading-[0.95]", size === "lg" ? "text-[clamp(30px,3vw,46px)]" : "text-[clamp(24px,2.2vw,34px)]")}>
              {project.title}
            </span>
            <span className={cn("serif leading-none", size === "lg" ? "text-[clamp(64px,7vw,110px)]" : "text-7xl")}>{n}</span>
          </div>
        )}
      </div>
    </div>
  );
}
