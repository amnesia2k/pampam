"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";
import type { Mix } from "@/content/site";

export type AudioGraph = {
  context: AudioContext;
  analyser: AnalyserNode;
  bins: Uint8Array<ArrayBuffer>;
};

type AudioContextValue = {
  mix: Mix;
  playing: boolean;
  /** True once the visitor has pressed play at least once. */
  started: boolean;
  current: number;
  duration: number | null;
  error: string;
  toggle: () => Promise<void>;
  seek: (seconds: number) => void;
  /** Live values for animation loops (read without re-rendering). */
  graphRef: RefObject<AudioGraph | null>;
  playingRef: RefObject<boolean>;
  /** Whether the DJ's Corner turntable is on screen (hides the mini player). */
  turntableVisible: boolean;
  setTurntableVisible: (visible: boolean) => void;
};

const AudioCtx = createContext<AudioContextValue | null>(null);

export function useMixAudio() {
  const value = useContext(AudioCtx);
  if (!value) throw new Error("useMixAudio must be used inside <AudioProvider>");
  return value;
}

/**
 * Owns the single <audio> element for the featured mix. It lives in the root
 * layout, so playback keeps going while the visitor moves between pages.
 * Audio only ever starts from a visitor's press: nothing autoplays.
 */
export function AudioProvider({ mix, children }: { mix: Mix; children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const graphRef = useRef<AudioGraph | null>(null);
  const playingRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [turntableVisible, setTurntableVisible] = useState(false);

  function setPlayingState(next: boolean) {
    playingRef.current = next;
    setPlaying(next);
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

  useEffect(() => {
    const graph = graphRef;
    return () => void graph.current?.context.close();
  }, []);

  /** Route the <audio> through an analyser. Must run inside a user gesture. */
  function connectAnalyser(audio: HTMLAudioElement) {
    if (graphRef.current) return graphRef.current;
    const AudioCtor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    try {
      const context = new AudioCtor();
      const source = context.createMediaElementSource(audio);
      const analyser = context.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.78;
      source.connect(analyser);
      analyser.connect(context.destination);
      graphRef.current = { context, analyser, bins: new Uint8Array(analyser.frequencyBinCount) };
    } catch {
      graphRef.current = null;
    }
    return graphRef.current;
  }

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    setError("");
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      await connectAnalyser(audio)?.context.resume();
      await audio.play();
      setStarted(true);
    } catch {
      setError("Audio is unavailable right now.");
    }
  }

  function seek(seconds: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = seconds;
    setCurrent(audio.currentTime);
  }

  return (
    <AudioCtx.Provider
      value={{
        mix,
        playing,
        started,
        current,
        duration,
        error,
        toggle,
        seek,
        graphRef,
        playingRef,
        turntableVisible,
        setTurntableVisible,
      }}
    >
      {children}
      <audio
        id="mix-audio"
        ref={audioRef}
        src={mix.src}
        preload="metadata"
        onLoadedMetadata={updateDuration}
        onTimeUpdate={() => {
          if (audioRef.current) setCurrent(audioRef.current.currentTime);
        }}
        onPlay={() => setPlayingState(true)}
        onPause={() => setPlayingState(false)}
        onEnded={() => setPlayingState(false)}
        onError={() => setError("Audio is unavailable right now.")}
      />
    </AudioCtx.Provider>
  );
}
