"use client";
import { useState } from "react";
import { STRATA } from "@/content/about";
import { cn } from "@/lib/cn";

const CYCLE = 5; // seconds per layer while it plays on its own

/**
 * Hero visual: the layers of the stack. It steps through them on its own
 * (a thin line shows the timer), pauses while hovered or focused, and stops for
 * good once a layer is picked. Under reduced motion it never advances.
 */
export function StackStrata() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);

  // The reveal wrapper keeps a fixed className: Reveals adds `.in` to it directly, and a
  // React-managed className that changes (cycling/paused) would wipe that class and hide it.
  return (
    <div className="min-w-0" data-rv>
    <div
      className={cn(auto && "cycling", paused && "paused")}
      style={{ "--cycle": `${CYCLE}s` } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="mono mb-3 flex justify-between gap-4 text-fg2">
        <span id="strata-label">Down the stack</span>
        <span>{String(active + 1).padStart(2, "0")} / {String(STRATA.length).padStart(2, "0")}</span>
      </div>
      <div className="border-t border-fg" role="group" aria-labelledby="strata-label">
        {STRATA.map((s, i) => {
          const on = active === i;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              aria-controls="strata-detail"
              onClick={() => { setActive(i); setAuto(false); }}
              className={cn(
                "mono relative flex w-full flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-fg px-4 py-5 text-left transition-colors duration-300",
                on ? "border-accent bg-accent text-on-accent" : "hover:bg-accent-soft",
              )}
              style={{ marginLeft: i * 20, width: `calc(100% - ${i * 20}px)` }}
            >
              <span>{String(i + 1).padStart(2, "0")} · {s.label}</span>
              <span className="font-sans text-[15px] normal-case tracking-normal">{s.items}</span>
              {on && auto && (
                <span
                  key={active}
                  aria-hidden
                  className="band-progress absolute inset-x-0 bottom-0 h-[3px] bg-on-accent/50"
                  onAnimationEnd={() => setActive((a) => (a + 1) % STRATA.length)}
                />
              )}
            </button>
          );
        })}
      </div>
      <p id="strata-detail" aria-live="polite" className="min-h-[4.5rem] pt-5 text-[16px] text-fg2" style={{ marginLeft: (STRATA.length - 1) * 20 }}>
        <span key={active} className="block motion-safe:animate-[yr_.5s_var(--ease)]">{STRATA[active].detail}</span>
      </p>
    </div>
    </div>
  );
}
