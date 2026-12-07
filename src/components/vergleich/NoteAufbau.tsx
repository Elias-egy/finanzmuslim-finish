import type { ReactNode } from "react";
import { Star } from "lucide-react";
import { sterne } from "@/lib/anzeigeNote";
import type { HalalExtraEintrag } from "@/data/halalExtra";
import type { NoteAufbau as Daten } from "@/data/kontoDetail";

/**
 * „So entsteht die Note“ (YT13-02 und YT13-04, Elias 07.12.2026): Halal-Sterne, Kosten-Sterne, Halal-Extra und Ergebnis in einer Reihe, damit man
 * die Note im Video (Bildschirm 1.176 Pixel breit, nur die obere Hälfte ist frei von Elias' Kachel) in einem Bild versteht. Alle Zahlen kommen aus
 * dem Girokonto-Vergleich (`noteAufbau` in `src/data/kontoDetail.ts`). Sterne auf halbe Sterne wie im Vergleich (`sterne`, angezeigte Note).
 */

/** Große Sterne, gut lesbar im Video, in halben Schritten. */
export const GrossSterne = ({ wert, anzahl = 5, groesse = 30 }: { wert: number; anzahl?: number; groesse?: number }) => {
  const halb = Math.round(wert * 2) / 2;
  return (
    <span className="inline-flex items-center gap-1" aria-hidden data-gross-sterne={halb}>
      {Array.from({ length: anzahl }, (_, i) => {
        const anteil = Math.min(1, Math.max(0, halb - i));
        return (
          <span key={i} className="relative inline-block" style={{ width: groesse, height: groesse }}>
            <Star className="absolute inset-0 text-muted-foreground/30" style={{ width: groesse, height: groesse }} strokeWidth={1.6} />
            {anteil > 0 && (
              <span className="absolute inset-0 overflow-hidden" style={{ width: `${anteil * 100}%` }}>
                <Star className="fill-warning text-warning" style={{ width: groesse, height: groesse }} strokeWidth={1.6} />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );
};

const zahl = (x: number) => String(Math.round(x * 10) / 10).replace(".", ",");

const Kachel = ({ titel, sterneWert, anzahl, gross, haupt, text, hervor, daten }: { titel: string; sterneWert: number; anzahl?: number; gross: ReactNode; haupt?: boolean; text: ReactNode; hervor?: boolean; daten: string }) => (
  <div
    className={`flex flex-col items-center rounded-lg border px-4 py-4 text-center ${hervor ? "border-primary/40 bg-accent/60" : "border-border bg-card"}`}
    data-note-kachel={daten}
  >
    <p className="text-[18px] font-bold leading-snug text-foreground">{titel}</p>
    <div className="mt-2">
      <GrossSterne wert={sterneWert} anzahl={anzahl} groesse={haupt ? 34 : 32} />
    </div>
    <p className="mt-2 text-[22px] font-extrabold leading-tight text-foreground">{gross}</p>
    <p className="mt-1 text-[14px] leading-snug text-foreground/75">{text}</p>
  </div>
);

/** Nennt die größten fehlenden Posten, höchstens drei. */
const fehlSatz = (a: Daten) => {
  const fehlt = Math.round(a.kostenMax - a.kostenPunkte);
  if (a.verluste.length === 0 || fehlt <= 0) return "Es fehlt kein Punkt.";
  const namen = a.verluste.slice(0, 3).map((v) => v.titel);
  const mehr = a.verluste.length > 3 ? " und mehr" : "";
  return `Es ${fehlt === 1 ? "fehlt 1 Punkt" : `fehlen ${fehlt} Punkte`}: ${namen.join(", ")}${mehr}.`;
};

type Props = {
  aufbau: Daten;
  /** Name der Bank für den Satz zur festgelegten Note, etwa „Norisbank“. */
  name: string;
  extra?: HalalExtraEintrag;
  /** Ein Satz, der die Kosten-Sterne erklärt, wo der Vergleich dazu einen Beleg hat (zum Beispiel Norisbank seit 01.12.2026). */
  kostenGrund?: string;
};

const NoteAufbau = ({ aufbau, name, extra, kostenGrund }: Props) => {
  const a = aufbau;
  const volleHalal = a.halalNote >= 4.995;
  return (
    <section className="border-t border-border bg-background py-10 md:py-14 lg:py-7" data-konto-sterne>
      <div className="container max-w-[1040px]">
        <div className="text-center">
          <span className="eyebrow lg:hidden">Die Note</span>
          <h2 className="headline mt-3 text-3xl md:text-4xl lg:mt-0 lg:text-[32px]">So entsteht die Note</h2>
          <p className="mx-auto mt-2 max-w-xl text-[16px] text-foreground md:text-[17px] lg:text-[16px]">Halal und Kosten zählen je zur Hälfte.</p>
        </div>
        <div className={`mt-6 grid gap-3 lg:mt-4 ${extra ? "lg:grid-cols-4" : "lg:grid-cols-3"}`} data-note-reihe>
          <Kachel
            daten="halal"
            titel="Halal"
            sterneWert={sterne(a.halalNote)}
            gross={`${zahl(a.halalNote)} von 5`}
            text={volleHalal ? "Zinsen, Dispo und Karte: alle drei Fragen mit Ja." : "Zinsen, Dispo und Karte."}
          />
          <Kachel
            daten="kosten"
            titel="Kosten"
            sterneWert={sterne(a.kostenSterne)}
            gross={`${Math.round(a.kostenPunkte)} von ${a.kostenMax} Punkten`}
            text={
              <>
                {fehlSatz(a)}
                {kostenGrund ? ` ${kostenGrund}` : ""}
              </>
            }
          />
          {extra && (
            <Kachel
              daten="extra"
              titel="Halal-Extra"
              sterneWert={0.5}
              anzahl={1}
              gross="+ halber Stern"
              text={extra.angebot}
            />
          )}
          <Kachel
            daten="ergebnis"
            titel="Ergebnis"
            sterneWert={sterne(a.noteWert)}
            haupt
            hervor
            gross={a.note}
            text={`Platz ${a.platz} von ${a.von}`}
          />
        </div>
        {a.gerechnet && (
          <p className="mx-auto mt-4 max-w-2xl text-center text-[15px] leading-snug text-foreground/85" data-note-festgelegt>
            Rechnerisch käme {name} auf {a.gerechnet}. Die ersten drei Plätze und ihre Noten lege ich selbst fest.
          </p>
        )}
      </div>
    </section>
  );
};

export default NoteAufbau;
