"use client";
import { useCallback, useSyncExternalStore } from "react";

const EVT = "urlparamschange";

function subscribe(cb: () => void) {
  addEventListener("popstate", cb);
  addEventListener(EVT, cb);
  return () => {
    removeEventListener("popstate", cb);
    removeEventListener(EVT, cb);
  };
}

/**
 * The URL query string as React state (static export: no server to read it).
 * Server render sees "" (defaults); the browser then reads the real URL.
 */
export function useUrlParams() {
  const search = useSyncExternalStore(subscribe, () => location.search, () => "");
  const params = new URLSearchParams(search);

  const set = useCallback((key: string, value: string | null) => {
    const sp = new URLSearchParams(location.search);
    if (value) sp.set(key, value);
    else sp.delete(key);
    const qs = sp.toString();
    history.replaceState(history.state, "", `${location.pathname}${qs ? `?${qs}` : ""}${location.hash}`);
    dispatchEvent(new Event(EVT));
  }, []);

  return [params, set] as const;
}
