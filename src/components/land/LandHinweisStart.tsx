import { Link } from "react-router-dom";
import { Flagge } from "@/components/land/Flagge";
import type { Land } from "@/lib/land";
import { landZiel } from "@/lib/landWeiche";
import { ereignis } from "@/lib/messung";
import { useBesucherLand } from "@/lib/useLand";

const ORT: Record<Exclude<Land, "de">, string> = { at: "in Österreich", ch: "in der Schweiz" };

/**
 * Schmale Zeile auf der Startseite für Besucher aus Österreich und der Schweiz (Website-Plan c5-land, Elias 31.12.2026: „Alle 17 Entwürfe
 * bauen“): Flagge und ein Link zu den Vergleichen des Landes. Kein Sprung, keine Frage. Das Land kommt aus derselben stillen Erkennung
 * wie Kopf und Vergleiche (`useBesucherLand`). Deutsche, Roboter und das Prerendering sehen nichts, auch keinen leeren Platz.
 *
 * Wo die Zeile steht, sagt `className`. Auf der Startseite liegt sie `absolute` über dem Titel, damit beim Laden nichts rutscht.
 * `aufBlau` ist die Fassung für einen blauen ersten Schirm.
 */
export const LandHinweisStart = ({ className = "", aufBlau = false }: { className?: string; aufBlau?: boolean }) => {
  const land = useBesucherLand();
  const ziel = landZiel("/vergleiche", land);
  if (land === "de" || !ziel) return null;
  return (
    <p
      data-land-hinweis={land}
      className={`flex items-center gap-2 whitespace-nowrap text-[14px] ${aufBlau ? "text-white" : "text-foreground"} ${className}`}
    >
      <Flagge land={land} />
      <span>Du bist {ORT[land]}</span>{" "}
      <span aria-hidden="true" className="opacity-60">
        ·
      </span>{" "}
      <Link
        to={ziel}
        onClick={() => ereignis("land_wechsel", { von: "de", nach: land, stelle: "startseite" })}
        className={`inline-flex min-h-[44px] items-center font-semibold underline-offset-2 hover:underline ${aufBlau ? "text-white" : "text-primary"}`}
      >
        Vergleiche ansehen
      </Link>
    </p>
  );
};

export default LandHinweisStart;
