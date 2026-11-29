"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { logo, pampamLive } from "@/lib/images";

// Featured mix / vinyl player (was site.js: mix player handling).
const MIX_TITLE = "test beat";

function formatMixTime(seconds: number) {
  const elapsed = Math.floor(seconds);
  const minutes = Math.floor(elapsed / 60);
  const remainder = String(elapsed % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

export function MixPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");

  function reportAudioError() {
    setFeedback("Audio is unavailable right now.");
  }

  function updateDuration() {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    setDuration(audio.duration);
    setCurrent(audio.currentTime);
  }

  // Metadata may already be loaded before the handler attaches.
  useEffect(() => {
    if (audioRef.current && audioRef.current.readyState >= 1) updateDuration();
  }, []);

  async function handlePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    setFeedback("");
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await audio.play();
    } catch {
      reportAudioError();
    }
  }

  const seekMax = duration ?? 1;

  return (
    <div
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
          aria-label={`${playing ? "Pause" : "Play"} ${MIX_TITLE}`}
          onClick={handlePlay}
        >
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
          max={seekMax}
          value={current}
          step={0.01}
          aria-label="Playback position"
          aria-valuetext={formatMixTime(current)}
          disabled={duration === null}
          onChange={(event) => {
            const audio = audioRef.current;
            if (!audio) return;
            audio.currentTime = Number(event.target.value);
            setCurrent(audio.currentTime);
          }}
        />
        <span id="mix-duration" aria-hidden="true">
          {duration === null ? "0:00" : formatMixTime(duration)}
        </span>
      </div>
      <audio
        id="mix-audio"
        ref={audioRef}
        src="/assets/player-demo.wav"
        preload="metadata"
        onLoadedMetadata={updateDuration}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrent(audioRef.current.currentTime);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={reportAudioError}
      />
      <p id="mix-feedback" className="form-status" role="status">
        {feedback}
      </p>
    </div>
  );
}
