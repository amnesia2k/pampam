"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
} from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useMixAudio } from "@/components/audio/audio-provider";
import { logo, pampamLive } from "@/lib/images";
import { SECONDS_PER_REV } from "@/motion/beat";

/** Degrees per second at 33⅓ RPM. */
const PLAY_SPEED = 360 / SECONDS_PER_REV;
/** Scratch strength: 1000px/s of scrolling ≈ 180°/s of record. */
const SCRATCH = 0.18;
/** Bars in the EQ ring (mirrored left/right). */
const EQ_BARS = 56;

function formatMixTime(seconds: number) {
  const elapsed = Math.floor(seconds);
  const minutes = Math.floor(elapsed / 60);
  const remainder = String(elapsed % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

/**
 * DJ's Corner turntable (the audio itself lives in <AudioProvider>).
 * - Paused: scrolling scratches the record (down = forward, up = rewind).
 * - Playing: spins at 33⅓ RPM and an EQ ring + label glow react to the audio.
 */
export function MixPlayer() {
  const {
    mix,
    playing,
    current,
    duration,
    error,
    toggle,
    seek,
    graphRef,
    playingRef,
    setTurntableVisible,
  } = useMixAudio();

  const turntableRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const levelsRef = useRef(new Float32Array(EQ_BARS));

  const reduceMotion = useReducedMotion();
  const rotate = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useSpring(useVelocity(scrollY), { damping: 40, stiffness: 300 });

  // Tell the mini player whether the turntable is on screen.
  const inView = useInView(turntableRef, { amount: 0.3 });
  useEffect(() => {
    setTurntableVisible(inView);
  }, [inView, setTurntableVisible]);
  useEffect(() => () => setTurntableVisible(false), [setTurntableVisible]);

  // Keep the EQ canvas sharp at its rendered size.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const observer = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  function drawEq(levels: Float32Array) {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const cy = height / 2;
    // Canvas is 124% of the disc: bars start at the disc edge.
    const inner = width / 2 / 1.24 + width * 0.008;
    const maxLength = width * 0.075;
    ctx.lineCap = "round";
    ctx.lineWidth = Math.max(2, width * 0.011);
    for (let i = 0; i < EQ_BARS; i += 1) {
      const length = levels[i] * maxLength;
      if (length < 0.5) continue;
      const angle = (i / EQ_BARS) * Math.PI * 2 - Math.PI / 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      ctx.strokeStyle = levels[i] > 0.72 ? "#fffaf6" : "#ff3937";
      ctx.beginPath();
      ctx.moveTo(cx + cos * inner, cy + sin * inner);
      ctx.lineTo(cx + cos * (inner + length), cy + sin * (inner + length));
      ctx.stroke();
    }
  }

  useAnimationFrame((_, delta) => {
    if (!inView) return;
    const seconds = Math.min(delta, 64) / 1000;
    const isPlaying = playingRef.current;

    // Record rotation: motor while playing, scroll scratch on top.
    if (!reduceMotion) {
      let degrees = rotate.get();
      if (isPlaying) degrees += PLAY_SPEED * seconds;
      degrees += scrollVelocity.get() * SCRATCH * seconds;
      rotate.set(degrees % 360);
    }

    // EQ ring: follow the analyser while playing, decay to silence after.
    const levels = levelsRef.current;
    const graph = graphRef.current;
    if (graph && isPlaying) graph.analyser.getByteFrequencyData(graph.bins);
    const usableBins = graph ? Math.floor(graph.bins.length * 0.7) : 0;
    let peak = 0;
    let total = 0;
    for (let i = 0; i < EQ_BARS; i += 1) {
      let target = 0;
      if (graph && isPlaying) {
        // Mirror the spectrum so the ring is symmetrical: bass at the top.
        const mirrored = Math.min(i, EQ_BARS - 1 - i) / (EQ_BARS / 2);
        target = graph.bins[Math.floor(mirrored * usableBins)] / 255;
      }
      levels[i] = Math.max(target, levels[i] * 0.88);
      peak = Math.max(peak, levels[i]);
      total += levels[i];
    }
    if (peak > 0.01 || isPlaying) drawEq(levels);
    turntableRef.current?.style.setProperty("--level", (total / EQ_BARS).toFixed(3));
  });

  return (
    <div
      ref={turntableRef}
      className={`turntable${playing ? " is-playing" : ""}`}
      id="featured-mix"
    >
      <div className="record-stage">
        <div className="record-sleeve" aria-hidden="true">
          <Image src={pampamLive} alt="" sizes="(max-width: 670px) 50vw, 300px" />
          <Image
            className="record-sleeve-logo"
            src={logo}
            alt=""
            sizes="(max-width: 670px) 40vw, 240px"
          />
        </div>
        <button
          className="record record-control"
          id="mix-play"
          type="button"
          aria-label={`${playing ? "Pause" : "Play"} ${mix.title}`}
          onClick={toggle}
        >
          <canvas ref={canvasRef} className="record-eq" aria-hidden="true" />
          <motion.span className="record-spin" style={{ rotate }} aria-hidden="true">
            <svg viewBox="0 0 200 200" className="record-ring-text">
              <defs>
                <path
                  id="record-ring-path"
                  d="M100,100 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                {/* textLength = the ring's circumference (2π × 44), so the text closes the loop. */}
                <textPath href="#record-ring-path" textLength={276} lengthAdjust="spacing">
                  EVERYBODY LOVES PAMPAM • EVERYBODY LOVES PAMPAM •
                </textPath>
              </text>
            </svg>
          </motion.span>
          <span className="record-label">
            <span className="record-play-icon" aria-hidden="true"></span>
          </span>
        </button>
      </div>
      <div className="turntable-controls">
        <span id="mix-current" aria-hidden="true">
          {formatMixTime(current)}
        </span>
        <input
          id="mix-seek"
          type="range"
          min={0}
          max={duration ?? 1}
          value={current}
          step={0.01}
          aria-label="Playback position"
          aria-valuetext={formatMixTime(current)}
          disabled={duration === null}
          onChange={(event) => seek(Number(event.target.value))}
        />
        <span id="mix-duration" aria-hidden="true">
          {duration === null ? "0:00" : formatMixTime(duration)}
        </span>
      </div>
      <p id="mix-feedback" className="form-status" role="status">
        {error}
      </p>
    </div>
  );
}
