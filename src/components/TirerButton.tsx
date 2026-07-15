"use client";

/**
 * Bouton « TIREZ LA BANDE » : saute à la section suivante (segment 01),
 * en respectant les ancres de défilement.
 */
export default function TirerButton() {
  function tirer() {
    const bande = document.querySelector<HTMLElement>("[data-bande]");
    if (!bande) return;
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reduce === "true";
    const behavior: ScrollBehavior = reduce ? "auto" : "smooth";
    if (bande.classList.contains("is-vertical")) {
      bande.scrollTo({ top: bande.clientHeight, behavior });
    } else {
      bande.scrollTo({ left: bande.clientWidth, behavior });
    }
  }

  return (
    <button
      onClick={tirer}
      className="group inline-flex items-center gap-3 border border-argent/50 px-5 py-2.5 font-meta text-sm tracking-[0.14em] text-argent transition-colors hover:border-crayon"
    >
      TIREZ LA BANDE
      <span className="chevrons text-crayon">▸▸▸</span>
    </button>
  );
}
