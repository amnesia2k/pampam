"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user": when the visitor's OS asks for reduced motion, Motion
// drops transform animations and keeps only opacity fades.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
