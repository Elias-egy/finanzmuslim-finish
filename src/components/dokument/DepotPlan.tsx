import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { anlagenMitLink } from "@/data/brokerStart";
import { anker, etfListe } from "@/data/halalEtfListe";
import { halalAnlagen } from "@/data/halalAnlagen";
import { kursFuerIsin, kursStand } from "@/lib/kurse";

/**
 * Nur im Depot-Dokument, eigene Datei wegen der Kursreihen (wird erst dort geladen): was aus der eigenen Rate in fünf Jahren geworden wäre und welche
 * Halal-ETFs es beim empfohlenen Depot gibt. Gleiche Rechnung wie der Rechner im Beitrag /blog/halal-etf: je Monat eine Rate zum Monatskurs.
 * Reihenfolge und Kosten kommen aus der Liste des Beitrags. Die Rendite entscheidet hier nichts.
 */
const euro = (n: number) => `${Math.round(n).toLocaleString("de-DE")}\u00a0€`;
const MONATE = 60;

export const verlauf = (reihe: [string, number][], rate: number): { ein: number; wert: number }[] => {
  let anteile = 0;
  return reihe.slice(-MONATE).map(([, kurs], i) => {
    anteile += rate / kurs;
    return { ein: (i + 1) * rate, wert: anteile * kurs };
  });
};

const B = 640;
const H = 220;
export const pfade = (punkte: { ein: number; wert: number }[]) => {
  const max = Math.max(...punkte.map((p) => Math.max(p.ein, p.wert))) * 1.04;
  const x = (i: number) => (i / (punkte.length - 1)) * B;
  const y = (v: number) => H - (v / max) * H;
  const linie = (k: "ein" | "wert") => punkte.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p[k]).toFixed(1)}`).join("");
  return { wert: linie("wert"), ein: linie("ein"), flaeche: `${linie("wert")}L${B} ${H}L0 ${H}Z` };
};

const DepotPlan = ({ depotId, depotName, start }: { depotId: string; depotName: string; start: number }) => {
  const [rate, setRate] = useState(start);
  const da = new Set(anlagenMitLink(depotId).map((a) => a.slug));
  const liste = etfListe.filter((e) => da.has(anker(e)));
  const beispiel = liste.find((e) => (kursFuerIsin(e.isin)?.reihe?.length ?? 0) >= MONATE);
  const punkte = beispiel ? verlauf(kursFuerIsin(beispiel.isin)!.reihe as [string, number][], rate) : [];
  const ende = punkte[punkte.length - 1];
  const p = punkte.length ? pfade(punkte) : null;
  return (
    <>
      {beispiel && p && ende && (
        <section className="vd-block vd-plan" aria-labelledby="vd-plan-h">
          <div>
            <h2 id="vd-plan-h" className="vd-h2">
              Was aus {euro(rate)} im Monat wurde
            </h2>
            <p className="vd-gross" aria-live="polite" data-plan-wert>
              {euro(ende.wert)}
            </p>
            <p className="vd-spar-fuenf">
              Eingezahlt hättest du in fünf Jahren <b data-plan-ein>{euro(ende.ein)}</b>.
            </p>
            <label className="vd-regler">
              <span>
                Deine Rate im Monat <b data-plan-rate>{euro(rate)}</b>
              </span>
              <input
                type="range"
                min={25}
                max={500}
                step={25}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                aria-valuetext={`${euro(rate)} im Monat`}
              />
            </label>
          </div>
          <figure className="vd-kurve">
            <svg
              viewBox={`0 0 ${B} ${H}`}
              role="img"
              aria-label={`Verlauf über fünf Jahre: eingezahlt ${euro(ende.ein)}, am Ende ${euro(ende.wert)}`}
              preserveAspectRatio="none"
            >
              <path className="vd-kurve-flaeche" d={p.flaeche} />
              <path className="vd-kurve-ein" d={p.ein} vectorEffect="non-scaling-stroke" />
              <path className="vd-kurve-wert" d={p.wert} vectorEffect="non-scaling-stroke" />
            </svg>
            <figcaption>
              <span data-farbe="wert">Wert</span>
              <span data-farbe="ein">Eingezahlt</span>
            </figcaption>
            <p>
              Am Beispiel {beispiel.name}, Kurse bis {kursStand}. Was war, sagt nichts über morgen.
            </p>
          </figure>
        </section>
      )}
      <section className="vd-teil" aria-labelledby="vd-etf-h">
        <h2 id="vd-etf-h" className="vd-h2">
          Diese <span className="vd-fest">Halal-ETFs</span> gibt es dort
        </h2>
        <ul className="vd-etfs">
          {liste.map((e) => (
            <li key={e.isin}>
              <Link to={`/halal-anlagen/${anker(e)}`}>
                <span>
                  <b>{e.kurz ?? e.name}</b>
                  <small>Für {e.amBestenFuer}</small>
                </span>
                <span className="vd-etf-kosten">
                  {halalAnlagen.find((a) => a.isin === e.isin)?.kostenLabel}
                  <small>im Jahr</small>
                </span>
                <ArrowRight aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <p className="vd-etf-mehr">
          Dazu kommen Fonds, Gold und Silber: zusammen {da.size} Halal-Anlagen bei {depotName.replace(" ", "\u00a0")}.
        </p>
      </section>
    </>
  );
};

export default DepotPlan;
