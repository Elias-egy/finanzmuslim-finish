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

/** Operatorzeichen zwischen den Kacheln: am Handy zwischen den gestapelten Kacheln, am Laptop zwischen den Spalten. */
const Zeichen = ({ z }: { z: "+" | "=" }) => (
  <span className="flex items-center justify-center py-0.5 text-[30px] font-bold leading-none text-muted-foreground/70 lg:px-1 lg:py-0" aria-hidden>
    {z}
  </span>
);

const Kachel = ({
  titel,
  gewicht,
  sterneWert,
  anzahl,
  gross,
  haupt,
  text,
  hervor,
  daten,
}: {
  titel: string;
  gewicht?: string;
  sterneWert: number;
  anzahl?: number;
  gross: ReactNode;
  haupt?: boolean;
  text: ReactNode;
  hervor?: boolean;
  daten: string;
}) => (
  <div
    className={`flex flex-col items-center rounded-xl border px-5 py-6 text-center lg:min-w-0 lg:flex-1 lg:py-5 ${hervor ? "border-primary/40 bg-accent/60" : "border-border bg-card"}`}
    data-note-kachel={daten}
  >
    <p className="flex items-center gap-2 text-[19px] font-bold leading-snug text-foreground">
      {titel}
      {gewicht && <span className="rounded-full bg-muted px-2.5 py-0.5 text-[13px] font-semibold text-foreground/70">{gewicht}</span>}
    </p>
    <div className="mt-3">
      <GrossSterne wert={sterneWert} anzahl={anzahl} groesse={haupt ? 34 : 32} />
    </div>
    <p className="mt-3 text-[22px] font-extrabold leading-tight text-foreground">{gross}</p>
    <p className="mt-1.5 text-[15px] leading-snug text-foreground/75">{text}</p>
  </div>
);

const punkteText = (n: number) => `${String(n).replace(".", ",")} ${n === 1 ? "Punkt" : "Punkte"}`;

/** Der kurze Satz zu den Abzügen: je Posten die Punkte und der belegte Grund, höchstens drei, größte zuerst. */
const abzugSatz = (a: Daten): string | null => {
  if (a.verluste.length === 0) return null;
  const teile = a.verluste.slice(0, 3).map((v) => `${punkteText(Math.round((v.max - v.punkte) * 10) / 10)}, weil ${v.weil}`);
  const mehr = a.verluste.length > 3 ? ` Dazu kommen ${a.verluste.length - 3} kleinere Posten.` : "";
  return `${teile.join("; ")}.${mehr}`;
};

/** „Es fehlen 7 Punkte“ für die Kosten-Kachel. */
const fehlSatz = (a: Daten) => {
  const fehlt = Math.round(a.kostenMax - a.kostenPunkte);
  if (a.verluste.length === 0 || fehlt <= 0) return "Es fehlt kein Punkt.";
  return `Es ${fehlt === 1 ? "fehlt 1 Punkt" : `fehlen ${fehlt} Punkte`}.`;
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
  const abzug = abzugSatz(a);
  return (
    <section className="border-t border-border bg-background py-14 md:py-20 lg:py-12" data-konto-sterne>
      <div className="container max-w-[1040px]">
        <div className="text-center">
          <h2 className="headline text-3xl md:text-4xl lg:text-[34px]">So entsteht die Note</h2>
          <p className="mx-auto mt-3 max-w-xl text-[17px] text-foreground lg:text-[16px]">Halal und Kosten zählen je zur Hälfte.</p>
        </div>
        <div className="mt-9 flex flex-col gap-3 lg:mt-7 lg:flex-row lg:items-stretch lg:gap-2" data-note-reihe>
          <Kachel
            daten="halal"
            titel="Halal"
            gewicht="50 %"
            sterneWert={sterne(a.halalNote)}
            gross={`${zahl(a.halalNote)} von 5`}
            text={volleHalal ? "Zinsen, Dispo und Karte: alle drei Fragen mit Ja." : "Zinsen, Dispo und Karte."}
          />
          <Zeichen z="+" />
          <Kachel
            daten="kosten"
            titel="Kosten"
            gewicht="50 %"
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
            <>
              <Zeichen z="+" />
              <Kachel daten="extra" titel="Halal-Extra" sterneWert={0.5} anzahl={1} gross="+ halber Stern" text={extra.angebot} />
            </>
          )}
          <Zeichen z="=" />
          <Kachel daten="ergebnis" titel="Ergebnis" sterneWert={sterne(a.noteWert)} haupt hervor gross={a.note} text={`Platz ${a.platz} von ${a.von}`} />
        </div>
        {abzug && (
          <p className="mx-auto mt-8 max-w-[640px] text-[17px] leading-relaxed text-foreground lg:mx-0 lg:mt-6 lg:max-w-[600px] lg:text-[16px]" data-note-abzuege>
            <b>Abzüge bei den Kosten:</b> {abzug}
          </p>
        )}
        {/* Consorsbank und BBBank (Elias YT13-07 und YT13-09, 07.12.2026): Die 4,7 kommen über die Kostenpunkte, darum steht dort kein Satz zur festgelegten Note.
            Wo kein Abzug die Note erklärt (Norisbank: 88 von 88 Punkten, festgelegt 4,8), bleibt der ehrliche Satz stehen. */}
        {a.gerechnet && !abzug && (
          <p className="mx-auto mt-8 max-w-2xl text-center text-[16px] leading-snug text-foreground/85 lg:mt-6" data-note-festgelegt>
            Rechnerisch käme {name} auf {a.gerechnet}. Die ersten drei Plätze und ihre Noten lege ich selbst fest.
          </p>
        )}
      </div>
    </section>
  );
};

export default NoteAufbau;
