import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Check, ChevronDown } from "lucide-react";
import { RenditeWert } from "@/components/Rendite";
import { aktienLogo, LOGO_DUNKEL } from "@/data/top100Aktien";
import type { AktienKurs } from "@/data/top100Kurse";
import { ereignis } from "@/lib/messung";

/**
 * Eine Zeile der 100 Halal-Aktien seit AF1 (12.11.2026): links das Logo aus dem Investment-OS, in der Mitte Name und
 * wofür man die Firma kennt, rechts die Kurslinie der letzten 7 Tage, der Kurs in Euro und die Veränderung
 * in 7 Tagen, gebaut wie die Zeile der Halal-Datenbank (`AnlageZeile.tsx`: Kurs oben, Veränderung mit Pfeil darunter).
 * Rot und Grün stehen für die Messung.
 *
 * Mit `pruefung` klappt die Zeile auf (Entwurf c3-aktienliste, von Elias am 31.12.2026 freigegeben; ersetzt für die
 * Aktienliste „nee, die können nicht draufklicken“ vom 12.11.): 16 bis 21 % der Sitzungen tippten auf eine Zeile, und nichts
 * geschah. Darunter stehen die Prüfung mit Stand und „Wo kaufen“, der Weg in denselben Selbsttest wie der große Kasten
 * (RN16-42: ein Ziel). Ohne `pruefung` bleibt die Zeile, wie sie war (Boykott-Liste).
 */
const euro = (n: number) =>
  `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;

/** Kleine Kurslinie, ohne Achsen. Der Punkt am Ende ist der letzte Schlusskurs. */
export const KursLinie = ({ werte, woche, breit = 52 }: { werte: number[]; woche: number; breit?: number }) => {
  const b = breit;
  const h = 26;
  const min = Math.min(...werte);
  const max = Math.max(...werte);
  const spanne = max - min || 1;
  const pkt = werte.map((v, i) => [(i / (werte.length - 1)) * (b - 4) + 2, h - 3 - ((v - min) / spanne) * (h - 6)]);
  const d = pkt.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [ex, ey] = pkt[pkt.length - 1];
  // Genau null ist keine Bewegung und bleibt grau, wie die Zahl daneben (`RenditeWert`).
  const farbe = woche === 0 ? "hsl(var(--muted-foreground))" : woche < 0 ? "hsl(var(--loss))" : "hsl(var(--gain))";
  return (
    <svg width={b} height={h} viewBox={`0 0 ${b} ${h}`} aria-hidden className="shrink-0">
      <path d={d} fill="none" stroke={farbe} strokeWidth={1.75} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={2.5} fill={farbe} />
    </svg>
  );
};

type Props = {
  name: string;
  ticker: string;
  bekanntFuer: string;
  kurs?: AktienKurs;
  /** Die Quelle hatte keinen neuen Kurs: Der letzte bleibt stehen, mit seinem Datum. */
  alt?: boolean;
  /** Wer die Aktie geprüft hat und wann. Damit wird die Zeile zum Knopf und klappt auf. */
  pruefung?: string;
};

/** „2026-12-30“ → „30.12.2026“ */
const datum = (iso: string) => iso.split("-").reverse().join(".");

const KursZeile = ({ name, ticker, bekanntFuer, kurs, alt, pruefung }: Props) => {
  const [ohneLogo, setOhneLogo] = useState(false);
  const [offen, setOffen] = useState(false);
  const feldId = useId();
  const inhalt = (
    <>
      <span
        className={`flex h-9 w-9 shrink-0 items-center md:h-10 md:w-10 justify-center overflow-hidden rounded-full border border-border ${
          LOGO_DUNKEL.has(ticker) ? "bg-[#111827]" : "bg-white"
        }`}
      >
        {ohneLogo ? (
          <span className="text-[12px] font-bold text-foreground">{ticker.replace(/[^A-Z0-9]/g, "").slice(0, 4)}</span>
        ) : (
          <img
            src={aktienLogo(ticker)}
            alt=""
            width={40}
            height={40}
            loading="lazy"
            onError={() => setOhneLogo(true)}
            // BK7: Die Zeile bringt ihr Plättchen selbst mit (weiß oder dunkel). Ohne das Merkmal legt index.css im Dunkelmodus
            // Weiß hinter jedes Logo, die weißen Logos aus LOGO_DUNKEL (Roblox, Vertex, Williams-Sonoma, Alcon) verschwanden.
            data-ohne-platte=""
            className="h-full w-full object-contain p-1.5"
          />
        )}
      </span>
      <span className="min-w-0 flex-1">
        {/* Lange Namen brechen um statt abgeschnitten zu werden (390 px: „Marvell Technology“). */}
        <span className="block text-[15px] font-bold leading-tight text-foreground">
          {name}
          <BadgeCheck className="ml-1 inline h-4 w-4 align-[-3px] text-gain" aria-label="halal" />
        </span>
        <span className="mt-0.5 block truncate text-[13px] text-muted-foreground">{bekanntFuer}</span>
      </span>
      {kurs && (
        <>
          <span className="hidden min-[340px]:block">
            {/* Kurs der letzten 7 Tage (Elias, AF1-04: „mach mal kurs 7 tage“). */}
            <KursLinie werte={kurs.wocheLinie} woche={kurs.woche} />
          </span>
          <span className={`flex shrink-0 flex-col items-end md:w-[84px] ${pruefung ? "w-[70px]" : "w-[74px]"}`}>
            <span className="whitespace-nowrap text-[14px] font-semibold text-foreground">{euro(kurs.kurs)}</span>
            <RenditeWert wert={kurs.woche} mittel />
            {alt && <span className="whitespace-nowrap text-[12px] text-muted-foreground">{datum(kurs.bis)}</span>}
          </span>
        </>
      )}
    </>
  );
  if (!pruefung)
    return (
      <div className="flex items-center gap-2 border-b border-border px-2.5 py-2.5 last:border-b-0 md:gap-3 md:px-4" data-aktie={ticker}>
        {inhalt}
      </div>
    );
  return (
    <div className={`border-b border-border last:border-b-0 ${offen ? "bg-accent" : ""}`} data-aktie={ticker}>
      <button
        type="button"
        aria-expanded={offen}
        aria-controls={offen ? feldId : undefined}
        onClick={() => setOffen((o) => !o)}
        data-attr="aktie-zeile"
        // Der Ring liegt innen, weil der Rahmen der Liste alles abschneidet, was übersteht.
        className="flex w-full cursor-pointer items-center gap-1.5 py-2.5 pl-2.5 pr-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary md:gap-3 md:px-4 [@media(hover:hover)]:hover:bg-accent"
      >
        {inhalt}
        <ChevronDown
          className={`aktie-pfeil h-3.5 w-3.5 shrink-0 transition-transform motion-reduce:transition-none ${offen ? "rotate-180 text-primary" : "text-muted-foreground"}`}
          strokeWidth={2.6}
          aria-hidden
        />
      </button>
      {offen && (
        <div id={feldId} className="px-3 pb-3.5 pt-1">
          <p className="flex items-start gap-2.5 text-[14px] leading-snug text-foreground">
            <Check className="mt-px h-5 w-5 shrink-0 text-gain" strokeWidth={2.4} aria-hidden />
            <span>
              <b className="block">Halal geprüft</b>
              {pruefung}
            </span>
          </p>
          <Link
            to="/check?quelle=aktienliste"
            onClick={() =>
              ereignis("freebie_check_klick", { check: true, quelle: "aktienliste", art: "depot", im: "freebie", stelle: "zeile", aktie: ticker })
            }
            className="mt-3 flex min-h-[44px] items-center justify-center rounded-full bg-primary px-6 text-[16px] font-bold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Wo kaufen
            <span className="sr-only">: {name}</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default KursZeile;
