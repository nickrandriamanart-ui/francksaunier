/**
 * Rails de perforations — UNE seule pellicule.
 *
 * Fixes (position: fixed), continus d'un bord à l'autre du viewport, et
 * STATIQUES : aucune animation. Ils ne défilent que parce que le contenu
 * défile dessous. Rendus une seule fois pour toute la page (jamais par
 * section), pour que la trame ne se décale pas aux jointures.
 *
 * Desktop : rails en haut et en bas. Mobile (<768px) : rails à gauche et
 * à droite. La bascule est purement CSS (hidden / md:*).
 */
export default function RailsPerforations() {
  return (
    <div aria-hidden="true">
      {/* Desktop : haut / bas */}
      <div className="rail rail--top hidden md:block">
        <div className="rail__holes" />
      </div>
      <div className="rail rail--bottom hidden md:block">
        <div className="rail__holes" />
      </div>

      {/* Mobile : gauche / droite */}
      <div className="rail rail--left md:hidden">
        <div className="rail__holes" />
      </div>
      <div className="rail rail--right md:hidden">
        <div className="rail__holes" />
      </div>
    </div>
  );
}
