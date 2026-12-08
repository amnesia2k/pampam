"use client";

import { motion } from "motion/react";
import { EASE_OUT } from "@/motion/beat";

/**
 * A photo that starts as a high-contrast black-and-white halftone print and
 * develops into full colour as it scrolls into view. --ink (1 → 0) drives the
 * filter and the dot overlay in CSS.
 */
export function InkPhoto({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <motion.div
      className={`ink-photo ${className ?? ""}`}
      initial={{ "--ink": 1 } as Record<string, number>}
      whileInView={{ "--ink": 0 } as Record<string, number>}
      viewport={{ once: true, amount: 0.45 }}
      transition={{ duration: 1.6, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}
