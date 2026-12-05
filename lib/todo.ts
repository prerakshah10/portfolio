/**
 * Placeholder values. Anything not confirmed by the owner is a `todo(...)`:
 * - `next dev` shows it as a dashed note so it's easy to spot;
 * - production builds render nothing in its place (never invented text);
 * - `npm run check:todos` lists every one still open.
 */
export type Todo = { readonly __todo: string };
export type Maybe<T = string> = T | Todo;

export const todo = (note: string): Todo => ({ __todo: note });
export const isTodo = (v: unknown): v is Todo =>
  typeof v === "object" && v !== null && "__todo" in v;
export const val = <T,>(v: Maybe<T> | undefined): T | undefined => (isTodo(v) ? undefined : v);

export const SHOW_TODOS = process.env.NODE_ENV !== "production";
