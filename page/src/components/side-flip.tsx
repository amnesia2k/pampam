"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/**
 * Halfway down the page the record turns over: scrolling past this band
 * flips it from Side A to Side B.
 */
export function SideFlip() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateY = useTransform(scrollYProgress, [0.3, 0.62], [0, 180]);
  const lift = useTransform(scrollYProgress, [0.3, 0.46, 0.62], [0, -18, 0]);

  return (
    <div className={`side-flip${reduceMotion ? " is-static" : ""}`} ref={ref} aria-hidden="true">
      <span className="side-flip-rule" />
      <motion.div
        className="side-flip-record"
        style={reduceMotion ? undefined : { rotateY, y: lift }}
      >
        <div className="side-flip-face side-flip-a">
          <span className="side-flip-label">
            <strong>Side A</strong>
            <small>End of side</small>
          </span>
        </div>
        <div className="side-flip-face side-flip-b">
          <span className="side-flip-label">
            <strong>Side B</strong>
            <small>Flip it over</small>
          </span>
        </div>
      </motion.div>
      <span className="side-flip-rule" />
    </div>
  );
}
