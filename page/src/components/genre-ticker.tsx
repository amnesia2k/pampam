"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { Fragment, useRef } from "react";
import { BAR } from "@/motion/beat";

// The track holds two identical halves; x loops between -50% and 0.
// One half scrolls past every 8 bars, so the ticker moves in time.
const BASE_SPEED = 50 / (BAR * 8); // percent of the track per second

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

/** Huge outlined genre ticker whose speed and direction follow scrolling. */
export function GenreTicker({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(offset, (value) => `${wrap(-50, 0, value)}%`);
  const direction = useRef(-1);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    const speedUp = boost.get();
    // Scrolling down pushes left, scrolling up pulls it back.
    if (speedUp < 0) direction.current = 1;
    else if (speedUp > 0) direction.current = -1;
    const step = BASE_SPEED * (Math.min(delta, 64) / 1000);
    offset.set(offset.get() + direction.current * step * (1 + Math.abs(speedUp)));
  });

  // Each half repeats the list twice so it is always wider than the screen.
  const half = [...items, ...items];

  return (
    <div className="genre-ticker" aria-hidden="true">
      <motion.div className="genre-ticker-track" style={{ x }}>
        {[0, 1].map((copy) => (
          <div className="genre-ticker-half" key={copy}>
            {half.map((genre, index) => (
              <Fragment key={`${genre}-${index}`}>
                <span className={index % 2 ? "genre-ticker-word is-filled" : "genre-ticker-word"}>
                  {genre}
                </span>
                <span className="genre-ticker-disc" />
              </Fragment>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
