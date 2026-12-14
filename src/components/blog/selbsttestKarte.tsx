import type { CSSProperties, ReactNode } from "react";
import { Search } from "lucide-react";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { CHECK_ICONS } from "@/components/CheckChat";
import { DEPOTS_GETESTET, FRAGEN, KONTEN_GETESTET, type FrageId } from "@/data/halalFinanzCheckKern";
import { cn } from "@/lib/utils";
import "@/styles/selbsttestKarte.css";

/**
 * Selbsttest-Karte für den Aufruf „match“ im Beitrag (Elias SEO103-03: „einen, der eher an den Test sieht … ein bisschen nahbarer“; SEO103-04/05: Fassung 1,
 * „Hast du schon ein Depot? Ja, nein?“; die Konto-Karte kleiner, ohne den Kopf mit Foto, „Bei welcher Bank bist du heute?“ in normaler Schrift, Suchzeile dünn,
 * vier Banken, zwei weitere abgehackt). Alles, was in der Karte als Test steht (Frage, Grund, Antworten, Symbole, Zahlen im Kopf), kommt aus
 * halalFinanzCheckKern.ts und CheckChat.tsx, nie von Hand: Die Karte zeigt nur eine Frage, die der echte Test auch stellt.
 *
 * Die Datei kennt den Link nicht: Der Knopf kommt als `knopf` von Base44Aufruf (bestenlisteBase44.tsx), damit die Klick-Messung dort bleibt.
 */

/** Wie weit die Frage im echten Depot-Test steht (Nummer, Gesamtzahl bei Fassung a), für die Striche oben rechts. */
const STAND: Partial<Record<FrageId, [number, number]>> = { hatDepot: [1, 3], anlage: [2, 3], praef: [3, 3], betrag: [4, 4] };

const Striche = ({ an, gesamt }: { an: number; gesamt: number }) => (
  <ol aria-hidden className="m-0 flex shrink-0 list-none gap-[3px] p-0">
    {Array.from({ length: gesamt }, (_, i) => (
      <li key={i} className={cn("h-[5px] w-3 rounded-full", i < an ? "bg-[#0057fa]" : "bg-[rgb(21_27_40/.12)]")} />
    ))}
  </ol>
);

const Blase = ({ children }: { children: ReactNode }) => (
  <p className="m-0 max-w-[82%] rounded-[18px] bg-[#f1f2f5] px-3.5 py-2.5 text-[14.5px] font-normal leading-[1.42] text-[#151b28]">{children}</p>
);

/** Kopf des Tests wie CheckChat.tsx: Elias, die Zeile mit den getesteten Depots und Konten, Fortschritt. */
const TestKopf = ({ an, gesamt }: { an: number; gesamt: number }) => (
  <div className="flex items-center justify-between gap-2.5 border-b border-[rgb(21_27_40/.12)] pb-3">
    <div className="flex min-w-0 items-center gap-2.5">
      <img src="/elias-el-gendy.webp" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded-full object-cover" />
      <div className="min-w-0">
        <b className="block text-[15px] font-medium leading-[1.3]">Elias</b>
        <span className="block truncate text-[12.5px] leading-[1.3] text-[rgb(21_27_40/.62)]">
          Hat {DEPOTS_GETESTET} Depots und {KONTEN_GETESTET} Konten getestet
        </span>
      </div>
    </div>
    <Striche an={an} gesamt={gesamt} />
  </div>
);

const Wahl = ({ icon, children }: { icon?: ReactNode; children: ReactNode }) => (
  <li>
    <span className="inline-flex min-h-[40px] items-center gap-2 rounded-[18px] border border-[rgb(0_87_250/.45)] bg-white px-[13px] py-[7px] text-[14.5px] font-medium leading-[1.25] text-[#0057fa]">
      {icon}
      <span>{children}</span>
    </span>
  </li>
);

type Gemeinsam = {
  titel: string;
  /** Der Knopf als Link (von Base44Aufruf mit Messung gebaut). */
  knopf: ReactNode;
  /** Die Fläche hinter der Karte (Stil und Schriftfarbe von Base44Aufruf). */
  stil: CSSProperties;
  schrift: string;
  flaeche: string;
  erster?: boolean;
};

const TEXT_TITEL = "font-grotesk text-[28px] font-bold leading-[32px] tracking-[-0.03em] [text-wrap:balance] md:text-[30px] md:leading-[34px]";

/**
 * Depot-Karte: Titel und Knopf links, rechts der Test schräg und unten angeschnitten. Gezeigt wird `frage` (Standard „Hast du schon ein Depot?“, die erste
 * Frage des Depot-Tests, dort setzt der Knopf an), Grund-Blase, Frage und Antworten wortgleich aus FRAGEN.
 */
export const SelbsttestDepotKarte = ({ titel, knopf, stil, schrift, flaeche, erster, frage = "hatDepot" }: Gemeinsam & { frage?: FrageId }) => {
  const f = FRAGEN[frage];
  const [an, gesamt] = STAND[frage] ?? [1, 3];
  return (
    <aside
      data-vorlage="aufruf-block"
      data-form="match"
      data-art="depot"
      data-flaeche={flaeche}
      data-erster={erster ? "ja" : undefined}
      aria-label={titel}
      className={cn("relative my-16 max-w-[640px] overflow-hidden rounded-[16px] text-left md:my-20 md:grid md:min-h-[400px] md:grid-cols-[minmax(0,1fr)_340px]", schrift)}
      style={stil}
    >
      <div className="relative z-[2] px-6 pt-8 md:self-center md:py-10 md:pl-9 md:pr-0">
        <p className={TEXT_TITEL}>{titel}</p>
        <div className="mt-[22px]">{knopf}</div>
      </div>
      <div aria-hidden className="relative h-[330px] md:h-auto">
        <div className="selbsttest-karte absolute left-[30px] top-[22px] w-[306px] rotate-[2.5deg] rounded-[20px] bg-white p-4 text-[#151b28] shadow-[0_18px_40px_rgb(0_0_0/.32)] md:left-[10px] md:top-[34px] md:w-[312px]">
          <TestKopf an={an} gesamt={gesamt} />
          <div className="mt-3.5 grid gap-0.5">
            <div className="flex items-end gap-2">
              <span className="h-[26px] w-[26px] shrink-0" />
              <Blase>{f.warum}</Blase>
            </div>
            <div className="flex items-end gap-2">
              <img src="/elias-el-gendy.webp" alt="" width={26} height={26} className="h-[26px] w-[26px] shrink-0 rounded-full object-cover" />
              <Blase>{f.titel}</Blase>
            </div>
          </div>
          <ul className="m-0 mt-3.5 flex list-none flex-col items-end gap-2 p-0">
            {f.optionen.map((o) => {
              const Icon = CHECK_ICONS[`${f.id}:${o.wert}`];
              return (
                <Wahl key={o.wert} icon={Icon ? <Icon aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.7} /> : undefined}>
                  {o.titel}
                </Wahl>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
};

/** Banken der Konto-Karte in Elias' Reihenfolge (SEO103-05); DKB und N26 sind die nächsten der Schnellwahl in bankSuche.ts, sie stehen angeschnitten. Logos in public/logos. */
export const KONTO_KARTE_BANKEN: { id: string; name: string; domain: string }[] = [
  { id: "deutsche-bank", name: "Deutsche Bank", domain: "deutsche-bank.de" },
  { id: "commerzbank", name: "Commerzbank", domain: "commerzbank.de" },
  { id: "ing", name: "ING", domain: "ing.de" },
  { id: "postbank", name: "Postbank", domain: "postbank.de" },
  { id: "dkb", name: "DKB", domain: "dkb.de" },
  { id: "n26", name: "N26", domain: "n26.com" },
];

/**
 * Konto-Karte (Bankkonto-Beiträge): kleiner als die Depot-Karte, ohne Kopf, Elias' Foto unten neben der Frage, „Bank suchen“ als dünne Zeile mit Lupe,
 * darunter die Banken zum Antippen, die letzten zwei abgehackt. Die Frage kommt aus FRAGEN.bank.
 */
export const SelbsttestKontoKarte = ({ titel, knopf, stil, schrift, flaeche, erster }: Gemeinsam) => (
  <aside
    data-vorlage="aufruf-block"
    data-form="match"
    data-art="konto"
    data-flaeche={flaeche}
    data-erster={erster ? "ja" : undefined}
    aria-label={titel}
    className={cn("my-16 max-w-[640px] rounded-[16px] px-6 py-8 text-left md:my-20 md:grid md:grid-cols-[minmax(0,1fr)_272px] md:items-center md:gap-7 md:px-8 md:py-9", schrift)}
    style={stil}
  >
    <div>
      <p className={TEXT_TITEL}>{titel}</p>
      <div className="mt-[22px]">{knopf}</div>
    </div>
    <div aria-hidden className="selbsttest-karte mt-6 w-full max-w-[300px] rounded-[18px] bg-white p-3.5 text-[#151b28] shadow-[0_16px_36px_rgb(0_0_0/.28)] md:mt-0 md:max-w-none">
      <div className="flex items-end gap-2">
        <img src="/elias-el-gendy.webp" alt="" width={26} height={26} className="h-[26px] w-[26px] shrink-0 rounded-full object-cover" />
        <Blase>{FRAGEN.bank.titel}</Blase>
      </div>
      <div className="mt-2.5 flex min-h-[34px] items-center gap-2 rounded-[14px] border border-[rgb(21_27_40/.16)] px-3 text-[13.5px] font-normal text-[#596070]">
        <Search aria-hidden className="h-[15px] w-[15px] shrink-0" strokeWidth={2} />
        <span>Bank suchen</span>
      </div>
      <div className="relative mt-2 max-h-[118px] overflow-hidden">
        <ul className="m-0 grid list-none grid-cols-2 gap-1.5 p-0">
          {KONTO_KARTE_BANKEN.map((b) => (
            <li key={b.id} className="flex h-[40px] items-center justify-center overflow-hidden rounded-[11px] border border-[rgb(21_27_40/.16)] bg-white px-1.5">
              <span className="flex origin-center scale-[.72] justify-center">
                <AnbieterLogo name={b.name} domain={b.domain} gross />
              </span>
            </li>
          ))}
        </ul>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-7 bg-gradient-to-b from-white/0 to-white" />
      </div>
    </div>
  </aside>
);
