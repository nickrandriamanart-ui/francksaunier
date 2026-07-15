import { infos, pellicule } from "@/data/gallery";

/**
 * CONTACT / FIN DE BANDE — section 05, plein écran.
 * Version sobre : la signature « fin de bobine » (décompte + FIN) en retrait,
 * puis le contact comme point focal, en grand. Lieu, dates et plan restent
 * en mentions discrètes. Beaucoup de vide.
 */
export default function Contact({ total }: { total: number }) {
  const totalStr = String(total).padStart(2, "0");

  return (
    <section
      data-section
      aria-label="Contact — fin de bande"
      className="flex h-full w-screen flex-shrink-0 flex-col items-center justify-between px-[34px] pb-[72px] pt-[48px] text-center"
    >
      {/* Leader : décompte + FIN — discret */}
      <div className="flex flex-col items-center">
        <div className="relative flex h-24 w-24 items-center justify-center md:h-28 md:w-28">
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "conic-gradient(var(--color-crayon) 0deg 84deg, transparent 84deg 360deg)",
              WebkitMask:
                "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
              mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #000 calc(100% - 2px))",
            }}
          />
          <span className="absolute inset-[6px] rounded-full border border-gris-3" />
          <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gris-3/50" />
          <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gris-3/50" />
          <span className="relative font-display text-[60px] leading-none text-argent md:text-[76px]">
            3
          </span>
        </div>
        <p className="mt-3 font-display text-2xl text-gris-2 md:text-3xl">FIN</p>
      </div>

      {/* Contact — le point focal, en grand */}
      <div className="flex flex-col items-center">
        <p className="font-meta text-[11px] tracking-[0.28em] text-crayon">
          CONTACT
        </p>
        <p className="mt-4 font-display text-[44px] leading-none text-argent md:text-7xl">
          {infos.contact.nom}
        </p>
        <div className="mt-7 flex flex-col gap-3 font-lecture text-xl leading-none text-gris-1 md:text-3xl">
          <p>{infos.contact.email}</p>
          <p>{infos.contact.tel}</p>
          <p>{infos.contact.instagram}</p>
        </div>
      </div>

      {/* Lieu · dates · plan — mentions discrètes */}
      <div className="flex flex-col items-center gap-1.5 font-meta text-[11px] leading-relaxed tracking-[0.12em] text-gris-2">
        <p>
          <span className="text-gris-3">LIEU</span> — {infos.lieu}
        </p>
        <p>
          <span className="text-gris-3">DATES</span> — {infos.dates}
        </p>
        <p className="text-gris-3">PLAN DE L&apos;ÎLE — carte à venir</p>
      </div>

      {/* Bandeau de chutes */}
      <div className="flex flex-col items-center gap-1 font-meta text-[10px] tracking-[0.14em] text-gris-3">
        <span>
          ▸ PELLICULE PORQUEROLLES · {pellicule.annee} · SAFETY FILM
        </span>
        <span>
          SECTION {totalStr} / {totalStr} · FIN DE BOBINE
        </span>
      </div>
    </section>
  );
}
