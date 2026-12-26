"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Shot } from "@/lib/site";

export default function Gallery({ shots }: { shots: Shot[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const shot = index === null ? null : shots[index];
  const step = (by: number) => setIndex((i) => ((i ?? 0) + by + shots.length) % shots.length);

  return (
    <>
      <ul className="gallery" data-count={shots.length}>
        {shots.map((s, i) => (
          <li key={s.src}>
            <button
              type="button"
              aria-label={`Enlarge: ${s.caption}`}
              onClick={() => {
                setIndex(i);
                dialogRef.current?.showModal();
              }}
            >
              <Image src={s.src} width={s.width} height={s.height} alt={s.alt} sizes="(max-width: 800px) 92vw, 46vw" />
            </button>
            <p>{s.caption}</p>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label="Screenshot"
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (shots.length < 2) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {shot && (
          <div>
            <div className="lightbox-bar">
              <p>{shot.caption}</p>
              {shots.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)}>
                    Previous
                  </button>
                  <button type="button" onClick={() => step(1)}>
                    Next
                  </button>
                </>
              )}
              <button type="button" onClick={() => dialogRef.current?.close()}>
                Close
              </button>
            </div>
            <Image src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} sizes="94vw" />
          </div>
        )}
      </dialog>
    </>
  );
}
