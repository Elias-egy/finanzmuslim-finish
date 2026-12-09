import { useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE, euro } from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  MATCH_ZIEL,
  RuhigeTabelle,
  TOP3_ZIEL,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
  Quellen,
  quellenZitate,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { POSITIONEN_STAND, anlageVon, etfListe } from "@/data/halalEtfListe";
import { anzahl, depotAnzahl, depotOhneZinsen, depotReihe, sparplanStart } from "@/data/depotRatgeber";
import { kostenKurz } from "@/data/kostenKurz";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { kursStand } from "@/lib/kurse";
import { PLATZ1, polster, zahlAus } from "@/lib/polster";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("sind-aktien-haram");

/**
 * /blog/sind-aktien-haram, Guide „Sind Aktien haram?“ im neuen Design (Nacht SEO107, 06.12.2026, Bau-Helfer W3, Bauliste L18).
 * Art 3.5 Guide nach data/seo/nacht-2026-12-06/05-system.md (Abschnitt 3.5 und 4): Antwort zuerst, Kurz gesagt, Block 1 Top 3, Überblick-Tabelle,
 * Block 2 Selbsttest, Frage-H2, Rechner, Block 3 Platz 1 von 70, PartnerHinweis, FAQ, Schluss, Karte rechts.
 *
 * Hauptwort „sind aktien haram“ (170 Suchen, KD 16, Bauliste L18), wortgleich vorn in Title-Tag, H1 und erstem Satz. Die H1 ist Elias' eigener Titel
 * (titel.tsv: „so lassen“, Regelbuch seo-und-blog: „Elias' eigener Titel“); der Title-Tag trägt das Jahr nicht (Regel 4, Guide: Title-Tag ohne Jahr).
 * Die Aussagen zu halal und haram stehen wortgleich wie im alten Beitrag; ihre Belege (Hourani Ep. 17 und 18, Verkaufsprospekt Comgest) stehen in
 * docs/blog/pruefer-seo106/sind-aktien-haram.txt.belege.md, ältere in docs/blog/pruefer-seo62/. Firmenlogos und Beispiele sind kein Urteil über Firmen.
 * Kein Abschnitt trägt „Ist Trading haram?“ als Überschrift: Das Wort gehört /blog/ist-trading-haram (Bauliste L27). Seit SEO118 R10 (D36, Plan
 * data/seo/seo118/trading-halal-pruefung.md Schritt 6) auch keine Trading-Frage mehr als H2 oder FAQ: H2 „Ist Aktienhandel haram?“ (Nebenwort „aktienhandel
 * haram“ dieser Seite) statt „Welche Arten von Trading fallen weg?“, die FAQ „Sind Hebel, CFDs und Forex haram?“ ist weg (ihr Inhalt steht im Abschnitt mit Link).
 */

const PFAD = "/blog/sind-aktien-haram";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "15.08.2026", iso: "2026-08-15T09:00:00+02:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Anbieterdaten in den Tabellen (zuletzt am 06.12.2026 gesammelt); AKTUALISIERT ist das Datum der Textänderung (SEO117 Runde 4). */
const DATEN_STAND = "06.12.2026";
const RECHTSHINWEIS =
  "Firmenlogos und Firmennamen sind Beispiele, kein Urteil über diese Firmen.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
const pz = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;

/** Die Aktien-ETFs der Liste von /blog/halal-etf; der günstigste steht im Antwortsatz. */
const ETFS = etfListe.filter((e) => anlageVon(e.isin).kategorie === "aktien").sort((a, b) => anlageVon(a.isin).kosten - anlageVon(b.isin).kosten);
const guenstigster = ETFS[0];
const guenstigsterKosten = anlageVon(guenstigster.isin).kosten;
const teuerste = anlageVon(ETFS[ETFS.length - 1].isin).kosten;

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsEtf = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const platzVon = (id: string) => depotReihe.findIndex((x) => x.id === id) + 1;
const euroKurz = (n: number) => `${(Math.round(n * 100) / 100).toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} €`;
/** Kosten bei 10.000 € im Jahr: Prozent mal 100. */
const bei10000 = (p: number) => euroKurz(p * 100);
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const DEPOTS_VORN = depotReihe.slice(0, 5);
const orderKurz = (a: RohAnbieter) => (kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")).replace(/(\d)\s?€/g, "$1 €");
const sparrateAb = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const start = sparplanStart();

/** Fünf Wege an der Börse, Einordnung wie im alten Beitrag (Etiketten nach STATION-BEITRAG.md, SEO48-04). */
type Weg = { weg: string; marke: string; kaufst: string; haken: string; passt: string };
const WEGE: Weg[] = [
  {
    weg: "Halal ETF",
    marke: "zertifiziert",
    kaufst: "einen Anteil an einem Fonds mit vielen Firmen",
    haken: "Du suchst die Firmen nicht selbst aus",
    passt: "Wer mit 100 € im Monat anfangen will",
  },
  {
    weg: "Einzelne Aktie",
    marke: "geht mit Prüfung",
    kaufst: "ein Stück einer Firma",
    haken: "Jede Aktie musst du prüfen, am besten mit einer App",
    passt: "Wer eine Lieblingsfirma hat",
  },
  {
    weg: "Bank, Brauerei, Casino",
    marke: "fällt weg",
    kaufst: "ein Stück an einem verbotenen Geschäft",
    haken: "Darüber sind sich alle Gelehrten einig",
    passt: "Keinen, der halal bleiben will",
  },
  {
    weg: "Trading mit Hebel oder CFDs",
    marke: "fällt weg",
    kaufst: "keine Firma, nur eine Wette",
    haken: "Der Hebel ist ein Darlehen mit Zins",
    passt: "Keinen, der halal bleiben will",
  },
  {
    weg: "Anleihen",
    marke: "fällt weg",
    kaufst: "einen Schuldschein, keine Firma",
    haken: "Fester Zins, also Riba",
    passt: "Halal gibt es dafür Sukuk",
  },
];

/** Regeln des Standards für Aktien (Belege Hourani Ep. 18 00:42:39, 00:43:09, 00:44:50; Verkaufsprospekt Comgest S. 106 für 5 %). */
const REGELN: { was: string; zahl: string; wovon: string }[] = [
  { was: "Schulden mit Zinsen", zahl: "30 %", wovon: "vom Börsenwert der Firma" },
  { was: "Geld auf Zinskonten", zahl: "30 %", wovon: "vom Börsenwert der Firma" },
  { was: "Verbotene Einnahmen", zahl: "5 %", wovon: "von allen Einnahmen" },
];

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test sindAktienHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Die Nr. 1 des Depot-Vergleichs hat Partnerlink (Block 3, Karte rechts, Schluss) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der günstigste Halal ETF steht im Antwortsatz mit seinen Kosten */
  etfMitKosten: ETFS.length > 0 && guenstigsterKosten > 0,
  /** Der Rechner hat Kurse für Platz 1 der Halal-ETF-Liste */
  rechnerHatKurse: polster(100, 60, 0) !== null,
  /** „Bei manchen startet der Sparplan schon mit 1 €“ (Schritt Sparplan) */
  sparplanAbEins: start?.ab === 1,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1: Elias' eigener Titel (titel.tsv „so lassen“), Hauptwort vorn. */
export const TITEL = "Sind Aktien haram? Der komplette Guide 2026";
/**
 * Title-Tag: Elias' Titel wortgleich mit Jahr (Regelbuch seo-und-blog: „Sind Aktien haram? Der komplette Guide 2026“, Elias SEO61). SEO117 R4 (Vault data/seo/seo117/funnel-landkarte.md
 * Rang 18): im Title-Tag fehlte „2026“, die H1 hatte es. Title gleich H1 ist hier gewollt, weil es Elias' Wortlaut ist.
 */
export const TITLE_TAG = "Sind Aktien haram? Der komplette Guide 2026";
export const META =
  "Sind Aktien haram? Nein, wenn das Geschäft der Firma halal ist und sie nach den Grenzen der AAOIFI wenig mit Zinsen macht. Mit Rechner und Kosten in Euro.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  wege: { id: "uebersicht", text: "Welche 5 Wege an der Börse sind halal und welche haram?" },
  was: { id: "was-ist-eine-aktie", text: "Was ist eine Aktie?" },
  halal: { id: "aktien-halal", text: "Sind Aktien halal?" },
  welche: { id: "aktie-haram", text: "Wann wird eine Aktie haram?" },
  branchen: { id: "branchen", text: "Welche Branchen fallen weg?" },
  zinsen: { id: "zinsen", text: "Wie viel Zinsen darf eine Firma haben?" },
  eis: { id: "eisdiele", text: "Ein Beispiel: die Eisdiele" },
  rechner: { id: "rechner", text: "Girokonto oder Halal ETF: Was wäre aus deinem Geld geworden?" },
  pruefen: { id: "nicht-selbst-pruefen", text: "Muss ich selbst prüfen, ob eine Aktie halal ist?" },
  kaufen: { id: "so-kaufst-du", text: "Wie kaufe ich Aktien, ohne haram zu handeln?" },
  etf: { id: "halal-etf", text: "Halal ETF" },
  app: { id: "pruef-app", text: "Prüf-App" },
  vergleich: { id: "etf-oder-aktie", text: "Halal ETF oder einzelne Aktie?" },
  trading: { id: "trading", text: "Ist Aktienhandel haram?" },
  depot: { id: "depot", text: "Welches Depot passt für Halal ETFs und einzelne Aktien?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Aktien im Islam" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.wege.id, titel: H.wege.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.welche.id, titel: H.welche.text },
  { id: H.branchen.id, titel: H.branchen.text, tief: true },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.eis.id, titel: H.eis.text, tief: true },
  { id: H.rechner.id, titel: H.rechner.text },
  { id: H.pruefen.id, titel: H.pruefen.text },
  { id: H.kaufen.id, titel: H.kaufen.text },
  { id: H.trading.id, titel: H.trading.text },
  { id: H.depot.id, titel: H.depot.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Ist Aktien kaufen haram?",
    antwort: [
      "Nein, Aktien sind halal. Eine Aktie ist ein Anteil an einer Firma.",
      "Haram wird sie, wenn die Firma mit Verbotenem Geld verdient oder zu viel mit Zinsen macht.",
    ],
  },
  {
    frage: "Ist es haram, in Aktien zu investieren?",
    antwort: [
      "Nein, wenn das Geschäft der Firma halal ist und sie nach den Grenzen der AAOIFI wenig mit Zinsen macht.",
      "Die meisten Gelehrten sind bei Zinsen strenger. Am einfachsten geht das mit einem zertifizierten Halal ETF.",
    ],
  },
  {
    frage: "Wie finde ich heraus, ob eine Aktie halal ist?",
    antwort: ["Mit einer Prüf-App wie Zoya oder Musaffa. Du gibst den Namen der Aktie ein und siehst, ob sie die Regeln erfüllt.", "Ein Halal ETF nimmt dir das ganz ab."],
  },
  {
    frage: "Sind Dividenden haram?",
    antwort: [
      "Nicht, wenn die Aktie halal ist. Die Dividende ist dein Anteil am Gewinn.",
      "Hatte die Firma kleine verbotene Einnahmen, gibst du diesen Teil weiter, wenn dein Fonds das nicht schon für dich tut.",
      <>
        Den Betrag rechnet dir der <TL to="/bereinigungsrechner">Bereinigungsrechner</TL> aus.
      </>,
    ],
  },
  {
    frage: "Was ist der Unterschied zwischen einer Aktie und einem ETF?",
    antwort: [
      "Eine Aktie ist ein Anteil an einer einzelnen Firma. Ein ETF bündelt viele Aktien in einem Fonds, der an der Börse gehandelt wird.",
      "Mit einem ETF kaufst du so mit einem Kauf viele Firmen. Bei einem Halal ETF prüft eine Prüfstelle sie.",
    ],
  },
  {
    frage: "Sind normale ETFs halal?",
    antwort: ["Meist nicht. Ein normaler ETF kauft alle großen Firmen, also auch Banken und Versicherungen. Ein Halal ETF lässt sie weg."],
  },
  {
    frage: "Sind Aktien von Rüstungsfirmen halal?",
    antwort: ["Nein. Waffen und Rüstung gehören zu den Geschäften, die eine Aktie haram machen, auch wenn die Aktien gerade gut laufen."],
  },
  {
    frage: "Wie viel Geld brauche ich, um mit Halal ETFs zu starten?",
    antwort: [
      DATEN_AUSSAGEN.sparplanAbEins && start
        ? `Bei manchen Depots startet ein Sparplan schon ab ${start.ab} € im Monat. Wie viel du anlegst, entscheidest du selbst.`
        : "Das hängt vom Depot ab. Die niedrigste Sparrate je Depot steht im Vergleich.",
      <>
        Die Sparrate je Depot steht unter <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
      </>,
    ],
  },
  {
    frage: "Welches Depot nutze ich für Halal ETFs?",
    antwort: [
      `${NR_EINS.name} liegt in unserem Vergleich auf Platz ${platzVon(NR_EINS.id)} von ${depotAnzahl}. Dort kaufst du ${nrEinsEtf.x} der ${nrEinsEtf.y} Halal ETFs und Fonds.`,
      <>
        Alle Depots nebeneinander zeigt dir der Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
      </>,
    ],
  },
  {
    frage: "Sind Anleihen halal?",
    antwort: [
      "Nein. Eine Anleihe ist ein Darlehen, für das du Zinsen bekommst.",
      "Die halal Alternative heißt Sukuk: Du bekommst einen Anteil am Gewinn eines Projekts statt Zinsen.",
      <>
        Wie das aussieht, steht unter <TL to="/blog/sukuk">{beitragName("/blog/sukuk")}</TL>.
      </>,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_F_JPG}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de",
      citation: quellenZitate(QUELLEN_LISTE),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "Depot", rubrikZiel: DEPOT, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Aktien", "Halal ETF", "Islamic Finance", "Depot", "Riba"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

const SCHLUSS = {
  titel: `Dein erstes Halal-Depot ohne Zinsen aufs Guthaben: mein Platz 1 unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};

/* ------------------------------------------------------------------ */
/* Erklärbild: Anteil gegen Wette (eines von höchstens zwei Mini-Erklärbildern) */
/* ------------------------------------------------------------------ */

const AnteilBild = () => (
  <figure
    data-vorlage="erklaerbild"
    className="my-8 grid max-w-[600px] grid-cols-2 gap-3"
    role="img"
    aria-label="Links die Aktie: Du besitzt ein Stück der Firma, gewinnt sie, gewinnst du, verliert sie, verlierst du, das ist halal. Rechts CFD und Optionen: Du besitzt nichts und wettest nur auf den Kurs, das ist haram."
  >
    <div className="flex flex-col border border-dashed border-foreground/50 p-3.5 sm:p-4">
      <p className="text-[16px] font-semibold text-foreground">Aktie</p>
      <div className="mt-3 flex items-center gap-2">
        <span className="flex h-12 flex-1 overflow-hidden border border-foreground/60">
          <span className="w-1/4 bg-gain/25" />
          <span className="flex-1" />
        </span>
      </div>
      <p className="mt-1.5 text-[14px] leading-snug text-foreground">Dir gehört ein Stück der Firma</p>
      <p className="mt-3 text-[14px] leading-snug text-gain">Firma gewinnt: du gewinnst</p>
      <p className="mt-1 text-[14px] leading-snug text-loss">Firma verliert: du verlierst</p>
      <p className="mt-auto pt-3 text-[16px] font-semibold text-gain">halal</p>
    </div>
    <div className="flex flex-col border border-dashed border-loss/60 p-3.5 sm:p-4">
      <p className="text-[16px] font-semibold text-foreground">CFD, Optionen</p>
      <div className="mt-3 flex h-12 items-center justify-center border border-dashed border-loss/60 text-[13px] text-loss">nichts</div>
      <p className="mt-1.5 text-[14px] leading-snug text-foreground">Dir gehört nichts</p>
      <p className="mt-3 text-[14px] leading-snug text-foreground">Du wettest nur auf den Kurs</p>
      <p className="mt-1 text-[14px] leading-snug text-foreground">Dein Gewinn ist der Verlust eines anderen</p>
      <p className="mt-auto pt-3 text-[16px] font-semibold text-loss">haram</p>
    </div>
  </figure>
);

/** Ausschnitt aus einem Fondsprospekt (Elias SEO61): der Nachweis zu den ausgeschlossenen Branchen, darum bleibt das Bild. */
const ProspektBild = () => (
  <figure data-vorlage="erklaerbild" className="my-8 max-w-[420px]">
    <div className="border border-border bg-card">
      <img
        src="/bilder/blog/sind-aktien-haram/comgest-ausschluesse.webp"
        alt="Ausschnitt aus dem Verkaufsprospekt, ausgeschlossene Branchen: Alkohol, Klonen, Finanzwesen, Glücksspiel, Schweinefleisch, Pornografie, Tabakwaren."
        width={600}
        height={280}
        loading="lazy"
        className="h-auto w-full"
      />
    </div>
    <figcaption className="mt-2.5 text-[14px] leading-snug text-foreground/70">
      Ausschnitt der ausgeschlossenen Branchen im Verkaufsprospekt des Scharia-Fonds Comgest Growth Europe S, Fassung vom 31.03.2026, Seite 105.
    </figcaption>
  </figure>
);

/* ------------------------------------------------------------------ */
/* Rechner „Konto oder Halal ETF“                                      */
/* ------------------------------------------------------------------ */

const LAUFZEITEN = [12, 36, 60];

/** Rendite im Jahr, die ein Sparplan mit gleicher Rate bräuchte, um auf denselben Wert zu kommen (Elias SEO62: „Prozent dazu“). */
const jahresRendite = (rate: number, monate: number, wert: number) => {
  if (rate <= 0 || monate <= 0) return null;
  const end = (r: number) => {
    const m = Math.pow(1 + r, 1 / 12) - 1;
    let v = 0;
    for (let k = 0; k < monate; k++) v = (v + rate) * (1 + m);
    return v;
  };
  let lo = -0.9;
  let hi = 2;
  for (let i = 0; i < 80; i++) {
    const r = (lo + hi) / 2;
    if (end(r) > wert) hi = r;
    else lo = r;
  }
  return lo;
};
const prozent = (r: number) => `${Math.round(r * 100).toLocaleString("de-DE")} %`;

/** Die Zahl im Rechner-Abschnitt: 100 € im Monat, fünf Jahre, auf Platz 1 der Halal-ETF-Liste. */
const BEISPIEL = { rate: 100, monate: 60 };
const beispiel = () => {
  const erg = polster(BEISPIEL.rate, BEISPIEL.monate, 0);
  if (!erg) return null;
  const r = jahresRendite(BEISPIEL.rate, BEISPIEL.monate, erg.wert);
  return { wert: euro(Math.round(erg.wert / 100) * 100), rendite: r === null ? null : prozent(r) };
};

const Etikett = ({ children, className = "" }: { children: string; className?: string }) => (
  <p className={`text-[13px] font-semibold uppercase tracking-[0.08em] text-foreground/60 ${className}`}>{children}</p>
);

const Rechner = () => {
  const [rateText, setRateText] = useState("100");
  const [monate, setMonate] = useState(60);
  const rate = zahlAus(rateText);
  const erg = polster(rate, monate, 0);
  const gezahlt = rate * monate;
  const rendite = erg ? jahresRendite(rate, monate, erg.wert) : null;
  const schalter = (an: boolean) =>
    `min-h-[44px] flex-1 px-3 py-2.5 text-[15px] font-semibold transition-colors ${an ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-muted"}`;
  const farbe = erg && erg.wert < erg.eingezahlt ? "loss" : "gain";
  return (
    <div data-vorlage="rechner" className="my-8 rounded-[16px] border border-[hsl(var(--blog-linie))] bg-background p-4 md:p-6">
      <label htmlFor="aktien-rate" className="block">
        <Etikett>Betrag im Monat</Etikett>
      </label>
      <div className="mt-1.5 flex items-center border border-border bg-background focus-within:border-foreground">
        <input
          id="aktien-rate"
          inputMode="decimal"
          value={rateText}
          onChange={(x) => setRateText(x.target.value.replace(/[^\d.,]/g, ""))}
          className="w-full bg-transparent px-3 py-2.5 text-[16px] tabular-nums text-foreground outline-none"
        />
        <span className="pr-3 text-[16px] text-muted-foreground">€</span>
      </div>
      <Etikett className="mt-4">Seit</Etikett>
      <div className="mt-1.5 flex border border-border" role="group" aria-label="Laufzeit in Jahren">
        {LAUFZEITEN.map((m, i) => (
          <button key={m} type="button" aria-pressed={monate === m} onClick={() => setMonate(m)} className={`${i ? "border-l border-border " : ""}${schalter(monate === m)}`}>
            {m === 12 ? "1 Jahr" : `${m / 12} Jahren`}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2" aria-live="polite">
        <div className="min-w-0 border border-border bg-background px-3 py-3 sm:px-4 sm:py-4">
          <Etikett>Auf dem Konto</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst ein</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Heute da</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[14px] font-semibold text-foreground">0 % im Jahr</p>
        </div>
        <div className="min-w-0 border border-foreground bg-background px-3 py-3 shadow-[inset_0_0_0_1px_hsl(var(--foreground))] sm:px-4 sm:py-4">
          <Etikett>Im Halal ETF</Etikett>
          <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-[14px]">Du zahlst ein</p>
          <p className="text-[18px] font-semibold tabular-nums text-foreground sm:text-[24px]">{euro(gezahlt)}</p>
          <p className="mt-2 text-[13px] text-muted-foreground sm:text-[14px]">Heute wert</p>
          <p className={`text-[18px] font-semibold tabular-nums sm:text-[24px] ${farbe === "loss" ? "text-loss" : "text-gain"}`}>{erg ? euro(erg.wert) : euro(0)}</p>
          <p className={`mt-2 text-[14px] font-semibold ${farbe === "loss" ? "text-loss" : "text-gain"}`}>{rendite === null ? "" : `rund ${prozent(rendite)} im Jahr`}</p>
        </div>
      </div>

      {erg && (
        <div className="mt-5 border border-border bg-background px-2 pb-2 pt-3 sm:px-3">
          <div className="flex flex-wrap gap-x-5 gap-y-1 px-1 text-[13px] text-muted-foreground" aria-hidden>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/70" /> Eingezahlt
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full ${farbe === "gain" ? "bg-gain" : "bg-loss"}`} /> Wert im Halal ETF
            </span>
          </div>
          <div className="mt-2 h-[180px] sm:h-[220px]" role="img" aria-label={`Eingezahlt ${euro(erg.eingezahlt)}, heute wert ${euro(erg.wert)}`}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={erg.kurve.map((p) => ({ ...p, wert: Math.round(p.wert) }))} margin={{ top: 6, right: 8, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="x"
                  ticks={erg.kurve.filter((d) => d.x.endsWith("-01")).map((d) => d.x)}
                  interval={0}
                  tickFormatter={(x: string) => x.slice(0, 4)}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  width={50}
                  tickFormatter={(v: number) => (v >= 10_000 ? `${Math.round(v / 1000)} Tsd.` : Math.round(v).toLocaleString("de-DE"))}
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={false}
                  tickLine={false}
                  domain={[0, "auto"]}
                />
                <Tooltip formatter={(v: number, n: string) => [euro(v), n === "wert" ? "Wert im Halal ETF" : "Eingezahlt"]} contentStyle={{ fontSize: 13, borderRadius: 4 }} />
                <Area type="monotone" dataKey="eingezahlt" stroke="hsl(var(--muted-foreground))" fill="hsl(var(--muted))" strokeWidth={1.5} isAnimationActive={false} />
                <Area type="monotone" dataKey="wert" stroke={`hsl(var(--${farbe}))`} fill={`hsl(var(--${farbe}-soft))`} fillOpacity={0.7} strokeWidth={2} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <p className="mt-4 text-[14px] leading-relaxed text-muted-foreground">Echte Monatskurse bis {kursStand}, ohne Depotkosten.</p>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const SindAktienHalal = () => {
  const bsp = beispiel();
  return (
    <main className="bg-background">
      <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
      <Base44Seite
        kopf={
          <Base44Kopf
            titel={TITEL}
            bild={<Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />}
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
            rubrik="Depot"
            rubrikZiel={DEPOT}
          />
        }
        inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
        rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
        schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
        fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
      >
        <Fliesstext>
          {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. Die ersten zwei Sätze standen vorher als zweiter Absatz. */}
          <p data-hook="">
            Dein Kollege schwärmt von seinen Aktien. Du hast jeden Monat 100 € übrig und fragst dich, ob du das als Muslim überhaupt darfst. Hier siehst du, wie Gelehrte die Wege an der Börse einordnen.
          </p>
          <p data-antwort-zuerst="">
            Sind Aktien haram? Nein, wenn das Geschäft der Firma halal ist und sie nach den Grenzen der AAOIFI wenig mit Zinsen macht. Ein Halal ETF nimmt dir das ganz ab: Der{" "}
            {guenstigster.name} kostet {pz(guenstigsterKosten)} im Jahr.
          </p>
          <p>
            Welche Depots Halal ETFs führen und ohne Zinsen aufs Guthaben nutzbar sind, zeigt dir der Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>

        <section>
          <H2 id={H.kurz.id}>{H.kurz.text}</H2>
          <Fliesstext>
            <ul>
              <li>
                <strong>Aktien sind halal.</strong> Mit einer Aktie gehört dir ein Stück einer echten Firma, mit Gewinn und Verlust.
              </li>
              <li>
                <strong>Haram ist die Wette auf den Kurs.</strong> Bei CFDs und Optionen besitzt du nichts. Beim Hebel leiht dir der Broker Geld gegen Zins. Darum fällt beides weg.
              </li>
              <li>
                <strong>Das Geschäft muss halal sein.</strong> Alkohol, Banken, Glücksspiel und Waffen fallen weg.
              </li>
              <li>
                <strong>Für Zinsen gibt es feste Grenzen.</strong> Die AAOIFI erlaubt höchstens 30 % Schulden mit Zinsen und 5 % verbotene Einnahmen. Die meisten Gelehrten sind strenger.
              </li>
              <li>
                <strong>Selbst prüfen musst du nicht.</strong> Ein zertifizierter Halal ETF macht das für dich, bei einzelnen Aktien hilft eine App.
              </li>
            </ul>
          </Fliesstext>
        </section>

        <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-vorn" />

        <section>
          <H2 id={H.wege.id}>{H.wege.text}</H2>
          <Fliesstext>
            <p>An der Börse kaufst du einen von fünf Wegen. Halal sind Anteile an Firmen, deren Geschäft und Finanzen halal sind. Haram sind Zins und Wette.</p>
          </Fliesstext>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Weg an der Börse"
              beschriftung="Fünf Wege an der Börse mit Einordnung, dem, was du kaufst, dem Haken und für wen sie passen"
              spalten={["Einordnung", "Du kaufst", "Haken", "Passt für"]} kompakt
              zeilen={WEGE.map((w) => ({ schluessel: w.weg, merkmal: w.weg, werte: [w.marke, w.kaufst, w.haken, w.passt] }))}
            />
          </div>
        </section>

        <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

        <section>
          <H2 id={H.was.id}>{H.was.text}</H2>
          <Fliesstext>
            <p>Eine Aktie ist ein Anteil an einer Firma. Wer eine Aktie kauft, wird Miteigentümer, auch wenn ihm nur ein winziges Stück gehört.</p>
            <p>
              Die Firma verteilt einen Teil ihres Gewinns an die Aktionäre. Das ist die Dividende. Dazu kommt der Kurs: Er steigt oder fällt, je nachdem, wie die Firma dasteht. Beides ist nicht
              garantiert.
            </p>
            <p>
              Ein ETF bündelt viele Aktien in einem Fonds, der an der Börse gehandelt wird. Mit einem Kauf besitzt du so einen kleinen Teil von vielen Firmen. Das streut dein Risiko, ohne dass du jede Firma selbst
              aussuchst.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.halal.id}>{H.halal.text}</H2>
          <Fliesstext>
            <p>
              Ja. Aus islamischer Sicht zählt bei einer Aktie zuerst das Geschäft der Firma, dann ihre Schulden mit Zinsen. Eine Aktie ist ein Anteil an einer Firma, und das ist ein ganz
              normales Geschäft.
            </p>
            <p>Gewinnt die Firma, gewinnst du mit. Verliert sie, verlierst du mit. Dir gehört ein Stück von allem, was sie hat, darum ist das halal.</p>
            {/* SEO117 R4: Nebenwort „aktien halal oder haram“ (20), Aussage wie die Abschnitte darunter (Geschäft und Zinsen der Firma). */}
            <p>Ob Aktien halal oder haram sind, entscheidet also die einzelne Firma.</p>
          </Fliesstext>
          <AnteilBild />
          <Fliesstext>
            <p>
              Haram wird es, wenn du nichts besitzt und nur auf den Preis wettest. Genau das passiert beim Trading mit CFDs und Optionen. Beim Hebel kommt ein Darlehen mit Zins dazu.
              Mehr dazu steht weiter unten bei <a href={`#${H.trading.id}`}>Aktienhandel</a>.
            </p>
            <p>
              <strong>Nicht die Aktie ist das Problem, sondern was die Firma macht.</strong>
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.welche.id}>{H.welche.text}</H2>
          <Fliesstext>
            <p>Haram wird eine Aktie, wenn die Firma mit Verbotenem Geld verdient oder zu viel mit Zinsen macht. Jede Aktie geht durch zwei Filter: erst das Geschäft der Firma, dann ihre Zinsen.</p>
          </Fliesstext>
          <H3 id={H.branchen.id}>{H.branchen.text}</H3>
          <Fliesstext>
            <p>Haram ist jede Aktie einer Firma, deren Geschäft verboten ist, etwa Alkohol, Glücksspiel oder Zinsgeschäft. Darüber sind sich die Gelehrten einig.</p>
            <p>Zertifizierte Halal-Fonds schreiben ihre Liste sogar in den Prospekt. So sieht das bei einem echten Fonds aus:</p>
          </Fliesstext>
          <ProspektBild />
          <Fliesstext>
            <p>Auffällig: Auch Klonen steht drauf. Unter „Finanzwesen“ fallen Banken und Versicherungen.</p>
            <p>Viele Gelehrte zählen auch Waffen und Rüstung dazu, auch wenn diese Aktien in den letzten Jahren gut liefen. Auf der Liste dieses Fonds stehen sie nicht.</p>
            <p>
              Welche einzelnen Aktien infrage kommen, steht unter <TL to="/blog/halal-aktien">{beitragName("/blog/halal-aktien")}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
          <Fliesstext>
            <p>Die meisten Gelehrten sind hier streng: Macht die Firma irgendetwas mit Zinsen, fällt die Aktie weg. Viele große Firmen haben Kredite bei Banken oder Geld auf Zinskonten.</p>
            <p>Die AAOIFI, eine Organisation für Regeln im islamischen Finanzwesen, setzt dagegen feste Grenzen. Mit solchen Grenzen arbeiten zertifizierte Halal ETFs:</p>
          </Fliesstext>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Regel der AAOIFI für Aktien"
              beschriftung="Die Grenzen der AAOIFI für Aktien: Schulden mit Zinsen, Geld auf Zinskonten und verbotene Einnahmen, jeweils höchstens"
              spalten={["Höchstens", "Wovon"]}
              zeilen={REGELN.map((r) => ({ schluessel: r.was, merkmal: r.was, werte: [r.zahl, r.wovon] }))}
            />
          </div>
          <H3 id={H.eis.id}>{H.eis.text}</H3>
          <Fliesstext>
            <p>Stell dir vor, du beteiligst dich an einer Eisdiele. Sie verkauft halal Eis, aber auch Tiramisu mit Alkohol. Das sind 2 % ihrer Einnahmen.</p>
            <p>
              2 % liegt unter der Grenze von 5 %, nach diesen Grenzen darfst du dich also beteiligen. Von deiner Dividende gibst du aber 2 % weiter. Von 100 € Dividende behältst du 98 € und gibst
              2 € weiter.
            </p>
            <p>
              Den Betrag rechnet dir der <TL to="/bereinigungsrechner">Bereinigungsrechner</TL> aus.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.rechner.id}>{H.rechner.text}</H2>
          <Fliesstext>
            <p>
              Gib ein, wie viel du im Monat übrig hast. Links steht, was auf dem Konto ohne Zinsen daraus wird. Rechts, was derselbe Betrag als Sparplan in {PLATZ1.name} gebracht hätte, mit den echten
              Kursen.
            </p>
            <p>Das ist ein zertifizierter Halal ETF.</p>
            <p>Die Kurve zeigt, was in der Vergangenheit war. Sie ist kein Versprechen für die Zukunft. Kurse schwanken, und in manchen Jahren ist der Wert niedriger als das, was du eingezahlt hast.</p>
            {bsp && (
              <p>
                100 € im Monat wären nach fünf Jahren heute rund {bsp.wert} wert, eingezahlt hast du 6.000 €{bsp.rendite ? `. Das waren rund ${bsp.rendite} im Jahr` : ""}.
              </p>
            )}
          </Fliesstext>
          <Rechner />
        </section>

        <section>
          <H2 id={H.pruefen.id}>{H.pruefen.text}</H2>
          <Fliesstext>
            <p>
              Nein. Die Regeln sind klar, und meist prüft sie schon jemand für dich. Du musst nur wissen, wo. Fonds, die das für dich prüfen lassen, heißen auch scharia-konforme ETFs.
            </p>
          </Fliesstext>
          <H3 id={H.etf.id}>{H.etf.text}</H3>
          <Fliesstext>
            <p>
              Zertifiziert, viele Firmen auf einmal, auch mit 100 € im Monat. Du musst gar nichts selbst prüfen. Der günstigste kostet {pz(guenstigsterKosten)} im Jahr.
            </p>
            <p>
              Welche es gibt und was sie kosten, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
            </p>
            <p>
              Hinter jedem dieser ETFs steht eine Prüfstelle. Den Nachweis des Anbieters verlinken wir in der <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL> bei jeder Anlage.
            </p>
          </Fliesstext>
          <H3 id={H.app.id}>{H.app.text}</H3>
          <Fliesstext>
            <p>
              Für einzelne Aktien: Du gibst den Namen ein, zum Beispiel Apple, und{" "}
              <Base44Link href="/out/zoya" partner>
                Zoya*
              </Base44Link>{" "}
              oder Musaffa zeigt dir, ob sie die Regeln erfüllt. Wie du einzelne Aktien prüfst, steht unter <TL to="/blog/halal-aktien">{beitragName("/blog/halal-aktien")}</TL>.
            </p>
          </Fliesstext>
          <H3 id={H.vergleich.id}>{H.vergleich.text}</H3>
          <Fliesstext>
            <p>Beides geht. Der Unterschied liegt im Aufwand:</p>
          </Fliesstext>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Frage"
              beschriftung="Halal ETF und einzelne Aktie im Vergleich: wer prüft, wie viele Firmen, Aufwand und Kosten"
              spalten={["Halal ETF", "Einzelne Aktie"]}
              zeilen={[
                { schluessel: "pruefung", merkmal: "Wer prüft die Firmen?", werte: ["Die Prüfstelle des Fonds", "Du, am besten mit einer App"] },
                { schluessel: "streuung", merkmal: "Wie viele Firmen sind drin?", werte: ["Viele mit einem Kauf", "Eine pro Kauf"] },
                { schluessel: "aufwand", merkmal: "Wie viel Aufwand ist das?", werte: ["Sparplan einmal einrichten", "Jede Aktie einzeln im Blick behalten"] },
                { schluessel: "kosten", merkmal: "Was kostet es?", werte: [`Laufende Kosten ab ${pz(guenstigsterKosten)} im Jahr`, "Kosten pro Order laut Depot"] },
              ]}
            />
          </div>
        </section>

        <section>
          <H2 id={H.kaufen.id}>{H.kaufen.text}</H2>
          <Fliesstext>
            <p>Du brauchst ein Depot bei einem Online-Broker. Dann gehst du in vier Schritten vor.</p>
            <ol>
              <li>
                <strong>Depot wählen.</strong> Achte darauf, dass dein Guthaben im Depot keine Zinsen bekommt. Das zeigt dir je Depot der Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
              </li>
              <li>
                <strong>Halal ETF suchen.</strong> Gib im Depot die ISIN ein, die zwölfstellige Kennnummer des ETFs. Die ISIN jedes ETFs steht in der <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>.
              </li>
              <li>
                <strong>Sparplan einrichten.</strong> Du wählst Betrag und Tag im Monat{DATEN_AUSSAGEN.sparplanAbEins && start ? `. Bei manchen Depots geht das schon ab ${start.ab} €` : ""}.
              </li>
              <li>
                <strong>Dividende im Blick behalten.</strong> Schüttet der ETF aus, rechnest du den unreinen Anteil mit dem <TL to="/bereinigungsrechner">Bereinigungsrechner</TL> aus.
              </li>
            </ol>
            <p>Einzelne Aktien kaufst du genauso. Prüfe sie vorher mit einer App, wie oben beschrieben.</p>
            <p>
              Wie du dein Depot insgesamt aufbaust, steht unter <TL to="/blog/halal-investieren">Halal investieren</TL>. Was dein Depot an Zakat kostet, steht unter{" "}
              <TL to="/blog/zakat-auf-aktien-etf-krypto">{beitragName("/blog/zakat-auf-aktien-etf-krypto")}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.trading.id}>{H.trading.text}</H2>
          <Fliesstext>
            <p>
              {/* SEO117 R4: Nebenwort „aktienhandel haram“ (20). */}
              Ob Aktienhandel haram ist, kommt darauf an, was du handelst. Kaufst du echte Aktien, gelten dieselben Regeln wie oben. Beim Trading wird aber meist etwas anderes gehandelt, und das fällt weg:
            </p>
            <ul>
              <li>
                <strong>Hebel und Margin.</strong> Der Broker leiht dir Geld, das ist ein Darlehen mit Zins.
              </li>
              <li>
                <strong>CFDs, Optionen und Futures.</strong> Du kaufst keine Firma, sondern wettest auf einen Kurs.
              </li>
              <li>
                <strong>Leerverkäufe.</strong> Du verkaufst Aktien, die du dir nur geliehen hast.
              </li>
              <li>
                <strong>Forex.</strong> Du tauschst Währungen hin und her, dein Gewinn ist der Verlust eines anderen.
              </li>
            </ul>
            <p>
              Nach Gelehrten sind Hebel, CFDs, Optionen, Futures, Leerverkäufe und Forex haram, bei Derivaten und beim Hebel sind sie sich einig. Mehr dazu:{" "}
              <TL to="/blog/ist-trading-haram">{beitragName("/blog/ist-trading-haram")}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id={H.depot.id}>{H.depot.text}</H2>
          <Fliesstext>
            <p>
              Fang mit einem Sparplan auf einen Halal ETF an. Den kaufst du über ein Depot bei einem Online-Broker. {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich kannst du
              ohne Zinsen nutzen.
            </p>
            <p>
              {NR_EINS.name} liegt in unserem Vergleich auf Platz {platzVon(NR_EINS.id)} von {depotAnzahl}. Dort kaufst du {nrEinsEtf.x} der {nrEinsEtf.y} Halal ETFs und Fonds.
            </p>
            <p>
              Hier stehen die fünf vorderen Depots unseres Vergleichs mit der Zahl der Halal ETFs und Fonds, die du dort kaufst.
            </p>
          </Fliesstext>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Depot"
              beschriftung="Die fünf vorderen Depots des Depot-Vergleichs in seiner Reihenfolge: Zahl der Halal ETFs und Fonds, Kosten pro Order und niedrigste Sparrate"
              spalten={["Halal ETFs und Fonds", "Kosten pro Order", "Sparplan ab"]} kompakt
              zeilen={DEPOTS_VORN.map((a) => {
                const z = anzahl(a, "halalEtfsFonds");
                return {
                  schluessel: a.id,
                  merkmal: a.name,
                  werte: [z ? `${z.x} von ${z.y}` : "keine Angabe", orderKurz(a), sparrateAb(a) ? `${sparrateAb(a)} €` : "keine Angabe"],
                };
              })}
              quelle={`Angaben der Anbieter laut Depot-Vergleich, Stand ${DATEN_STAND}.`}
            />
          </div>
          <Fliesstext>
            <p>
              Alle Depots nebeneinander zeigt dir der Vergleich: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>. Sparpläne auf Halal ETFs vergleichst du unter{" "}
              <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
            </p>
          </Fliesstext>
        </section>

        {/* SEO118-09 (Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. */}
        <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

        <PartnerHinweis />

        <section>
          <H2 id={H.fragen.id}>{H.fragen.text}</H2>
          <FragenOffen fragen={FRAGEN} />
        </section>
        <Quellen eintraege={QUELLEN_LISTE} />
      </Base44Seite>
    </main>
  );
};

export default SindAktienHalal;
