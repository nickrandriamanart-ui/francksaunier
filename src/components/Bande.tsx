"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollLockContext } from "./ScrollLockContext";
import IndicateurSection from "./IndicateurSection";
import ReduceMotionToggle from "./ReduceMotionToggle";

/**
 * Conteneur de défilement par ancres.
 *
 * Le site avance section entière par section entière (5 sections de 100vw).
 * - Molette : un événement = un seul saut, verrouillé pendant la transition,
 *   pour qu'un deltaY continu de trackpad ne provoque pas 5 sauts.
 * - Au-dessus d'une bande de photogrammes non arrivée en butée, la molette
 *   scrolle les œuvres ; une fois en butée, elle passe à la section suivante.
 * - Clavier : flèches, PageUp/Down, Home/End.
 * - Tactile : le scroll-snap CSS natif gère le swipe (un cran par geste).
 * - Mobile : bascule en snap vertical.
 */
export default function Bande({
  children,
  labels,
}: {
  children: React.ReactNode;
  labels: string[];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const lockedRef = useRef(false); // modale vidéo ouverte
  const verticalRef = useRef(false); // mode mobile
  const jumpingRef = useRef(false); // transition de saut en cours
  const jumpTimer = useRef<number | null>(null);
  const bandLockedRef = useRef(false); // pas de carrousel en cours
  const bandTimer = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const [vertical, setVertical] = useState(false);
  const [active, setActive] = useState(0);

  const count = labels.length;

  const setLocked = useCallback((locked: boolean) => {
    lockedRef.current = locked;
  }, []);

  const smooth = (): ScrollBehavior => {
    const reduce =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.reduce === "true";
    return reduce ? "auto" : "smooth";
  };

  // Détection du mode vertical (mobile)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => {
      verticalRef.current = mq.matches;
      setVertical(mq.matches);
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const sectionSize = useCallback(() => {
    const el = ref.current;
    if (!el) return 1;
    return verticalRef.current ? el.clientHeight : el.clientWidth;
  }, []);

  const currentIndex = useCallback(() => {
    const el = ref.current;
    if (!el) return 0;
    const pos = verticalRef.current ? el.scrollTop : el.scrollLeft;
    return Math.round(pos / sectionSize());
  }, [sectionSize]);

  const goto = useCallback(
    (index: number) => {
      const el = ref.current;
      if (!el) return;
      const idx = Math.max(0, Math.min(count - 1, index));
      // Remet le carrousel de la section de destination sur sa 1re image AVANT
      // qu'elle n'entre en vue : on arrive toujours sur l'image entière.
      const sections = el.querySelectorAll<HTMLElement>("[data-section]");
      sections[idx]
        ?.querySelectorAll<HTMLElement>("[data-oeuvres]")
        .forEach((band) => {
          band.scrollLeft = 0;
        });
      const offset = idx * sectionSize();
      el.scrollTo(
        verticalRef.current
          ? { top: offset, behavior: smooth() }
          : { left: offset, behavior: smooth() }
      );
      // verrouille le temps de la transition
      jumpingRef.current = true;
      if (jumpTimer.current != null) clearTimeout(jumpTimer.current);
      jumpTimer.current = window.setTimeout(() => {
        jumpingRef.current = false;
      }, 750);
    },
    [count, sectionSize]
  );

  // Au montage : on neutralise la restauration de scroll du navigateur (au
  // rechargement, il replace sinon les bandes là où elles étaient → 1re image
  // coupée) et on remet TOUTES les bandes ainsi que le conteneur sur leur début.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const reset = () => {
      el.scrollTo({ left: 0, top: 0 });
      el.querySelectorAll<HTMLElement>("[data-oeuvres]").forEach((band) => {
        band.scrollLeft = 0;
      });
    };
    reset();
    // le navigateur peut restaurer le scroll juste après la peinture : on repasse
    const raf = requestAnimationFrame(reset);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Synchronise l'indicateur avec la position réelle (throttle rAF)
  const onScroll = useCallback(() => {
    if (rafRef.current != null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      setActive((prev) => {
        const next = currentIndex();
        return next === prev ? prev : next;
      });
    });
  }, [currentIndex]);

  // Molette : défilement FLUIDE dans la bande de photogrammes. Ce n'est qu'en
  // butée (bord gauche ou droit de la bande) que la molette passe à la section
  // — et jamais dans le même geste que le défilement, sinon un burst de trackpad
  // traverse la bande puis saute de section d'un coup.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    function onWheel(e: WheelEvent) {
      if (lockedRef.current) return; // modale : scroll natif

      const v = verticalRef.current;

      // Mode mobile : un geste horizontal scrolle la bande d'œuvres (natif)
      if (v && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      e.preventDefault();

      const primary = v
        ? e.deltaY
        : Math.abs(e.deltaY) >= Math.abs(e.deltaX)
          ? e.deltaY
          : e.deltaX;

      // Tant qu'une transition de section est en cours (jumpingRef), on NE
      // défile PAS la bande : sinon l'inertie du même geste re-scrolle la bande
      // entrante avant l'atterrissage → 1re image poussée hors-champ. On laisse
      // ces événements se faire absorber par le verrou de saut, plus bas.
      if (!v && !jumpingRef.current) {
        const band = (e.target as HTMLElement | null)?.closest?.(
          "[data-oeuvres]"
        ) as HTMLElement | null;
        if (band) {
          const max = band.scrollWidth - band.clientWidth;
          const canScroll =
            (primary > 0 && band.scrollLeft < max - 1) ||
            (primary < 0 && band.scrollLeft > 1);
          const relock = () => {
            if (bandTimer.current != null) clearTimeout(bandTimer.current);
            bandTimer.current = window.setTimeout(() => {
              bandLockedRef.current = false;
            }, 180);
          };
          if (canScroll) {
            band.scrollLeft += primary; // 1:1 → fluide au trackpad
            bandLockedRef.current = true;
            relock();
            return;
          }
          // Butée : tant que ce geste a fait défiler la bande, on absorbe.
          // Le saut de section n'aura lieu qu'au geste SUIVANT.
          if (bandLockedRef.current) {
            relock();
            return;
          }
          // Nouveau geste, bande déjà en bout → on laisse passer au saut.
        }
      }

      // Saut de section — absorbe l'inertie du trackpad
      if (jumpingRef.current) {
        if (jumpTimer.current != null) clearTimeout(jumpTimer.current);
        jumpTimer.current = window.setTimeout(() => {
          jumpingRef.current = false;
        }, 300);
        return;
      }
      if (Math.abs(primary) < 6) return;
      goto(currentIndex() + (primary > 0 ? 1 : -1));
    }

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goto, currentIndex]);

  // Clavier
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (lockedRef.current) return; // la modale gère son clavier
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
          goto(currentIndex() + 1);
          e.preventDefault();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          goto(currentIndex() - 1);
          e.preventDefault();
          break;
        case "Home":
          goto(0);
          e.preventDefault();
          break;
        case "End":
          goto(count - 1);
          e.preventDefault();
          break;
        default:
          break;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goto, currentIndex, count]);

  // Tactile : un swipe = un saut (le scroll-snap natif fait le reste,
  // mais on force un cran net pour éviter les positions intermédiaires)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let sx = 0;
    let sy = 0;
    let tracking = false;

    function start(e: TouchEvent) {
      if (lockedRef.current || e.touches.length !== 1) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      tracking = true;
    }
    function end(e: TouchEvent) {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      const v = verticalRef.current;
      const primary = v ? dy : dx;
      const cross = v ? dx : dy;
      if (Math.abs(primary) < 45 || Math.abs(primary) < Math.abs(cross))
        return; // micro-mouvement ou geste transversal (bande d'œuvres)
      goto(currentIndex() + (primary < 0 ? 1 : -1));
    }

    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("touchend", end, { passive: true });
    return () => {
      el.removeEventListener("touchstart", start);
      el.removeEventListener("touchend", end);
    };
  }, [goto, currentIndex]);

  return (
    <ScrollLockContext.Provider value={setLocked}>
      <div
        ref={ref}
        data-bande
        data-active={active}
        onScroll={onScroll}
        className={`bande h-[100dvh] w-screen ${
          vertical
            ? "is-vertical flex flex-col overflow-y-auto overflow-x-hidden"
            : "flex flex-row overflow-x-auto overflow-y-hidden"
        }`}
      >
        {children}
      </div>

      <IndicateurSection
        count={count}
        active={active}
        onGoto={goto}
        labels={labels}
      />
      <ReduceMotionToggle />
    </ScrollLockContext.Provider>
  );
}
