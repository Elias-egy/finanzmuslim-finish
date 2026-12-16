import { Link } from "react-router-dom";
import { Flagge } from "@/components/land/Flagge";
import { sichtbareLaender } from "@/components/land/LandWahl";
import { LAENDER, istRobotImBrowser, landPfad, landWechselAbfrage, merkeLand, type Land } from "@/lib/land";
import { ereignis } from "@/lib/messung";
import { useLand } from "@/lib/useLand";

/**
 * Länderzeile im ersten Schirm der Startseite (VW6, 16.12.2026, Elias: „Auf finanzmuslim.com sieht man Deutschland, Österreich und
 * Schweiz sofort. Ich werde noch immer gefragt ‚gibt es Österreich?‘“). Drei kleine Links mit Flagge und Name, jeder auf die
 * Vergleichsübersicht des Landes (`/vergleiche`, `/at/vergleiche`, `/ch/vergleiche`; `/at` und `/ch` allein gibt es nicht). Der
 * Klick merkt das Land im Cookie `fm_land` und misst `land_wechsel` mit `stelle: "startseite"`.
 *
 * Aussehen wie die übrige Seite: weißer Grund, feine Kante, Blau nur beim Darüberfahren, kein eigener Knopf-Stil. So klein wie
 * möglich, damit im ersten Schirm keine weitere „Konkurrenzpriorität“ entsteht (Elias VS5-05).
 */
export const LandStartZeile = ({ className = "" }: { className?: string }) => {
  const aktuell = useLand();
  /* Roboter sehen die Adresse ohne `?land=de` (SEO106), Besucher mit (die stille Erkennung respektiert sie). */
  const roboter = istRobotImBrowser();

  return (
    <nav aria-label="Vergleiche nach Land" data-land-startzeile className={className}>
      <ul className="flex flex-wrap items-center gap-1.5">
        {sichtbareLaender().map((land: Land) => (
          <li key={land}>
            <Link
              to={`${landPfad("/vergleiche", land)}${landWechselAbfrage("", land, roboter)}`}
              onClick={() => {
                merkeLand(land);
                ereignis("land_wechsel", { von: aktuell, nach: land, stelle: "startseite" });
              }}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-border bg-card px-2.5 text-[13px] font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Flagge land={land} />
              {LAENDER[land].name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default LandStartZeile;
