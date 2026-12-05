import { isTodo, SHOW_TODOS, type Maybe } from "@/lib/todo";

/** Dev-only dashed note. Renders nothing in production. */
export function TodoNote({ value, className }: { value: unknown; className?: string }) {
  if (!SHOW_TODOS || !isTodo(value)) return null;
  return <span className={`todo ${className ?? ""}`}>[ {value.__todo} ]</span>;
}

/** Render a Maybe<string>: the text, or the dev-only note. */
export function Txt({ v }: { v: Maybe<string | number> }) {
  return isTodo(v) ? <TodoNote value={v} /> : <>{v}</>;
}
