"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  titre: string;
  src: string;
  poster: string;
  onClose: () => void;
};

/**
 * Lecteur vidéo plein écran. La bande disparaît derrière un fond noir.
 * Barre de progression ambre (--color-ambre). Piégeage du focus,
 * fermeture au clavier (Escape) ou au clic sur ✕.
 */
export default function ModaleVideo({ titre, src, poster, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Focus initial + restauration à la fermeture
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => previouslyFocused?.focus?.();
  }, []);

  // Escape + piégeage du focus (Tab / Shift+Tab)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const root = dialogRef.current;
      if (!root) return;
      const focusables = root.querySelectorAll<HTMLElement>(
        'button, [href], video, input, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [onClose]);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  function onTimeUpdate() {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  }

  function seek(e: React.MouseEvent<HTMLButtonElement>) {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    v.currentTime = ratio * v.duration;
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={titre}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-noir"
    >
      <button
        ref={closeRef}
        onClick={onClose}
        aria-label="Fermer la vidéo"
        className="absolute right-5 top-4 z-10 flex h-11 w-11 items-center justify-center border border-trait font-meta text-xl text-argent transition-colors hover:border-crayon hover:text-crayon"
      >
        ✕
      </button>

      <div className="w-full max-w-[min(92vw,1100px)] px-4">
        <h2 className="mb-3 font-display text-4xl text-argent sm:text-6xl">
          {titre}
        </h2>

        <div className="relative aspect-video w-full bg-black">
          {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            onTimeUpdate={onTimeUpdate}
            onEnded={() => setPlaying(false)}
            onClick={togglePlay}
            className="h-full w-full object-contain"
            playsInline
          />
          {!playing && (
            <button
              onClick={togglePlay}
              aria-label="Lire la vidéo"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-argent/80 bg-black/40 text-2xl text-argent">
                ▶
              </span>
            </button>
          )}
        </div>

        {/* Barre de progression ambre */}
        <div className="mt-3 flex items-center gap-3">
          <button
            onClick={togglePlay}
            aria-label={playing ? "Pause" : "Lecture"}
            className="font-meta text-xs text-gris-1 hover:text-argent"
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <button
            onClick={seek}
            aria-label="Position dans la vidéo"
            className="relative h-[6px] flex-1 cursor-pointer bg-trait"
          >
            <span
              className="absolute left-0 top-0 h-full"
              style={{ width: `${progress}%`, background: "var(--color-ambre)" }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
