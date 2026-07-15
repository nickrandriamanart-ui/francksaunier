import Bande from "@/components/Bande";
import Amorce from "@/components/Amorce";
import Segment from "@/components/Segment";
import Contact from "@/components/Contact";
import RailsPerforations from "@/components/RailsPerforations";
import Grain from "@/components/Grain";
import { artistes } from "@/data/gallery";

export default function Home() {
  // 5 sections : amorce · 3 segments · contact
  const labels = ["Amorce", ...artistes.map((a) => a.nom), "Contact"];
  const total = labels.length;

  return (
    <main>
      {/* Rails de perforations : fixes, continus, statiques — une seule pellicule */}
      <RailsPerforations />

      <Bande labels={labels}>
        <Amorce total={total} />
        {artistes.map((artiste, i) => (
          <Segment
            key={artiste.slug}
            artiste={artiste}
            // priorité LCP sur les premiers photogrammes visibles (segment 01)
            priorityCount={i === 0 ? 2 : 0}
          />
        ))}
        <Contact total={total} />
      </Bande>

      {/* Superpositions plein écran (grain + vignette), pointer-events: none */}
      <Grain />
    </main>
  );
}
