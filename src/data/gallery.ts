export type Oeuvre = {
  code: string; // "0034"
  titre: string;
  technique: string;
  dimensions: string;
  annee: string;
  image: string; // /oeuvres/... — laisser vide ("") pour un placeholder gris
  alt: string;
};

export type Univers = "bleu" | "rouge" | "vert";

export type Artiste = {
  slug: string;
  nom: string;
  segment: string; // "01"
  univers: Univers;
  bio: string;
  oeuvres: Oeuvre[];
  video?: { titre: string; src: string; poster: string; duree: string };
};

/* ------------------------------------------------------------------ */
/*  Métadonnées de la pellicule                                        */
/* ------------------------------------------------------------------ */
export const pellicule = {
  reference: "PELLICULE PQ-26",
  metrageTotal: 212, // longueur nominale de la bobine (0212)
  eyebrow: "PORQUEROLLES · VAR · FRANCE",
  titre: ["GALERIE ÉPHÉMÈRE", "DE PORQUEROLLES"],
  annee: "2026",
  baseline: "du vent, des mots, des regards…",
} as const;

/* ------------------------------------------------------------------ */
/*  Informations « Fin de bande »                                      */
/* ------------------------------------------------------------------ */
export const infos = {
  lieu: "TODO — lieu de la galerie, Porquerolles",
  dates: "TODO — dates de l'exposition",
  contact: {
    nom: "Franck Saunier",
    email: "TODO — adresse e-mail",
    tel: "TODO — numéro de téléphone",
    instagram: "TODO — @compte_instagram",
  },
} as const;

/* ------------------------------------------------------------------ */
/*  Artistes                                                           */
/* ------------------------------------------------------------------ */
export const artistes: Artiste[] = [
  {
    slug: "michel-metaireau",
    nom: "Michel Metaireau",
    segment: "01",
    univers: "bleu",
    bio: "Peintre de la côte varoise. Régates, calanques, fêtes de village — une lumière franche, posée au couteau.",
    oeuvres: [
      {
        code: "0034",
        titre: "Régate dans la houle",
        technique: "Huile sur toile",
        dimensions: "100 × 100 cm",
        annee: "2025",
        image: "/oeuvres/1000125937.jpg",
        alt: "Voiliers de régate pris dans une houle bleue, coques inclinées sous le vent.",
      },
      {
        code: "0072",
        titre: "Pins parasols, la calanque",
        technique: "Huile sur toile",
        dimensions: "89 × 116 cm",
        annee: "2024",
        image: "/oeuvres/1000125937.jpg",
        alt: "Pins parasols surplombant une calanque turquoise sous une lumière de midi.",
      },
      {
        code: "0128",
        titre: "Le bal de village",
        technique: "Acrylique sur toile",
        dimensions: "81 × 100 cm",
        annee: "2024",
        image: "/oeuvres/1000125937.jpg",
        alt: "Foule dansant sur une place de village un soir de fête, guirlandes allumées.",
      },
      {
        code: "0196",
        titre: "Le port au clair de lune",
        technique: "Huile sur toile",
        dimensions: "100 × 100 cm",
        annee: "2023",
        image: "/oeuvres/1000125937.jpg",
        alt: "Port de pêche endormi sous un clair de lune bleu, reflets sur l'eau calme.",
      },
    ],
  },
  {
    // ----------------------------------------------------------------
    // Franck Saunier — univers rouge. Bio et œuvres à compléter
    // (renseigner `image` pour retirer le placeholder gris).
    // ----------------------------------------------------------------
    slug: "franck-saunier",
    nom: "Franck Saunier",
    segment: "02",
    univers: "rouge",
    bio: "TODO — bio de Franck Saunier (2 à 3 phrases, Archivo).",
    // La vidéo ouvre le reel de Franck Saunier, affichée en grand ; on scrolle
    // ensuite vers la droite pour découvrir ses œuvres.
    video: {
      titre: "TODO — titre de la vidéo",
      src: "/videos/franck-saunier.mp4",
      poster: "/oeuvres/1000125937.jpg",
      duree: "TODO",
    },
    oeuvres: [
      {
        code: "0240",
        titre: "TODO — titre de l'œuvre",
        technique: "TODO — technique",
        dimensions: "TODO — dimensions",
        annee: "TODO",
        image: "/oeuvres/1000125937.jpg",
        alt: "TODO — description alternative de l'œuvre 0240.",
      },
      {
        code: "0288",
        titre: "TODO — titre de l'œuvre",
        technique: "TODO — technique",
        dimensions: "TODO — dimensions",
        annee: "TODO",
        image: "/oeuvres/1000125937.jpg",
        alt: "TODO — description alternative de l'œuvre 0288.",
      },
      {
        code: "0316",
        titre: "TODO — titre de l'œuvre",
        technique: "TODO — technique",
        dimensions: "TODO — dimensions",
        annee: "TODO",
        image: "/oeuvres/1000125937.jpg",
        alt: "TODO — description alternative de l'œuvre 0316.",
      },
    ],
  },
  {
    // ----------------------------------------------------------------
    // TODO — artiste 3 : voir les indications de l'artiste 2.
    // ----------------------------------------------------------------
    slug: "todo-artiste-3",
    nom: "TODO — artiste 3",
    segment: "03",
    univers: "vert",
    bio: "TODO — bio de l'artiste 3 (2 à 3 phrases, Archivo).",
    oeuvres: [
      {
        code: "0402",
        titre: "TODO — titre de l'œuvre",
        technique: "TODO — technique",
        dimensions: "TODO — dimensions",
        annee: "TODO",
        image: "/oeuvres/1000125937.jpg",
        alt: "TODO — description alternative de l'œuvre 0402.",
      },
      {
        code: "0455",
        titre: "TODO — titre de l'œuvre",
        technique: "TODO — technique",
        dimensions: "TODO — dimensions",
        annee: "TODO",
        image: "/oeuvres/1000125937.jpg",
        alt: "TODO — description alternative de l'œuvre 0455.",
      },
      {
        code: "0507",
        titre: "TODO — titre de l'œuvre",
        technique: "TODO — technique",
        dimensions: "TODO — dimensions",
        annee: "TODO",
        image: "/oeuvres/1000125937.jpg",
        alt: "TODO — description alternative de l'œuvre 0507.",
      },
    ],
  },
];

/* Correspondance univers → variable CSS de couleur (définie dans globals.css) */
export const universColor: Record<Univers, string> = {
  bleu: "var(--color-bleu)",
  rouge: "var(--color-rouge)",
  vert: "var(--color-vert)",
};
