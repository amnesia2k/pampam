"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/brand";
import { tracks } from "@/content/site";

// The nav lists sections as a tracklist (Side A / Side B).
const NAV_TRACKS = tracks.filter((track) => track.id !== "newsletter");

/** Homepage header: tracklist nav, active-track marker, mobile menu. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Highlight the track whose section crosses the middle of the screen.
  useEffect(() => {
    const sections = NAV_TRACKS.map((track) => document.getElementById(track.id)).filter(
      (section): section is HTMLElement => section !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Brand href="#" />
        <button
          ref={menuRef}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav
          id="navigation"
          className="nav"
          aria-label="Main navigation"
          onClick={() => setOpen(false)}
        >
          {NAV_TRACKS.map((track) => (
            <a
              key={track.id}
              href={`#${track.id}`}
              aria-current={active === track.id ? "location" : undefined}
            >
              {active === track.id ? (
                <motion.span
                  className="nav-marker"
                  layoutId="nav-marker"
                  transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  aria-hidden="true"
                />
              ) : null}
              <span className="nav-code">{track.code}</span> {track.label}
            </a>
          ))}
        </nav>
        <a className="button button-outline header-cta" href="#newsletter">
          Get on the guestlist
        </a>
      </div>
    </header>
  );
}
