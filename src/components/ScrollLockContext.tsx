"use client";

import { createContext, useContext } from "react";

/**
 * Permet à la modale vidéo de signaler au conteneur de défilement (Bande)
 * qu'il doit rendre la main au scroll natif tant qu'elle est ouverte.
 */
export const ScrollLockContext = createContext<(locked: boolean) => void>(
  () => {}
);

export function useScrollLock() {
  return useContext(ScrollLockContext);
}
