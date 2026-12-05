import { INVERT_IN_DARK } from "@/content/skills";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";

/** A skill's colour logo from public/skills/. Decorative: the name is always next to it. */
export function SkillLogo({ icon, size = 28, className }: { icon: string; size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVGs; next/image adds nothing here
    <img
      src={asset(`/skills/${icon}.svg`)}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={cn("skill-logo shrink-0", INVERT_IN_DARK.has(icon) && "inv", className)}
      style={{ width: size, height: size }}
    />
  );
}
