import { useState } from "react";
import { euro } from "@/data/girokontoBonus";

/**
 * Was das heutige Konto im Jahr kostet. Der Startwert ist der Preis aus dem Vergleich; wo es viele Häuser gibt (Sparkasse), steht das Beispiel dabei und
 * der Leser stellt seine eigene Gebühr ein. Die Eingabe bleibt auf der Seite.
 */
export const imJahr = (monat: number, jahre = 1) => Math.round(monat * 12 * jahre * 100) / 100;

const GebuehrRechner = ({ dativ, start, beispiel }: { dativ: string; start: number; beispiel?: string }) => {
  const [gebuehr, setGebuehr] = useState(start);
  return (
    <section className="vd-block vd-spar" aria-labelledby="vd-spar-h">
      <div>
        <h2 id="vd-spar-h" className="vd-h2">
          Das sparst du im Jahr
        </h2>
        <p className="vd-gross" aria-live="polite" data-spar-jahr>
          {euro(imJahr(gebuehr))}
        </p>
        <p className="vd-spar-fuenf">
          In fünf Jahren sind das <b data-spar-fuenf>{euro(imJahr(gebuehr, 5))}</b>.
        </p>
      </div>
      <div>
        <label className="vd-regler">
          <span>
            Was kostet dein Konto bei {dativ} im Monat? <b data-spar-monat>{euro(gebuehr)}</b>
          </span>
          <input
            type="range"
            min={0}
            max={20}
            step={0.05}
            value={gebuehr}
            onChange={(e) => setGebuehr(Number(e.target.value))}
            aria-valuetext={`${euro(gebuehr)} im Monat`}
          />
        </label>
        <p className="vd-spar-satz">{beispiel ? `Als Beispiel steht hier der ${beispiel}. ` : ""}Deine Gebühr steht in deinem Kontoauszug.</p>
      </div>
    </section>
  );
};

export default GebuehrRechner;
