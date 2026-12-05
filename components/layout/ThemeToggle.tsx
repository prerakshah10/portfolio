"use client";
import { useEffect, useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

type Pref = "light" | "dark" | "system";
const root = () => document.documentElement;
const osDark = () => matchMedia("(prefers-color-scheme: dark)").matches;

// <html data-pref> holds the visitor's choice, <html data-theme> the theme shown.
// Both are set before paint by the boot script in layout.tsx.
function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(root(), { attributes: true, attributeFilter: ["data-pref"] });
  return () => mo.disconnect();
}

const OPTIONS: { id: Pref; label: string; Icon: typeof Sun }[] = [
  { id: "light", label: "Light", Icon: Sun },
  { id: "dark", label: "Dark", Icon: Moon },
  { id: "system", label: "System", Icon: Monitor },
];

export function ThemeToggle() {
  const pref = useSyncExternalStore(subscribe, () => (root().dataset.pref as Pref) ?? "system", () => null);

  // While on "system", follow the OS setting live.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      if (root().dataset.pref === "system") root().dataset.theme = e.matches ? "dark" : "light";
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const pick = (p: Pref) => {
    const d = root();
    d.dataset.theme = p === "system" ? (osDark() ? "dark" : "light") : p;
    d.dataset.pref = p;
    try {
      if (p === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", p);
    } catch {}
  };

  return (
    <div className="seg mono" role="group" aria-label="Colour theme">
      {OPTIONS.map(({ id, label, Icon }) => (
        <button key={id} type="button" aria-pressed={pref === id} onClick={() => pick(id)} title={label}>
          <Icon size={14} aria-hidden /> <span className="max-xl:sr-only">{label}</span>
        </button>
      ))}
    </div>
  );
}
