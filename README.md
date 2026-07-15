# Galerie Éphémère de Porquerolles — 2026

Site vitrine one-page pour une galerie d'art éphémère sur l'île de Porquerolles (Var).
Le site est **une pellicule photo qu'on déroule à l'horizontale** : la molette verticale
est convertie en défilement latéral. Chaque œuvre est un photogramme, chaque artiste un
segment de pellicule.

**Stack** : Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · déploiement Vercel.
Aucun CMS, aucune base de données — tout le contenu vit dans un fichier typé.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de production
npm run lint     # ESLint
```

## Où vit le contenu

Tout est dans **[`src/data/gallery.ts`](src/data/gallery.ts)** — aucun texte n'est codé en
dur dans les composants. Les types `Oeuvre` et `Artiste` y sont définis.

### Remplacer les TODO (artistes 2 et 3, infos, contact)

Les artistes 2 et 3 et les informations de fin de bande sont des `TODO` explicites,
prêts à substituer :

- **Artistes 2 & 3** : dans `artistes[]`, remplacez `nom`, `bio`, et chaque œuvre
  (`titre`, `technique`, `dimensions`, `annee`, `alt`). Renseignez `image` pour retirer
  le placeholder gris. L'`univers` (`rouge` / `vert`) est déjà réglé — ne le changez que
  si vous voulez une autre dominante chromatique (`bleu` | `rouge` | `vert`).
- **Fin de bande** : objet `infos` (`lieu`, `dates`) et `infos.contact`
  (`email`, `tel`, `instagram`).

### Ajouter une œuvre

1. Déposez l'image dans `public/oeuvres/` (ex. `metaireau-0210.jpg`).
2. Ajoutez une entrée dans le tableau `oeuvres` de l'artiste concerné :

   ```ts
   {
     code: "0210",
     titre: "Titre de l'œuvre",
     technique: "Huile sur toile",
     dimensions: "100 × 100 cm",
     annee: "2025",
     image: "/oeuvres/metaireau-0210.jpg",
     alt: "Description réelle de l'œuvre pour l'accessibilité.",
   }
   ```

Le compteur `N ŒUVRES` de la plaque se met à jour tout seul.

### La vidéo (segment 01)

Déposez le fichier dans `public/videos/` et un poster dans `public/oeuvres/`, puis
renseignez `artistes[0].video` (`titre`, `src`, `poster`, `duree`). Retirez la clé `video`
pour masquer le photogramme vidéo.

## Images & vidéo

Les fichiers ne sont **pas** versionnés (voir `public/oeuvres/` et `public/videos/`).
Tant qu'une image est absente, `next/image` renvoie un 404 en local mais le build passe ;
un `image: ""` affiche un placeholder gris rayé avec le code de l'œuvre.

Formats conseillés : photogrammes carrés (idéalement ~1200×1200) en JPG/WebP.

## Comportements clés

- **Défilement par ancres** : le site avance section entière par section entière
  (5 sections de 100vw). Molette verticale → un seul saut, verrouillé le temps de la
  transition ; flèches `← →`, `PageUp`/`PageDown`, `Home`/`End` ; swipe tactile ;
  indicateur de 5 tirets cliquables en bas d'écran.
- **Scroll libre** uniquement à l'intérieur d'un segment : la bande de photogrammes
  défile horizontalement ; une fois en butée, la molette passe à la section suivante.
- **Perforations statiques** : les rails (haut/bas en desktop, gauche/droite en mobile)
  sont fixes et continus sur toute la pellicule — ils ne s'animent jamais seuls, ils ne
  « défilent » que parce que le contenu défile.
- **Mobile (<768px)** : le snap bascule en vertical (une section par geste).
- **`prefers-reduced-motion`** respecté (le snap reste, mais en `auto` au lieu de
  `smooth`) ; un bouton « réduire les animations » (persistant en `localStorage`) est
  disponible en haut à droite.

## Déployer sur Vercel

1. Poussez le dépôt sur GitHub/GitLab/Bitbucket.
2. Sur [vercel.com](https://vercel.com) → **New Project** → importez le dépôt.
   Le framework Next.js est détecté automatiquement (aucune variable d'environnement
   requise).
3. **Deploy**. Les mises à jour suivantes se déploient à chaque `git push`.

Alternative en ligne de commande :

```bash
npm i -g vercel
vercel          # préversion
vercel --prod   # production
```

## Structure

```
src/
  app/            layout.tsx · page.tsx · globals.css (tokens @theme)
  data/           gallery.ts  ← tout le contenu
  components/     Amorce · Segment · Photogramme · PhotogrammeVideo · ModaleVideo ·
                  Contact · RailsPerforations · IndicateurSection · Grain
                  (+ Bande, TirerButton, ReduceMotionToggle, ScrollLockContext)
public/
  oeuvres/        images des œuvres
  videos/         fichiers vidéo
```
