import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Search, Sprout } from "lucide-react";
import { AnbieterLogo } from "@/components/AnbieterLogo";
import { blauMitKorn } from "@/components/blog/bausteine2";
import type { AufrufLogo } from "@/components/blog/bestenlisteBase44";
import { DEPOTS_GETESTET, KONTEN_GETESTET } from "@/data/halalFinanzCheckKern";
import { cn } from "@/lib/utils";
import "@/styles/aufrufProbe.css";

/**
 * Aufruf-Fassungen für die Probe im Beitrag (SEO103-05, Elias: „Kannst du mir mal ein fertigen Blogbeitrag geben? Und jedes einmal einbauen? Dann kann ich
 * ungefähr sehen, wie es aussieht.“). Neue Bausteine neben bestenlisteBase44.tsx, dort ist nichts geändert: Maße, Schrift und Knöpfe sind dieselben wie
 * `Base44Aufruf`, `Base44AufrufRechts`; neu ist nur die Fläche (Blau, Gelb, Beige, Grau) und die Knopffarbe als Wahl.
 *
 * Farben: Blau und Gelb aus index.css (--primary, --spark) mit Körnung wie heute. Beige (221,216,210) ist der Kasten im Text bei Base44, Grau (238,236,235)
 * der Seitengrund bei Base44 (Messung vorbilder-titelbild-cta.md, Base44-Tabelle). Beide ohne Körnung, wie bei Base44.
 */

export type Flaeche = "blau" | "gelb" | "beige" | "grau";
export type KnopfFarbe = "gelb" | "blau";

export const FLAECHE_STIL: Record<Flaeche, CSSProperties> = {
  blau: blauMitKorn(),
  gelb: blauMitKorn("hsl(var(--spark))"),
  beige: { backgroundColor: "rgb(221 216 210)" },
  grau: { backgroundColor: "rgb(238 236 235)" },
};
const SCHRIFT: Record<Flaeche, string> = {
  blau: "text-white",
  gelb: "text-[hsl(var(--spark-foreground))]",
  beige: "text-[hsl(var(--spark-foreground))]",
  grau: "text-[hsl(var(--spark-foreground))]",
};
const SATZ: Record<Flaeche, string> = {
  blau: "text-white/90",
  gelb: "text-[hsl(var(--spark-foreground))]",
  beige: "text-[hsl(var(--spark-foreground))]",
  grau: "text-[hsl(var(--spark-foreground))]",
};
/** Dieselben Knöpfe wie KNOPF_GELB und KNOPF_BLAU in bestenlisteBase44.tsx. */
const KNOPF: Record<KnopfFarbe, string> = {
  gelb: "group flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full bg-[hsl(var(--spark))] px-6 py-3 text-center text-[18px] font-bold leading-[24px] [text-wrap:balance] text-[hsl(var(--spark-foreground))] shadow-[0_10px_24px_rgb(0_0_0/.30)] ring-2 ring-white/70 transition-colors hover:bg-[hsl(var(--spark-hover))]",
  blau: "group flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full bg-primary px-6 py-3 text-center text-[18px] font-bold leading-[24px] [text-wrap:balance] text-primary-foreground shadow-[0_10px_24px_rgb(0_0_0/.22)] ring-2 ring-white/70 transition-colors hover:bg-primary/90",
};
const hell = (f: Flaeche) => f === "beige" || f === "grau";
const KACHEL_SCHATTEN = (f: Flaeche) => (hell(f) ? "border border-[#e6e8ee] shadow-[0_4px_14px_rgb(15_23_42/.10)]" : "shadow-[0_10px_26px_rgb(0_0_0/.18)]");

const Pfeil = () => <ArrowRight aria-hidden strokeWidth={2.6} className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />;

/** Knopf als Link: Partnerlinks (/out/…) mit rel sponsored nofollow, sonst ein interner Link. */
const Knopf = ({ ziel, partner, className, children, ariaLabel }: { ziel: string; partner?: boolean; className: string; children: ReactNode; ariaLabel?: string }) =>
  partner ? (
    <a href={ziel} rel="sponsored nofollow" className={className} aria-label={ariaLabel} data-aufruf-fassung="probe">
      {children}
    </a>
  ) : (
    <Link to={ziel} className={className} aria-label={ariaLabel} data-aufruf-fassung="probe">
      {children}
    </Link>
  );

/** Kleine graue Beschriftung über einer Fassung (nur auf der Probe-Seite). */
export const FassungName = ({ id, children }: { id: string; children: ReactNode }) => (
  <p id={`fassung-${id}`} data-fassung={id} className="-mb-12 mt-16 scroll-mt-24 text-[13px] font-medium leading-5 text-muted-foreground md:-mb-16 md:mt-20">
    {children}
  </p>
);

const Kachel = ({ logo, flaeche, className }: { logo: AufrufLogo; flaeche: Flaeche; className?: string }) => (
  <li className={cn("flex items-center justify-center overflow-hidden rounded-[12px] bg-white px-1.5 md:px-3", KACHEL_SCHATTEN(flaeche), className)}>
    <span className="flex w-full min-w-0 justify-center">
      <AnbieterLogo name={logo.name} domain={logo.domain} gross />
    </span>
  </li>
);

/**
 * Block im Text in einer Farbe: „top3“ mit drei Logos, „eins“ mit dem Logo der Nr. 1. Maße wie `Base44Aufruf` (my-16, max 640, Ecken 16, Titel 28/32 bzw. 32/36).
 */
export const FarbAufruf = ({
  form,
  flaeche,
  knopf,
  titel,
  satz,
  knopfText,
  ziel,
  partner = false,
  logos,
  fassung,
}: {
  form: "top3" | "eins";
  flaeche: Flaeche;
  knopf: KnopfFarbe;
  titel: string;
  satz?: string;
  knopfText: string;
  ziel: string;
  partner?: boolean;
  logos: AufrufLogo[];
  fassung: string;
}) => (
  <aside
    data-vorlage="aufruf-block"
    data-form={form}
    data-flaeche={flaeche}
    data-knopf={knopf}
    data-probe-fassung={fassung}
    aria-label={titel}
    className={cn("my-16 max-w-[640px] rounded-[16px] px-6 py-8 text-center md:my-20 md:px-9 md:py-10", SCHRIFT[flaeche])}
    style={FLAECHE_STIL[flaeche]}
  >
    <p className="font-grotesk text-[28px] font-bold leading-[32px] tracking-[-0.03em] [text-wrap:balance] md:text-[32px] md:leading-[36px]">{titel}</p>
    {satz && <p className={cn("mx-auto mt-3 max-w-[460px] text-[16px] leading-6", SATZ[flaeche])}>{satz}</p>}
    {form === "eins" ? (
      <ul className="m-0 list-none p-0">
        <Kachel logo={logos[0]} flaeche={flaeche} className="mx-auto my-6 h-[80px] w-[200px] md:h-[88px] md:w-[230px]" />
      </ul>
    ) : (
      <ol className="my-6 grid grid-cols-3 gap-2.5 md:gap-3.5">
        {logos.slice(0, 3).map((l) => (
          <Kachel key={l.id} logo={l} flaeche={flaeche} className="h-[80px] md:h-[88px]" />
        ))}
      </ol>
    )}
    <Knopf ziel={ziel} partner={partner} className={KNOPF[knopf]} ariaLabel={form === "eins" && !knopfText.includes(logos[0].name) ? `${knopfText} bei ${logos[0].name}` : undefined}>
      {knopfText}
      <Pfeil />
    </Knopf>
  </aside>
);

/* ------------------------------------------------------------------ */
/* Selbsttest im Look des Tests                                        */
/* ------------------------------------------------------------------ */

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

/** Kopf des Tests wie CheckChat.tsx: Elias, die Zeile mit den getesteten Depots und Konten (Zahlen aus halalFinanzCheckKern.ts), Fortschritt. */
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

const LEFT_KNOPF_GELB =
  "group inline-flex min-h-[60px] max-w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-spark px-[30px] text-[18px] font-bold text-spark-foreground shadow-[0_10px_24px_rgb(0_0_0/.25),0_0_0_2px_rgb(255_255_255/.7)] transition-colors hover:bg-spark-hover";

/**
 * Selbsttest „Hast du schon ein Depot?“ (Fassung 1 im Aufruf-Blatt, Teil B „voller“): blau, links Titel und gelber Knopf, rechts der Test schräg und unten
 * angeschnitten. Frage, Grund und Antworten wortgleich aus halalFinanzCheckKern.ts (Frage hatDepot), Symbole wie CheckChat.tsx (BriefcaseBusiness, Sprout).
 * Schrift wie vor dem Update: Inter, Frage normal (400), Antworten 500.
 */
export const SelbsttestDepot = ({ titel, knopfText, ziel }: { titel: string; knopfText: string; ziel: string }) => (
  <aside
    data-vorlage="aufruf-block"
    data-form="selbsttest-depot"
    aria-label={titel}
    className="relative my-16 max-w-[640px] overflow-hidden rounded-[16px] text-left text-white md:my-20 md:grid md:min-h-[400px] md:grid-cols-[minmax(0,1fr)_340px]"
    style={FLAECHE_STIL.blau}
  >
    <div className="relative z-[2] px-6 pt-8 md:self-center md:py-10 md:pl-9 md:pr-0">
      <p className="font-grotesk text-[28px] font-bold leading-[32px] tracking-[-0.03em] [text-wrap:balance] md:text-[30px] md:leading-[34px]">{titel}</p>
      <Knopf ziel={ziel} className={cn(LEFT_KNOPF_GELB, "mt-[22px]")}>
        {knopfText}
        <Pfeil />
      </Knopf>
    </div>
    <div aria-hidden className="relative h-[330px] md:h-auto">
      <div className="aufruf-probe-test absolute left-[30px] top-[22px] w-[306px] rotate-[2.5deg] rounded-[20px] bg-white p-4 text-[#151b28] shadow-[0_18px_40px_rgb(0_0_0/.32)] md:left-[10px] md:top-[34px] md:w-[312px]">
        <TestKopf an={2} gesamt={4} />
        <div className="mt-3.5 grid gap-0.5">
          <div className="flex items-end gap-2">
            <span className="h-[26px] w-[26px] shrink-0" />
            <Blase>Dann weiß ich, ob ich dein Depot neben ein anderes stellen kann.</Blase>
          </div>
          <div className="flex items-end gap-2">
            <img src="/elias-el-gendy.webp" alt="" width={26} height={26} className="h-[26px] w-[26px] shrink-0 rounded-full object-cover" />
            <Blase>Hast du schon ein Depot?</Blase>
          </div>
        </div>
        <ul className="m-0 mt-3.5 flex list-none flex-col items-end gap-2 p-0">
          <Wahl icon={<BriefcaseBusiness aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.7} />}>Ja</Wahl>
          <Wahl icon={<Sprout aria-hidden className="h-[18px] w-[18px]" strokeWidth={1.7} />}>Nein, noch nicht</Wahl>
        </ul>
      </div>
    </div>
  </aside>
);

/**
 * Selbsttest für Konto-Beiträge, neue Karte (Elias SEO103-05): kleiner als im Aufruf-Blatt, ohne die Zeile „Damit du siehst …“, Elias' Foto unten neben der Frage
 * (der Kopf mit Foto oben fällt weg), „Bei welcher Bank bist du heute?“ in normaler Schrift, Suchzeile dünner und enger nur mit Lupe und „Bank suchen“, darunter
 * die Logos zum Antippen: Deutsche Bank, Commerzbank, ING, Postbank voll, zwei weitere (DKB, N26, die nächsten der Schnellwahl in bankSuche.ts) angeschnitten.
 * Logos aus public/logos über `AnbieterLogo`.
 */
export const KONTO_KARTE_BANKEN: AufrufLogo[] = [
  { id: "deutsche-bank", name: "Deutsche Bank", domain: "deutsche-bank.de" },
  { id: "commerzbank", name: "Commerzbank", domain: "commerzbank.de" },
  { id: "ing", name: "ING", domain: "ing.de" },
  { id: "postbank", name: "Postbank", domain: "postbank.de" },
  { id: "dkb", name: "DKB", domain: "dkb.de" },
  { id: "n26", name: "N26", domain: "n26.com" },
];

export const SelbsttestKontoKarte = ({ titel, knopfText, ziel }: { titel: string; knopfText: string; ziel: string }) => (
  <aside
    data-vorlage="aufruf-block"
    data-form="selbsttest-konto-karte"
    aria-label={titel}
    className="my-16 max-w-[640px] rounded-[16px] px-6 py-8 text-left text-white md:my-20 md:grid md:grid-cols-[minmax(0,1fr)_272px] md:items-center md:gap-7 md:px-8 md:py-9"
    style={FLAECHE_STIL.blau}
  >
    <div>
      <p className="font-grotesk text-[28px] font-bold leading-[32px] tracking-[-0.03em] [text-wrap:balance] md:text-[30px] md:leading-[34px]">{titel}</p>
      <Knopf ziel={ziel} className={cn(LEFT_KNOPF_GELB, "mt-[22px] md:px-6")}>
        {knopfText}
        <Pfeil />
      </Knopf>
    </div>
    <div
      aria-hidden
      className="aufruf-probe-test mt-6 w-full max-w-[300px] rounded-[18px] bg-white p-3.5 text-[#151b28] shadow-[0_16px_36px_rgb(0_0_0/.28)] md:mt-0 md:max-w-none"
    >
      <div className="flex items-end gap-2">
        <img src="/elias-el-gendy.webp" alt="" width={26} height={26} className="h-[26px] w-[26px] shrink-0 rounded-full object-cover" />
        <Blase>Bei welcher Bank bist du heute?</Blase>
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

/* ------------------------------------------------------------------ */
/* Karte rechts in Farbe                                               */
/* ------------------------------------------------------------------ */

/** Karte rechts wie `Base44AufrufRechts` (Titel 22/27, Logo-Kachel 64 hoch, Knopf), aber ohne `sticky`: die Probe stapelt zwei Fassungen in einer klebenden Spalte. */
export const FarbKarteRechts = ({
  flaeche,
  knopf,
  titel,
  knopfText,
  ziel,
  logo,
  partner = false,
}: {
  flaeche: Flaeche;
  knopf: KnopfFarbe;
  titel: string;
  knopfText: string;
  ziel: string;
  logo: AufrufLogo;
  partner?: boolean;
}) => (
  <aside data-vorlage="aufruf-rechts" data-flaeche={flaeche} aria-label={titel} className={cn("rounded-[16px] px-5 pb-6 pt-5", SCHRIFT[flaeche])} style={FLAECHE_STIL[flaeche]}>
    <p className="font-grotesk text-[22px] font-bold leading-[27px] tracking-[-0.03em] [text-wrap:balance]">{titel}</p>
    <span aria-hidden className={cn("my-5 flex h-[64px] items-center justify-center overflow-hidden rounded-[10px] bg-white px-3", hell(flaeche) ? "border border-[#e6e8ee] shadow-[0_4px_14px_rgb(15_23_42/.10)]" : "shadow-[0_8px_22px_rgb(0_0_0/.16)]")}>
      <span className="flex w-full min-w-0 justify-center">
        <AnbieterLogo name={logo.name} domain={logo.domain} gross />
      </span>
    </span>
    <Knopf ziel={ziel} partner={partner} className={KNOPF[knopf]} ariaLabel={`${knopfText} bei ${logo.name}`}>
      {knopfText}
      <Pfeil />
    </Knopf>
  </aside>
);
