"use client";

import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const FRAME_MS = 60;

/**
 * Departure-board text: each tile flicks through random characters, then
 * settles left to right. Screen readers get the plain text.
 */
export function SplitFlap({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const target = text.toUpperCase().split("");
  const [tiles, setTiles] = useState<string[]>(() => target.map((char) => (char === " " ? " " : "")));

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const chars = text.toUpperCase().split("");
    const lastTick = 6 + (chars.length - 1) * 4;
    let tick = 0;
    const timer = setInterval(() => {
      tick += 1;
      setTiles(
        chars.map((char, index) => {
          if (char === " " || tick >= 6 + index * 4) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }),
      );
      if (tick >= lastTick) clearInterval(timer);
    }, FRAME_MS);
    return () => clearInterval(timer);
  }, [inView, reduceMotion, text]);

  const shown = reduceMotion ? target : tiles;

  return (
    <span className="split-flap" ref={ref}>
      <span className="sr-only">{text}</span>
      <span className="split-flap-tiles" aria-hidden="true">
        {shown.map((char, index) => (
          <span className="split-flap-tile" key={index}>
            {/* Re-keying on each new character replays the flap animation. */}
            <span className="split-flap-char" key={char}>
              {char}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
