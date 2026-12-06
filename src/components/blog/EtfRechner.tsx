import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Etikett } from "@/components/blog/bausteine";
import { Fliesstext } from "@/components/blog/bausteine2";
import { kursFuerIsin, kursStand } from "@/lib/kurse";
import { RENDITE_STAND, type EtfEintrag } from "@/data/halalEtfListe";

/**
 * Rechner „Was aus deinem Geld geworden wäre“ im Halal ETF Beitrag (Elias SEO31, Kurve SEO32-01; wieder eingebaut SEO112 nach Prüfer A, Fund M2: Leser-Regel 6,
 * „Rendite letzte fünf Jahre, drei Jahre, ein Jahr“). Code aus dem Stand vor dem Umbau (origin/main HalalEtf.tsx), Rechnung unverändert.
 * Die Rendite entscheidet nicht über den Platz in der Liste (R1.33); der Rechner steht darum nach der Renditetabelle, nicht in der Kauf-Tabelle.
 */
const logoPfad = (datei: string) => `/bilder/blog/halal-etf/logos/${datei.includes(".") ? datei : `${datei}.webp`}`;

/** Stand der Kursreihe ist der Abruftag; fällt er aufs Wochenende, gilt der Freitag davor. */
function letzterHandelstag(stand: string): string {
  const [t, m, j] = stand.split(".").map(Number);
  const d = new Date(Date.UTC(j, m - 1, t));
  while (d.getUTCDay() === 0 || d.getUTCDay() === 6) d.setUTCDate(d.getUTCDate() - 1);
  return `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
}

const euro = (n: number) => `${Math.round(n).toLocaleString("de-DE")}\u00a0€`;
const prozent = (r: string) => Number(r.replace(/[^\d,-]/g, "").replace(",", ".")) / 100;

const ZEITRAEUME = [
  { jahre: 1, feld: "rendite1J" },
  { jahre: 3, feld: "rendite3J" },
  { jahre: 5, feld: "rendite5J" },
] as const;

type Punkt = { x: string; t: number; eingezahlt: number; wert: number };
type Ergebnis = { eingezahlt: number; wert: number; kurve: Punkt[] } | null;
type Feld = (typeof ZEITRAEUME)[number]["feld"];

const MONATE = ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"];
const monatKurz = (ym: string) => {
  const [j, m] = ym.split("-").map(Number);
  return `${MONATE[m - 1]} ${String(j).slice(2)}`;
};
const vorJahren = (j: number) => (j === 0 ? "heute" : `vor ${j} J.`);

/**
 * Rechner (Elias SEO31, Kurve zurück SEO32-01): Betrag monatlich oder einmalig, Ergebnis nach 1, 3 und 5 Jahren,
 * ETF über Logos. Eingezahlt ist je Zeitraum bei allen ETFs gleich. Die Kachel wählt den Zeitraum der Kurve,
 * der letzte Punkt der Kurve ist immer die Zahl der Kachel.
 * Einmalig: Rendite von justETF mit Ausschüttungen (dieselben Werte wie in den Karten und der Tabelle). Die Kurve
 * nimmt nur diese Werte: Wert vor k Jahren = Endwert geteilt durch das Wachstum der letzten k Jahre. Die Kursreihe
 * weicht von justETF ab (Börsenplatz, Ausschüttungen), darum nicht für Einmalig.
 * Monatlich: je Monatskurs eine Rate, die letzten 12, 36 oder 60 Einträge der Reihe; der letzte Eintrag ist der Kurs
 * vom Stand der Kursdatei. Ist die Reihe kürzer, gibt es den ETF noch nicht so lange: Strich.
 */
const rechnen = (e: EtfEintrag, betrag: number, art: "monat" | "einmal", jahre: number, feld: Feld): Ergebnis => {
  if (art === "einmal") {
    const r = e[feld];
    if (!r) return null;
    const ende = betrag * (1 + prozent(r));
    const stuetzen = ZEITRAEUME.filter((z) => z.jahre < jahre && e[z.feld]).map((z) => ({
      jahre: z.jahre,
      wert: ende / (1 + prozent(e[z.feld]!)),
    }));
    const kurve: Punkt[] = [
      { x: vorJahren(jahre), t: -jahre, eingezahlt: betrag, wert: betrag },
      ...stuetzen.sort((a, b) => b.jahre - a.jahre).map((p) => ({ x: vorJahren(p.jahre), t: -p.jahre, eingezahlt: betrag, wert: p.wert })),
      { x: vorJahren(0), t: 0, eingezahlt: betrag, wert: ende },
    ];
    return { eingezahlt: betrag, wert: ende, kurve };
  }
  const reihe = kursFuerIsin(e.isin)?.reihe ?? [];
  const n = jahre * 12;
  if (reihe.length < n) return null;
  let anteile = 0;
  const kurve = reihe.slice(-n).map(([monat, kurs], i) => {
    anteile += betrag / kurs;
    return { x: monat, t: i, eingezahlt: (i + 1) * betrag, wert: anteile * kurs };
  });
  const letzter = reihe[reihe.length - 1][1];
  return { eingezahlt: n * betrag, wert: anteile * letzter, kurve };
};

const achseEuro = (v: number) =>
  v >= 10_000 ? `${(v / 1000).toLocaleString("de-DE", { maximumFractionDigits: 0 })} Tsd.` : Math.round(v).toLocaleString("de-DE");

const Kurve = ({ erg, art }: { erg: NonNullable<Ergebnis>; art: "monat" | "einmal" }) => {
  const daten = erg.kurve.map((p) => ({ ...p, wert: Math.round(p.wert) }));
  const monatlich = art === "monat";
  // Monatlich: eine Kategorie je Monat. Einmalig: Zeitachse in Jahren, damit „vor 1 J.“ bis „heute“ halb so breit ist wie „vor 3 J.“ bis „vor 1 J.“.
  const ticks = monatlich
    ? daten.filter((d, i) => (daten.length <= 12 ? i % 3 === 0 : d.x.endsWith("-01"))).map((d) => d.x)
    : daten.map((d) => d.t);
  const farbe = erg.wert >= erg.eingezahlt ? "gain" : "loss";
  return (
    <div className="mt-5 border border-border bg-background px-2 pb-2 pt-3 sm:px-3">
      <div className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] text-muted-foreground" aria-hidden>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/70" /> Eingezahlt
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className={`h-2.5 w-2.5 rounded-full ${farbe === "gain" ? "bg-gain" : "bg-loss"}`} /> Wert
        </span>
      </div>
      <div
        className="mt-2 h-[180px] sm:h-[220px]"
        role="img"
        aria-label={`Verlauf über ${daten.length > 1 ? "den gewählten Zeitraum" : "den Zeitraum"}: eingezahlt ${euro(erg.eingezahlt)}, heute wert ${euro(erg.wert)}`}
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={daten} margin={{ top: 6, right: monatlich ? 8 : 22, bottom: 0, left: 0 }}>
            <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
            <XAxis
              dataKey={monatlich ? "x" : "t"}
              type={monatlich ? "category" : "number"}
              domain={monatlich ? undefined : ["dataMin", "dataMax"]}
              ticks={ticks}
              interval={0}
              tickFormatter={(x: string | number) =>
                monatlich ? (daten.length <= 12 ? monatKurz(String(x)) : String(x).slice(0, 4)) : vorJahren(-Number(x))
              }
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              width={50}
              tickFormatter={achseEuro}
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              axisLine={false}
              tickLine={false}
              domain={[0, "auto"]}
            />
            <Tooltip
              formatter={(v: number, n: string) => [euro(v), n === "wert" ? "Wert" : "Eingezahlt"]}
              labelFormatter={(x: string | number) => (monatlich ? monatKurz(String(x)) : vorJahren(-Number(x)))}
              contentStyle={{ fontSize: 13, borderRadius: 4 }}
            />
            <Area
              type={monatlich ? "monotone" : "linear"}
              dataKey="eingezahlt"
              stroke="hsl(var(--muted-foreground))"
              fill="hsl(var(--muted))"
              strokeWidth={1.5}
              isAnimationActive={false}
            />
            <Area
              type={monatlich ? "monotone" : "linear"}
              dataKey="wert"
              stroke={`hsl(var(--${farbe}))`}
              fill={`hsl(var(--${farbe}-soft))`}
              fillOpacity={0.7}
              strokeWidth={2}
              dot={monatlich ? false : { r: 3, fill: `hsl(var(--${farbe}))`, strokeWidth: 0 }}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const EtfRechner = ({ etfListe }: { etfListe: EtfEintrag[] }) => {
  const [isin, setIsin] = useState(etfListe[0].isin);
  const [eingabe, setEingabe] = useState("100");
  const [art, setArt] = useState<"monat" | "einmal">("monat");
  const [gewaehlt, setGewaehlt] = useState(5);
  const e = etfListe.find((x) => x.isin === isin)!;
  const betrag = Math.min(Math.max(Number(eingabe.replace(/\D/g, "")) || 0, 0), 1_000_000);
  const ergebnisse = ZEITRAEUME.map(({ jahre, feld }) => ({ jahre, erg: rechnen(e, betrag, art, jahre, feld) }));
  // Gibt es den gewählten Zeitraum für diesen ETF nicht, zeigt die Kurve den längsten, den es gibt.
  const aktiv =
    ergebnisse.find((x) => x.jahre === gewaehlt && x.erg) ?? [...ergebnisse].reverse().find((x) => x.erg) ?? null;
  const schalter = (an: boolean) =>
    `flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  return (
    <div id="rechner" data-vorlage="etf-rechner" className="mt-8 scroll-mt-24">
      <Fliesstext>
        <p>
          <strong>Was aus deinem Geld geworden wäre:</strong> Gib einen Betrag ein und wähl einen ETF. Du siehst, was daraus geworden wäre, wenn du vor 1, 3 oder 5 Jahren
          angefangen hättest.
        </p>
      </Fliesstext>
      <div className="mt-5 border border-border bg-card p-4 md:p-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="rechner-betrag" className="block">
              <Etikett>Betrag</Etikett>
            </label>
            <div className="mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground">
              <input
                id="rechner-betrag"
                inputMode="numeric"
                value={eingabe}
                onChange={(x) => setEingabe(x.target.value.replace(/[^\d.]/g, ""))}
                className="w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none"
              />
              <span className="pr-3 text-[16px] text-muted-foreground">€</span>
            </div>
          </div>
          <div>
            <Etikett>Wie oft</Etikett>
            <div className="mt-1.5 flex border border-border" role="group" aria-label="Wie oft du einzahlst">
              <button type="button" aria-pressed={art === "monat"} onClick={() => setArt("monat")} className={schalter(art === "monat")}>
                Jeden Monat
              </button>
              <button type="button" aria-pressed={art === "einmal"} onClick={() => setArt("einmal")} className={`border-l border-border ${schalter(art === "einmal")}`}>
                Einmalig
              </button>
            </div>
          </div>
        </div>

        <Etikett className="mt-5">ETF</Etikett>
        {/* Am Handy eine Reihe zum Wischen statt vier Zeilen Kacheln, bündig mit Betrag und Ergebnis (Elias SEO35), ab sm das Raster */}
        <div
          className="mt-1.5 flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 md:grid-cols-4 [&::-webkit-scrollbar]:hidden"
          role="group"
          aria-label="ETF wählen"
        >
          {etfListe.map((x) => {
            const an = x.isin === isin;
            const voll = x.kurz ?? x.name;
            const kurz = voll.startsWith(`${x.anbieter} `) ? voll.slice(x.anbieter.length + 1) : voll;
            return (
              <button
                key={x.isin}
                type="button"
                aria-pressed={an}
                onClick={() => setIsin(x.isin)}
                className={`flex min-h-[52px] w-[140px] shrink-0 snap-start items-center gap-2 border px-2.5 py-2 text-left transition-colors sm:w-auto ${
                  an ? "border-foreground bg-background shadow-[inset_0_0_0_1px_hsl(var(--foreground))]" : "border-border bg-background hover:border-foreground/50"
                }`}
              >
                <img src={logoPfad(x.logo)} alt="" aria-hidden="true" width={24} height={24} className="h-6 w-6 shrink-0 object-contain" />
                <span className="min-w-0 text-[13px] leading-tight text-foreground">
                  <span className="font-mono text-[12px] text-muted-foreground">{String(x.platz).padStart(2, "0")}</span> {kurz}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5" aria-live="polite">
          {ergebnisse.map(({ jahre, erg }) => {
            const an = aktiv?.jahre === jahre;
            return (
              <button
                key={jahre}
                type="button"
                disabled={!erg}
                aria-pressed={an}
                onClick={() => setGewaehlt(jahre)}
                className={`flex min-w-0 flex-col justify-start border px-2.5 py-2.5 text-left transition-colors disabled:cursor-default sm:block sm:px-4 sm:py-3.5 ${
                  an ? "border-foreground bg-background shadow-[inset_0_0_0_1px_hsl(var(--foreground))]" : "border-border bg-background enabled:hover:border-foreground/50"
                }`}
              >
                {/* Am Handy drei Kacheln in einer Reihe (Elias SEO35): Zeitraum, Wert, eingezahlt untereinander über `order`;
                    ab sm wie bisher Zeitraum, Eingezahlt, Wert */}
                <span className="contents sm:block sm:min-w-0">
                  <span className="order-1 block font-mono text-[12px] uppercase tracking-[0.04em] text-muted-foreground sm:tracking-[0.14em]">
                    Vor {jahre === 1 ? "1 Jahr" : `${jahre} Jahren`}
                    <span className="hidden sm:inline"> angefangen</span>
                  </span>
                  <span className="order-3 mt-0.5 block text-[12px] leading-snug text-muted-foreground sm:mt-2 sm:text-[14px]">
                    {erg ? (
                      <>
                        <span className="sm:hidden">von </span>
                        <span className="hidden sm:inline">Eingezahlt </span>
                        <span className="tabular-nums text-foreground">{euro(erg.eingezahlt)}</span>
                      </>
                    ) : (
                      "Den ETF gibt es noch nicht so lange."
                    )}
                  </span>
                </span>
                {erg ? (
                  <span className="order-2 mt-1 block sm:mt-0">
                    <span className={`block text-[17px] font-semibold tabular-nums [overflow-wrap:anywhere] sm:mt-0.5 sm:text-[24px] ${erg.wert >= erg.eingezahlt ? "text-gain" : "text-loss"}`}>
                      {euro(erg.wert)}
                    </span>
                    <span className="hidden text-[13px] text-muted-foreground sm:block">heute wert</span>
                  </span>
                ) : (
                  <span className="order-2 mt-1 block text-[17px] font-semibold text-muted-foreground sm:mt-0.5 sm:text-[24px]">–</span>
                )}
              </button>
            );
          })}
        </div>

        {aktiv?.erg && <Kurve erg={aktiv.erg} art={art} />}

        <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">
          {art === "einmal"
            ? `Renditen von justETF bis ${RENDITE_STAND}, mit Ausschüttungen, ohne Depotkosten.`
            : `Monatskurse bis ${letzterHandelstag(kursStand)} (Yahoo Finance), ohne Ausschüttungen und Depotkosten.`}{" "}
          Vergangene Rendite ist kein Versprechen.
        </p>
      </div>
    </div>
  );
};
