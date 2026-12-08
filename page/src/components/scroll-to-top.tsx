"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useState, type MouseEvent } from "react";

/**
 * "Back to top" record button. Shows once the visitor has scrolled past the
 * first screen; its ring fills with scroll progress. Clicking it scrolls to
 * the top and removes any #section from the URL.
 */
export function ScrollToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight);
  });

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    const fromKeyboard = event.currentTarget.matches(":focus-visible");

    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

    // Clean "#shows" etc. from the address bar without adding a history entry.
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    // The button disappears at the top, so give keyboard users a sensible
    // place to continue from: the first focusable element on the page.
    if (fromKeyboard) {
      document.querySelector<HTMLElement>(".skip")?.focus({ preventScroll: true });
    }
  }

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          className="scroll-top"
          type="button"
          aria-label="Back to top"
          title="Back to top"
          onClick={handleClick}
          initial={{ opacity: 0, scale: 0.6, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 16 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
        >
          <svg className="scroll-top-ring" viewBox="0 0 48 48" aria-hidden="true">
            <circle className="scroll-top-track" cx="24" cy="24" r="22" />
            <motion.circle
              className="scroll-top-progress"
              cx="24"
              cy="24"
              r="22"
              style={{ pathLength: scrollYProgress }}
            />
          </svg>
          <span className="scroll-top-arrow" aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
