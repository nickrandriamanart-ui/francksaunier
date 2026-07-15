"use client";

import { useEffect, useState } from "react";

const KEY = "pq26-reduce-motion";

/**
 * Bascule « réduire les animations », persistée en localStorage. Agit en
 * posant data-reduce="true" sur <html> (voir les règles dans globals.css).
 * Un script inline dans le layout applique la préférence avant le premier
 * rendu pour éviter tout flash.
 */
export default function ReduceMotionToggle() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(document.documentElement.dataset.reduce === "true");
  }, []);

  function toggle() {
    const next = !reduced;
    setReduced(next);
    document.documentElement.dataset.reduce = next ? "true" : "false";
    try {
      localStorage.setItem(KEY, next ? "true" : "false");
    } catch {
      /* stockage indisponible — sans conséquence */
    }
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={reduced}
      className="fixed right-5 top-8 z-50 border border-trait bg-noir/80 px-3 py-1.5 font-meta text-[11px] tracking-[0.08em] text-gris-1 backdrop-blur-sm transition-colors hover:border-crayon hover:text-argent"
    >
      {reduced ? "animations : réduites" : "réduire les animations"}
    </button>
  );
}
