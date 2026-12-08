"use client";

import { motion, type HTMLMotionProps, type Variants } from "motion/react";
import { EASE_OUT } from "@/motion/beat";

// One reveal system for the whole site. Reveal renders the element itself
// (pass className/id as usual), so it can replace a grid child in place.
const VARIANTS = {
  // Default: rises into place.
  rise: {
    hidden: { opacity: 0, y: 32 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE_OUT } },
  },
  fade: {
    hidden: { opacity: 0 },
    shown: { opacity: 1, transition: { duration: 0.7, ease: EASE_OUT } },
  },
  // Lands like a sticker being slapped on (logo language).
  stamp: {
    hidden: { opacity: 0, scale: 1.18, rotate: -3 },
    shown: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 380, damping: 20 },
    },
  },
  // Slides out sideways like a record pulled from a crate.
  crate: {
    hidden: { opacity: 0, x: -36, rotate: -2 },
    shown: { opacity: 1, x: 0, rotate: 0, transition: { duration: 0.6, ease: EASE_OUT } },
  },
  // Wipes in from the left, like a fader opening.
  sweep: {
    hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
    shown: {
      opacity: 1,
      clipPath: "inset(0 0% 0 0)",
      transition: { duration: 0.9, ease: EASE_OUT },
    },
  },
} satisfies Record<string, Variants>;

type RevealTag = "div" | "section" | "figure" | "p" | "h2" | "ul" | "li" | "form";

type RevealProps = Omit<HTMLMotionProps<"div">, "variants" | "initial" | "whileInView"> & {
  as?: RevealTag;
  variant?: keyof typeof VARIANTS;
  /** Seconds to wait after entering view. */
  delay?: number;
};

export function Reveal({ as = "div", variant = "rise", delay = 0, ...props }: RevealProps) {
  const Tag = motion[as] as typeof motion.div;
  const { hidden, shown } = VARIANTS[variant];
  // A variant's own transition wins over the transition prop, so the delay
  // has to be merged into the variant itself.
  const variants: Variants = {
    hidden,
    shown: { ...shown, transition: { ...shown.transition, delay } },
  };
  return (
    <Tag
      data-reveal=""
      variants={variants}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.25 }}
      {...props}
    />
  );
}
