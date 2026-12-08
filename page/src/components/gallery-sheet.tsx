"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/content/site";
import { galleryImages } from "@/lib/images";
import { EASE_OUT } from "@/motion/beat";

/**
 * "From the booth" contact sheet: photos as film frames. Opening one expands
 * the frame itself into a lightbox (shared layoutId), and closing shrinks it
 * back into place.
 */
export function GallerySheet({ photos }: { photos: Photo[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = photos.find((photo) => photo.id === openId) ?? null;

  // While open: lock scroll, keep focus on Close, Escape closes,
  // and focus returns to the frame that opened it.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const trigger = triggerRef.current;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenId(null);
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      html.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  return (
    <>
      <div className={`contact-sheet${photos.length === 1 ? " is-single" : ""}`}>
        {photos.map((photo, index) => (
          <figure className="sheet-frame" key={photo.id}>
            <button
              type="button"
              aria-label={`Enlarge photo: ${photo.alt}`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setOpenId(photo.id);
              }}
            >
              <motion.span className="sheet-photo" layoutId={`photo-${photo.id}`}>
                <Image
                  src={galleryImages[photo.id]}
                  alt={photo.alt}
                  sizes="(max-width: 1000px) 100vw, 60vw"
                />
              </motion.span>
              {/* Grease-pencil circle, drawn on hover like a contact-sheet pick. */}
              <svg className="grease-mark" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
                <path
                  pathLength={1}
                  d="M12,34 C9,12 88,4 92,28 C96,52 22,60 10,38 C5,28 28,13 62,15"
                />
              </svg>
              <span className="photo-expand" aria-hidden="true">
                +
              </span>
            </button>
            <figcaption>
              <span className="frame-no">{String(index + 1).padStart(2, "0")}A</span>
              {photo.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={open.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            onClick={(event) => {
              if (event.target === event.currentTarget) setOpenId(null);
            }}
          >
            <motion.span
              className="lightbox-photo"
              layoutId={`photo-${open.id}`}
              transition={{ type: "spring", stiffness: 260, damping: 30 }}
            >
              <Image src={galleryImages[open.id]} alt={open.alt} sizes="min(92vw, 900px)" />
            </motion.span>
            <button
              ref={closeRef}
              className="button button-outline lightbox-close"
              type="button"
              onClick={() => setOpenId(null)}
            >
              Close
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
