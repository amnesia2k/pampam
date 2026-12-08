"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";
import { INTRO_SEEN_KEY } from "@/components/opening/intro-script";
import { logo } from "@/lib/images";
import { BPM, SECONDS_PER_REV } from "@/motion/beat";

gsap.registerPlugin(useGSAP);

/** Longest we hold the reveal waiting for the hero image and fonts. */
const READY_TIMEOUT_MS = 1500;

// "Needle drop" opening (GSAP). The record spins up while a BPM readout counts
// to the site tempo, the tonearm drops, then the stage splits like a
// crossfader to hand off into the hero. Shown only when the <head> script set
// html[data-intro="play"]; CSS keeps it hidden otherwise and hides it after 5s
// as a failsafe if this script never runs.
export function Opening() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.dataset.intro !== "play") return;

      // Hero pieces this intro hands off to (only on the homepage).
      const heroImage = document.querySelector<HTMLImageElement>(".hero-image img");
      const heroTitle = document.querySelector<HTMLElement>("#hero-title");
      const heroCopy = gsap.utils.toArray<HTMLElement>(
        ".hero-copy .eyebrow, .hero-description, .hero-actions",
      );
      const heroTargets = [heroImage, heroTitle, ...heroCopy].filter(Boolean);

      if (heroImage) gsap.set(heroImage, { scale: 1.08 });
      if (heroTitle) gsap.set(heroTitle, { opacity: 0, y: 40, scale: 0.92, rotate: -3 });
      if (heroCopy.length) gsap.set(heroCopy, { opacity: 0, y: 18 });

      // Ready = hero image decoded + fonts loaded, capped so we never stall.
      let ready = false;
      const readyPromise = Promise.race([
        Promise.all([
          document.fonts?.ready,
          heroImage?.decode().catch(() => undefined),
        ]),
        new Promise((resolve) => setTimeout(resolve, READY_TIMEOUT_MS)),
      ]).then(() => {
        ready = true;
      });

      // The record spins at 33⅓ RPM, ramping up from a standstill.
      const spin = gsap.to(".opening-disc", {
        rotate: 360,
        duration: SECONDS_PER_REV,
        ease: "none",
        repeat: -1,
      });
      spin.timeScale(0.05);
      gsap.to(spin, { timeScale: 1, duration: 0.7, ease: "power2.in" });

      const readout = root.current?.querySelector<HTMLElement>(".opening-bpm-value");
      const counter = { value: 0 };

      let finished = false;
      let skipping = false;
      function finish() {
        if (finished) return;
        finished = true;
        spin.kill();
        if (heroTargets.length) {
          gsap.set(heroTargets, { clearProps: "opacity,transform,scale,rotate,x,y" });
        }
        try {
          sessionStorage.setItem(INTRO_SEEN_KEY, "1");
        } catch {
          // Private mode: the intro may replay, which is harmless.
        }
        delete html.dataset.intro;
      }

      const tl = gsap.timeline({ onComplete: finish });
      tl.fromTo(
        ".opening-record",
        { scale: 0.55, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" },
        0,
      )
        .fromTo(
          counter,
          { value: 0 },
          {
            value: BPM,
            duration: 0.8,
            ease: "power2.out",
            onUpdate: () => {
              if (readout) readout.textContent = String(Math.round(counter.value)).padStart(3, "0");
            },
          },
          0.1,
        )
        .fromTo(
          ".opening-arm",
          { rotate: -32 },
          { rotate: 0, duration: 0.45, ease: "power3.inOut" },
          0.3,
        )
        // Needle hits the groove: one pulse ripples out.
        .fromTo(
          ".opening-pulse",
          { scale: 0.7, opacity: 0.9 },
          { scale: 2.4, opacity: 0, duration: 0.6, ease: "power2.out" },
          0.75,
        )
        .addLabel("open", 0.9)
        .call(
          () => {
            if (!ready && !finished && !skipping) {
              tl.pause();
              readyPromise.then(() => tl.play());
            }
          },
          [],
          "open-=0.01",
        )
        .to(".opening-center", { scale: 0.86, opacity: 0, duration: 0.25, ease: "power2.in" }, "open")
        // Crossfader: the two halves slide apart.
        .to(".opening-half-a", { xPercent: -101, duration: 0.75, ease: "power4.inOut" }, "open")
        .to(".opening-half-b", { xPercent: 101, duration: 0.75, ease: "power4.inOut" }, "open");

      if (heroImage) tl.to(heroImage, { scale: 1, duration: 1.1, ease: "power2.out" }, "open");
      if (heroCopy.length) {
        tl.to(heroCopy, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.07 }, "open+=0.3");
      }
      if (heroTitle) {
        // The logo lands last, like a sticker slapped on.
        tl.to(
          heroTitle,
          { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 0.6, ease: "back.out(2)" },
          "open+=0.42",
        );
      }

      // Any input skips straight to the page.
      const skipEvents = ["keydown", "wheel", "touchstart", "pointerdown"] as const;
      function skip() {
        skipping = true;
        tl.progress(1);
        finish();
      }
      skipEvents.forEach((event) => window.addEventListener(event, skip, { passive: true, once: true }));

      // Only detach listeners here: useGSAP reverts the tweens itself, and
      // React's dev double-mount must not mark the intro as already seen.
      return () => {
        skipEvents.forEach((event) => window.removeEventListener(event, skip));
      };
    },
    { scope: root },
  );

  return (
    <div className="opening" ref={root} aria-hidden="true">
      <div className="opening-half opening-half-a" />
      <div className="opening-half opening-half-b" />
      <div className="opening-center">
        <div className="opening-record">
          <div className="opening-disc">
            <div className="opening-label">
              <Image src={logo} alt="" sizes="140px" loading="eager" />
            </div>
          </div>
          <span className="opening-pulse" />
          <span className="opening-arm" />
        </div>
        <p className="opening-bpm">
          <span className="opening-bpm-value">000</span> BPM
        </p>
      </div>
    </div>
  );
}
