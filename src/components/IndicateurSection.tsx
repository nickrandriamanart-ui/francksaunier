"use client";

type Props = {
  count: number;
  active: number;
  onGoto: (index: number) => void;
  labels?: string[];
};

/**
 * Indicateur de position : un tiret par section, celui de la section active
 * en crayon rouge. Cliquables. Fixe en bas d'écran.
 */
export default function IndicateurSection({
  count,
  active,
  onGoto,
  labels = [],
}: Props) {
  return (
    <nav
      aria-label="Navigation entre les sections"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2"
    >
      {Array.from({ length: count }).map((_, i) => {
        const isActive = i === active;
        return (
          <button
            key={i}
            onClick={() => onGoto(i)}
            aria-label={labels[i] ?? `Section ${i + 1}`}
            aria-current={isActive ? "true" : undefined}
            className="group flex h-6 items-center px-0.5"
          >
            <span
              className="block h-[3px] transition-all duration-300"
              style={{
                width: isActive ? 30 : 16,
                background: isActive
                  ? "var(--color-crayon)"
                  : "var(--color-gris-3)",
              }}
            />
          </button>
        );
      })}
    </nav>
  );
}
