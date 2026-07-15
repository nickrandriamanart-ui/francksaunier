"use client";

import { useEffect, useState } from "react";
import ModaleVideo from "./ModaleVideo";
import { useScrollLock } from "./ScrollLockContext";

type Props = {
  titre: string;
  src: string;
  poster: string;
  duree: string;
  reel: string; // "01"
};

/**
 * Anomalie dans la cadence : un photogramme plus large (360×200) que ses
 * voisins, encadré de deux barres verticales crayon rouge, annoté « ▶ vidéo ! »
 * au crayon gras. Ouvre la ModaleVideo.
 */
export default function PhotogrammeVideo({
  titre,
  src,
  poster,
  duree,
  reel,
}: Props) {
  const [open, setOpen] = useState(false);
  const setLocked = useScrollLock();

  useEffect(() => {
    setLocked(open);
    return () => setLocked(false);
  }, [open, setLocked]);

  return (
    <div className="relative flex flex-shrink-0 items-center px-4">
      {/* Annotation manuscrite débordante */}
      <span
        aria-hidden="true"
        className="absolute -top-2 right-4 z-10 font-annotation text-3xl text-crayon md:text-4xl"
        style={{ transform: "rotate(-8deg)", fontWeight: 600 }}
      >
        ▶ vidéo !
      </span>

      {/* Barres verticales crayon rouge de part et d'autre */}
      <span
        aria-hidden="true"
        className="h-[180px] w-[3px] flex-shrink-0 md:h-[340px]"
        style={{ background: "var(--color-crayon)" }}
      />

      <button
        onClick={() => setOpen(true)}
        aria-label={`Lire la vidéo : ${titre} (${duree})`}
        className="group relative h-[180px] w-[300px] flex-shrink-0 overflow-hidden bg-black md:h-[340px] md:w-[604px]"
        style={{ borderRadius: 0 }}
      >
        {/* Poster en fond */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-70 transition-opacity group-hover:opacity-90"
        />
        {/* Bouton play cerclé */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-argent bg-black/40 text-xl text-argent md:h-24 md:w-24 md:text-3xl">
            ▶
          </span>
        </span>
        {/* Cartel bas */}
        <span className="absolute bottom-3 left-4 font-meta text-[11px] tracking-[0.05em] text-argent [text-shadow:0_1px_3px_#000] md:text-[13px]">
          REEL {reel} · FILM · {duree}
        </span>
      </button>

      <span
        aria-hidden="true"
        className="h-[180px] w-[3px] flex-shrink-0 md:h-[340px]"
        style={{ background: "var(--color-crayon)" }}
      />

      {open && (
        <ModaleVideo
          titre={titre}
          src={src}
          poster={poster}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
