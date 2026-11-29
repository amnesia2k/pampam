"use client";

import { useEffect, useRef, useState } from "react";
import { Brand } from "@/components/brand";

// Homepage header: mobile menu toggle (was site.js: menu handling).
export function SiteHeader() {
  const [open, setOpen] = useState(false);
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
          <a href="#shows">Shows</a>
          <a href="#gallery">Gallery</a>
          <a href="#about">About</a>
          <a href="#mixes">DJ’s Corner</a>
          <a href="#booking">Book PamPam</a>
        </nav>
        <a className="button button-outline header-cta" href="#newsletter">
          Get show alerts
        </a>
      </div>
    </header>
  );
}
