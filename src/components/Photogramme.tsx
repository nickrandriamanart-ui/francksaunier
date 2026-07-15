import Image from "next/image";
import type { Oeuvre } from "@/data/gallery";

type Props = {
  oeuvre: Oeuvre;
  priority?: boolean;
};

/**
 * Un photogramme sur la bande : image carrée (object-fit: cover),
 * code en surimpression, cartel technique en dessous.
 * Si `image` est vide, on affiche un placeholder gris rayé avec le code.
 */
export default function Photogramme({ oeuvre, priority = false }: Props) {
  return (
    <figure className="photogramme">
      <div className="photogramme__frame">
        <span className="photogramme__code">{oeuvre.code}</span>
        {oeuvre.image ? (
          <Image
            src={oeuvre.image}
            alt={oeuvre.alt}
            fill
            sizes="288px"
            priority={priority}
            className="object-cover"
          />
        ) : (
          <div className="photogramme__placeholder">{oeuvre.code}</div>
        )}
      </div>

      <figcaption className="px-1 pt-2">
        <p className="font-lecture text-[12px] leading-tight text-argent">
          {oeuvre.titre}
        </p>
        <p className="font-meta text-[10px] leading-tight text-gris-2">
          {oeuvre.technique} · {oeuvre.dimensions} · {oeuvre.annee}
        </p>
      </figcaption>
    </figure>
  );
}
