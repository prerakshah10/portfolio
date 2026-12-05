"use client";
import { useEffect, useState } from "react";
import { SITE } from "@/content/site";

const fmt = () =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: SITE.timeZone }).format(new Date());

/** Live local time in Ahmedabad (IST). Renders a stable placeholder until mounted. */
export function LocalTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setT(fmt());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <time suppressHydrationWarning aria-label={`Local time in ${SITE.city}`}>
      {t ?? "--:--"} {SITE.tzLabel}
    </time>
  );
}
