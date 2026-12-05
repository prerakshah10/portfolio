"use client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

let firstLoad = true;

/** On client-side navigation, an accent panel lifts off the new page. Never on first load (keeps LCP fast). */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [animate] = useState(() => !firstLoad);
  useEffect(() => { firstLoad = false; }, []);

  return (
    <>
      {animate && !reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed inset-0 z-[80] bg-accent"
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1], delay: 0.05 }}
        />
      )}
      {children}
    </>
  );
}
