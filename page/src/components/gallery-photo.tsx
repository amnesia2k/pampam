"use client";

import Image from "next/image";
import { useRef, type MouseEvent } from "react";
import { pampamLive } from "@/lib/images";

// Gallery photo + full-size dialog (was site.js: photoDialog handling).
export function GalleryPhoto() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) dialogRef.current?.close();
  }

  return (
    <>
      <figure className="gallery-photo">
        <button
          type="button"
          aria-label="Enlarge the photo of DJ PamPam"
          onClick={() => dialogRef.current?.showModal()}
        >
          <Image
            src={pampamLive}
            alt="DJ PamPam behind the decks"
            sizes="(max-width: 1000px) 100vw, 60vw"
          />
          <span className="photo-expand" aria-hidden="true">
            +
          </span>
        </button>
      </figure>
      <dialog
        id="photo-dialog"
        ref={dialogRef}
        aria-label="Photo of DJ PamPam"
        onClick={handleDialogClick}
      >
        <form method="dialog">
          <button className="button button-outline" aria-label="Close photo">
            Close
          </button>
        </form>
        <Image
          src={pampamLive}
          alt="Full photo of DJ PamPam during a set"
          sizes="min(94vw, 650px)"
        />
      </dialog>
    </>
  );
}
