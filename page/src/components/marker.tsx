"use client";

import { useInView } from "motion/react";
import { useRef } from "react";

/** A highlighter stroke that sweeps across the phrase when it scrolls into view. */
export function Marker({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 1 });
  return (
    <mark ref={ref} className={`marker${inView ? " is-on" : ""}`}>
      {children}
    </mark>
  );
}
