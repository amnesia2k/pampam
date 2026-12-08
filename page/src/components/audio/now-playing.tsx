"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { useMixAudio } from "@/components/audio/audio-provider";
import { EASE_OUT } from "@/motion/beat";

/**
 * Floating mini player. Appears once the mix has been started and the
 * DJ's Corner turntable is off screen (or the visitor is on another page),
 * so the set keeps going while they browse.
 */
export function NowPlaying() {
  const { mix, playing, started, current, duration, toggle, turntableVisible } = useMixAudio();
  const [dismissed, setDismissed] = useState(false);
  const [wasPlaying, setWasPlaying] = useState(playing);

  // Closing hides the bar until the mix is played again (e.g. from the turntable).
  if (playing !== wasPlaying) {
    setWasPlaying(playing);
    if (playing) setDismissed(false);
  }

  const show = started && !turntableVisible && !dismissed;
  const progress = duration ? Math.min(current / duration, 1) : 0;

  function close() {
    if (playing) toggle();
    setDismissed(true);
  }

  return (
    <AnimatePresence>
      {show ? (
        <motion.aside
          className={`now-playing${playing ? " is-playing" : ""}`}
          aria-label="Now playing"
          initial={{ y: "140%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "140%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        >
          <span className="now-playing-disc" aria-hidden="true" />
          <div className="now-playing-copy">
            <span className="now-playing-label">{playing ? "Now playing" : "Paused"}</span>
            <span className="now-playing-title">{mix.title}</span>
          </div>
          <button
            className="now-playing-toggle"
            type="button"
            aria-label={`${playing ? "Pause" : "Play"} ${mix.title}`}
            onClick={toggle}
          >
            <span className={playing ? "icon-pause" : "icon-play"} aria-hidden="true" />
          </button>
          <Link className="now-playing-link" href="/#mixes">
            DJ’s Corner
          </Link>
          <button
            className="now-playing-close"
            type="button"
            aria-label="Stop and close player"
            title="Close"
            onClick={close}
          >
            <span aria-hidden="true" />
          </button>
          <span className="now-playing-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </span>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
