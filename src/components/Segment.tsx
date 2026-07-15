import Photogramme from "./Photogramme";
import PhotogrammeVideo from "./PhotogrammeVideo";
import { universColor, type Artiste } from "@/data/gallery";

type Props = {
  artiste: Artiste;
  /** Nombre de photogrammes de tête à charger en priorité (LCP). */
  priorityCount?: number;
};

/**
 * Un segment de pellicule = un artiste (section 100vw). Plaque d'identité
 * fixe à gauche, bande de photogrammes en scroll horizontal interne à droite
 * (le seul scroll libre du site). Sous 768px, la plaque passe au-dessus de
 * sa bande.
 */
export default function Segment({ artiste, priorityCount = 0 }: Props) {
  const couleur = universColor[artiste.univers];
  const [initiale, ...reste] = Array.from(artiste.nom);

  return (
    <section
      data-section
      aria-label={`Segment ${artiste.segment} — ${artiste.nom}`}
      className="flex h-full w-screen flex-shrink-0 flex-col px-[34px] py-[34px] md:flex-row md:items-stretch"
    >
      {/* Plaque d'identité */}
      <div className="flex w-full flex-col justify-center border-b border-trait pb-6 md:w-[216px] md:flex-shrink-0 md:border-b-0 md:border-r md:pb-0 md:pr-6">
        <p
          className="font-meta text-xs tracking-[0.18em]"
          style={{ color: couleur }}
        >
          SEGMENT {artiste.segment}
        </p>

        <h2 className="mt-3 font-display text-[54px] leading-[1.02] text-argent">
          <span style={{ color: couleur }}>{initiale}</span>
          {reste.join("")}
        </h2>

        <p className="mt-4 max-w-[26ch] font-lecture text-[13px] leading-snug text-gris-1">
          {artiste.bio}
        </p>

        <p className="mt-5 font-meta text-[11px] tracking-[0.1em] text-gris-2">
          {artiste.oeuvres.length} ŒUVRES · REEL {artiste.segment}
        </p>
      </div>

      {/* Bande de photogrammes — scroll horizontal interne (data-oeuvres) */}
      <div
        data-oeuvres
        className="flex flex-1 items-center gap-10 pt-6 md:h-full md:gap-14 md:pl-6 md:pt-0"
      >
        {/* La vidéo ouvre le reel, en grand ; on scrolle pour voir les œuvres */}
        {artiste.video && (
          <PhotogrammeVideo
            titre={artiste.video.titre}
            src={artiste.video.src}
            poster={artiste.video.poster}
            duree={artiste.video.duree}
            reel={artiste.segment}
          />
        )}

        {artiste.oeuvres.map((oeuvre, i) => (
          <Photogramme
            key={oeuvre.code}
            oeuvre={oeuvre}
            priority={i < priorityCount}
          />
        ))}

        {/* Petit espace en fin de bande : la dernière image reste mise en
            valeur, jamais collée au bord. */}
        <div aria-hidden="true" className="w-8 flex-shrink-0 md:w-16" />
      </div>
    </section>
  );
}
