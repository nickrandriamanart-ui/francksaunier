/**
 * Superpositions plein écran : grain (feTurbulence, mix-blend overlay) et
 * vignette (inset box-shadow). Toujours pointer-events: none, z-index élevé.
 */
export default function Grain() {
  return (
    <>
      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
        style={{ boxShadow: "inset 0 0 220px 40px rgba(0,0,0,0.9)" }}
      />
      {/* Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[61]"
        style={{
          opacity: 0.11,
          mixBlendMode: "overlay",
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "160px 160px",
        }}
      />
    </>
  );
}
