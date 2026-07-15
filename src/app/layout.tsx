import type { Metadata } from "next";
import { Marcellus, Space_Mono, Caveat } from "next/font/google";
import "./globals.css";

// Display + annotation : Caveat (manuscrite, poids 500–700)
const caveat = Caveat({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});
// Lecture : Marcellus (romaine fine et aérée, un seul poids)
const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});
// Méta : Space Mono — inchangé
const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://galerie-porquerolles.vercel.app"),
  title: "Galerie Éphémère de Porquerolles — 2026",
  description:
    "Une galerie d'art éphémère sur l'île de Porquerolles (Var). Trois peintres, une pellicule à dérouler. Du vent, des mots, des regards.",
  openGraph: {
    title: "Galerie Éphémère de Porquerolles — 2026",
    description:
      "Trois peintres exposés sur l'île de Porquerolles. Une pellicule photo à dérouler à l'horizontale.",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/oeuvres/metaireau-0034.jpg",
        width: 1200,
        height: 630,
        alt: "Régate dans la houle — Michel Metaireau",
      },
    ],
  },
};

// Applique la préférence « réduire les animations » avant le premier rendu.
const noFlashReduce = `try{if(localStorage.getItem('pq26-reduce-motion')==='true'){document.documentElement.dataset.reduce='true';}}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${caveat.variable} ${marcellus.variable} ${spaceMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: noFlashReduce }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
