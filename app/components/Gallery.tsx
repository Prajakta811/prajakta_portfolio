"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Screenshot } from "../data/projects";

export default function Gallery({ screenshots }: { screenshots: Screenshot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  // Open / close the native <dialog> when the selected image changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open !== null && !dialog.open) dialog.showModal();
    if (open === null && dialog.open) dialog.close();
  }, [open]);

  function step(direction: number) {
    setOpen((current) =>
      current === null ? null : (current + direction + screenshots.length) % screenshots.length,
    );
  }

  if (screenshots.length === 0) return null;
  const active = open === null ? null : screenshots[open];

  return (
    <section className="gallery">
      <h2>Screenshots</h2>
      <p className="muted">
        Click any image to see it full size. Customer and financial data is blurred for privacy.
      </p>

      <div className="gallery-grid">
        {screenshots.map((shot, i) => (
          <figure key={shot.src}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Open ${shot.title}`}>
              <Image src={shot.src} alt={shot.caption} width={1800} height={1030} sizes="(max-width: 800px) 100vw, 50vw" />
            </button>
            <figcaption>
              <strong>{shot.title}</strong> {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        {active && (
          <>
            <div className="lightbox-top">
              <strong>{active.title}</strong>
              <button type="button" onClick={() => setOpen(null)} autoFocus>
                Close ✕
              </button>
            </div>
            <Image src={active.src} alt={active.caption} width={1800} height={1030} sizes="95vw" />
            <div className="lightbox-bottom">
              <button type="button" onClick={() => step(-1)}>← Previous</button>
              <span>
                {(open ?? 0) + 1} / {screenshots.length}
              </span>
              <button type="button" onClick={() => step(1)}>Next →</button>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
