"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, type PointerEvent } from "react";

/**
 * Crowd call-and-response: "EVERYBODY LOVES…" answers "PAMPAM!" on hover,
 * keyboard focus, or a tap (on touch it answers, then settles after a beat).
 */
export function Chant() {
  const [answered, setAnswered] = useState(false);
  const [tapped, setTapped] = useState(0);

  // After a tap, let the answer hang for a moment, then reset.
  useEffect(() => {
    if (!tapped) return;
    const timer = setTimeout(() => setAnswered(false), 2400);
    return () => clearTimeout(timer);
  }, [tapped]);

  function onPointer(next: boolean) {
    return (event: PointerEvent) => {
      if (event.pointerType === "mouse") setAnswered(next);
    };
  }

  return (
    <button
      type="button"
      className={`chant${answered ? " is-answered" : ""}`}
      aria-label="Everybody loves PamPam"
      onPointerEnter={onPointer(true)}
      onPointerLeave={onPointer(false)}
      onFocus={() => setAnswered(true)}
      onBlur={() => setAnswered(false)}
      onClick={() => {
        setAnswered(true);
        setTapped((count) => count + 1);
      }}
    >
      <span className="chant-call" aria-hidden="true">
        Everybody loves
      </span>
      <AnimatePresence>
        {answered ? (
          <motion.span
            className="chant-answer"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.7, rotate: -10, y: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: -4, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 520, damping: 17 }}
          >
            PamPam!
          </motion.span>
        ) : null}
      </AnimatePresence>
    </button>
  );
}
