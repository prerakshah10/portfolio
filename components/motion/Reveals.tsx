"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Adds `.in` to [data-rv] elements as they scroll into view. Re-scans on route change. */
export function Reveals() {
  const pathname = usePathname();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    const scan = () =>
      document.querySelectorAll("[data-rv]:not(.in)").forEach((el) => io.observe(el));
    const raf = requestAnimationFrame(scan);
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(raf);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);
  return null;
}
