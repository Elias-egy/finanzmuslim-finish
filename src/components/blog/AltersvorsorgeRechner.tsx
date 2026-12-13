import { useMemo, useState } from "react";
import { Regler, Wahl, eur } from "@/components/rechner/Bausteine";
import { BERUFSEINSTEIGER_BONUS, kapital } from "@/data/altersvorsorgeZulage";

/**
 * Zulagen-Rechner für das Altersvorsorgedepot (GS1 Nr. 6, 13.12.2026). Die Zulage rechnet nach den Regeln des Bundesfinanzministeriums (src/data/altersvorsorgeZulage.ts),
 * das Kapital mit der Rendite im Jahr, die der Nutzer wählt. Die Rendite ist eine Annahme, keine Prognose; gerechnet ohne Kosten und ohne Steuer. Der Rechner hilft nur
 * bei einem Altersvorsorgedepot ohne Garantie und setzt keine Haram-Tätigkeit voraus (Elias SEO117-22).
 */
type Kinder = "0" | "1" | "2" | "3";
type Alter = "ja" | "nein";
type Rendite = "3" | "5" | "7";

export const AltersvorsorgeRechner = ({ vergleichSatz }: { vergleichSatz?: string }) => {
  const [monat, setMonat] = useState(50);
  const [kinder, setKinder] = useState<Kinder>("0");
  const [unter25, setUnter25] = useState<Alter>("nein");
  const [jahre, setJahre] = useState(30);
  const [rendite, setRendite] = useState<Rendite>("5");

  const k = useMemo(
    () => kapital({ monat, kinder: Number(kinder), unter25: unter25 === "ja", jahre, rendite: Number(rendite) }),
    [monat, kinder, unter25, jahre, rendite],
  );

  return (
    <div data-rechner="altersvorsorge-zulage" className="not-prose space-y-6 rounded-lg border border-border bg-card p-5 md:p-7">
      <div className="grid gap-6 md:grid-cols-2">
        <Regler id="av-monat" label="Dein Eigenbeitrag im Monat" wert={monat} min={10} max={200} schritt={5} einheit="€" setWert={setMonat} />
        <Regler id="av-jahre" label="Jahre bis zur Rente" wert={jahre} min={5} max={45} schritt={1} einheit="Jahre" setWert={setJahre} />
        <Wahl<Kinder>
          label="Kinder mit Kindergeld"
          wert={kinder}
          setWert={setKinder}
          optionen={[
            { wert: "0", titel: "Keins" },
            { wert: "1", titel: "1 Kind" },
            { wert: "2", titel: "2 Kinder" },
            { wert: "3", titel: "3 Kinder" },
          ]}
        />
        <Wahl<Alter>
          label="Unter 25 beim Abschluss"
          wert={unter25}
          setWert={setUnter25}
          optionen={[
            { wert: "nein", titel: "Nein" },
            { wert: "ja", titel: "Ja", unter: `einmal ${eur(BERUFSEINSTEIGER_BONUS)} extra` },
          ]}
        />
        <Wahl<Rendite>
          label="Angenommene Rendite im Jahr"
          wert={rendite}
          setWert={setRendite}
          optionen={[
            { wert: "3", titel: "3 % im Jahr" },
            { wert: "5", titel: "5 % im Jahr" },
            { wert: "7", titel: "7 % im Jahr" },
          ]}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2" data-rechner-ergebnis="">
        <div className="rounded-lg bg-accent p-4">
          <p className="text-[14px] font-semibold text-muted-foreground">Zulage vom Staat im Jahr</p>
          <p className="text-[28px] font-bold leading-tight text-foreground" data-zulage-jahr="">
            {eur(k.zulage.laufendJahr)}
          </p>
          <p className="text-[14px] text-muted-foreground" data-zulage-teile="">
            {k.zulage.erreicht
              ? `Grundzulage ${eur(k.zulage.grund)}${k.zulage.kind > 0 ? `, Kinderzulage ${eur(k.zulage.kind)}` : ""}`
              : "Ab 120 € im Jahr, also 10 € im Monat, gibt es Zulage."}
          </p>
        </div>
        <div className="rounded-lg bg-accent p-4">
          <p className="text-[14px] font-semibold text-muted-foreground">Kapital nach {jahre} Jahren</p>
          <p className="text-[28px] font-bold leading-tight text-foreground" data-kapital="">
            {eur(k.gesamt)}
          </p>
          <p className="text-[14px] text-muted-foreground" data-kapital-teile="">
            {`Eigene Einzahlung ${eur(k.eigen)}, Zulagen ${eur(k.zulagen)}, Ertrag ${eur(k.ertrag)}`}
          </p>
        </div>
      </div>
      <div className="space-y-2 text-[14px] leading-snug text-muted-foreground" data-rechner-hinweis="">
        <p>Die Rendite ist eine Annahme, keine Prognose. Gerechnet ohne Kosten und ohne Steuer, mit den Zulagen-Regeln des Bundesfinanzministeriums.</p>
        {vergleichSatz && <p>{vergleichSatz}</p>}
      </div>
    </div>
  );
};

export default AltersvorsorgeRechner;
