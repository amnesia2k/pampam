// The site's tempo. Every looping animation is timed from this one number,
// so the whole page moves "on the beat". Change BPM here only: the root
// layout passes it to CSS as --bpm, and CSS derives --beat / --bar from it.
export const BPM = 122;

/** Seconds per beat (122 BPM ≈ 0.492s). */
export const BEAT = 60 / BPM;
/** Seconds per bar (4 beats). */
export const BAR = BEAT * 4;

/** Real vinyl speed: 33⅓ RPM → seconds per revolution. */
export const RPM = 100 / 3;
export const SECONDS_PER_REV = 60 / RPM;

/** House easing curves, shared by Motion (cubic-bezier) and CSS. */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
