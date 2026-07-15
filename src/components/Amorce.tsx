import TirerButton from "./TirerButton";
import { pellicule } from "@/data/gallery";

/**
 * AMORCE — section 01, plein écran. Le contenu est centré et gardé à
 * l'écart des rails de perforations (fixes, en haut/bas ou sur les côtés).
 */
export default function Amorce({ total }: { total: number }) {
  const totalStr = String(total).padStart(2, "0");

  return (
    <section
      data-section
      aria-label="Amorce"
      className="flex h-full w-screen flex-shrink-0 flex-col px-[34px] py-[34px] md:h-full"
    >
      <div className="relative flex flex-1 flex-col items-center justify-center px-6 text-center">
        <p className="mb-6 font-meta text-xs tracking-[0.32em] text-gris-1">
          {pellicule.eyebrow}
        </p>

        <h1 className="font-display leading-[1.04] text-argent">
          <span className="block text-[clamp(58px,11vw,140px)]">
            {pellicule.titre[0]}
          </span>
          <span className="block text-[clamp(58px,11vw,140px)]">
            {pellicule.titre[1]}
          </span>
        </h1>

        <span
          className="mt-2 font-annotation text-4xl text-crayon sm:text-5xl"
          style={{ transform: "rotate(-6deg)", fontWeight: 600 }}
        >
          {pellicule.annee}
        </span>

        <p className="mt-6 font-lecture text-base italic text-gris-1 sm:text-lg">
          {pellicule.baseline}
        </p>

        <div className="mt-9">
          <TirerButton />
        </div>
      </div>

      {/* Pied : compteur de section à gauche, référence pellicule à droite */}
      <div className="pointer-events-none flex items-end justify-between font-meta text-xs tracking-[0.1em] text-gris-2">
        <span>SECTION 01 / {totalStr}</span>
        <span>{pellicule.reference}</span>
      </div>
    </section>
  );
}
