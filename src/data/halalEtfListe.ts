import { halalAnlagen } from "@/data/halalAnlagen";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";

/**
 * Die Liste „Beste Halal ETFs 2026“ (/blog/halal-etf, SEO24 am 01.11.2026, Umbau SEO30 am 02.11.2026).
 *
 * Rangfolge und Sparplan stammen aus
 * fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/BESTE-HALAL-ETFS-INHALT.md im Vault,
 * Sparplan nur mit Eigenbeleg des Anbieters (~/rebrand/data/vergleiche/recherche/anlagen.json).
 * Renditen 1, 3 und 5 Jahre: justETF je ISIN, EUR mit Ausschüttungen, per 30.10.2026
 * (raw/2026-11-02-seo29-justetf-rendite-1-3-5-jahre.md). Alle 3-Jahres-Werte liegen ganz nach der
 * Auflage des Fonds, sind also echte Fondszahlen; 5 Jahre nur bei Fonds, die vor Ende Oktober 2021 aufgelegt wurden.
 * Größe wie in `halalAnlagen` (die Laptop-Bilder der Einträge zeigen genau diese Zahl), nicht die neueren justETF-Werte.
 * Kosten, Auflage, Gremium und Beleg-Link kommen aus `halalAnlagen`, damit eine
 * Änderung dort auch hier ankommt. Kaufbar-Zahlen rechnet die Seite aus `ANLAGEN_KAUFBAR`.
 * Die Texte der Einträge stehen wortgleich im Baublatt UMBAU-HALAL-ETF-SEO29-BAUBLATT.md.
 *
 * Halal-Aussagen nur mit Beleg des Anbieters, nie ein eigenes Urteil (~/.claude/CLAUDE.md §5).
 */

export const RENDITE_STAND = "30.10.2026";
export const POSITIONEN_STAND = "03.11.2026";

/**
 * SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, halal etf Punkt 2): Rendite je abgeschlossenem Kalenderjahr in Euro mit Ausschüttungen,
 * aus dem justETF-Profil je ISIN (https://www.justetf.com/de/etf-profile.html?isin=<ISIN>, Abschnitt „Renditen im Überblick“, abgerufen am 08.12.2026).
 * Abgeschlossene Jahre ändern sich nicht mehr. null heißt: Den Fonds gab es in diesem Jahr noch nicht ganz.
 */
export const KALENDERJAHRE = [2025, 2024, 2023, 2022] as const;
export type Kalenderjahr = (typeof KALENDERJAHRE)[number];
export const RENDITE_JAHR_ABRUF = "08.12.2026";
export const RENDITE_JAHR: Record<string, Record<Kalenderjahr, string | null>> = {
  IE00B27YCN58: { 2025: "+5,69 %", 2024: "+11,95 %", 2023: "+18,66 %", 2022: "-6,30 %" },
  IE000UOXRAM8: { 2025: "+5,07 %", 2024: "+25,68 %", 2023: "+24,48 %", 2022: null },
  IE00B296QM64: { 2025: "+2,89 %", 2024: "+15,82 %", 2023: "+20,58 %", 2022: "-6,18 %" },
  IE00B27YCP72: { 2025: "+32,08 %", 2024: "-2,06 %", 2023: "+9,77 %", 2022: "-17,91 %" },
  IE000X9FTI22: { 2025: "+7,01 %", 2024: "+12,66 %", 2023: "+21,59 %", 2022: null },
  IE000LFC57H7: { 2025: null, 2024: null, 2023: null, 2022: null },
  IE00BMYMHS24: { 2025: "+4,55 %", 2024: "+19,73 %", 2023: "+18,55 %", 2022: "-17,11 %" },
};

/**
 * Vergleichswert ohne Shariah-Prüfung für /blog/halal-etf (Vor- und Nachteile, Frage zu 2022): der iShares Core MSCI World (IE00B4L5Y983), justETF-Profil
 * https://www.justetf.com/de/etf-profile.html?isin=IE00B4L5Y983, abgerufen am 08.12.2026: TER 0,20 % p.a., 1.247 Positionen, Sektor Finanzen 17,62 % (Stand 30.10.2026),
 * Kalenderjahr 2022 −12,96 %. Dazu der Sektor Technologie des iShares MSCI World Islamic aus seinem justETF-Profil: 41,94 % (Stand 30.10.2026). Kein Halal-Urteil.
 */
export const WELT_OHNE_FILTER = {
  name: "iShares Core MSCI World",
  isin: "IE00B4L5Y983",
  kosten: 0.2,
  kostenLabel: "0,20 %",
  positionen: 1247,
  finanzen: "17,62 %",
  sektorStand: "30.10.2026",
  jahr2022: "-12,96 %",
  url: "https://www.justetf.com/de/etf-profile.html?isin=IE00B4L5Y983",
  abruf: "08.12.2026",
} as const;
export const WORLD_ISLAMIC_TECHNOLOGIE = { anteil: "41,94 %", stand: "30.10.2026", url: "https://www.justetf.com/de/etf-profile.html?isin=IE00B27YCN58" } as const;

export type EtfEintrag = {
  platz: number;
  isin: string;
  /** Anzeigename, gleich in Karte, Eintrag und Tabellen. */
  name: string;
  /** Kurzname nur für die H3 des Eintrags, wenn der Name zu lang ist (Elias SEO35: „oben die Abkürzung“); der volle Name steht im Bild und im Link darunter. */
  kurz?: string;
  /** Fondsanbieter und Logo-Datei in /bilder/blog/halal-etf/logos/. */
  anbieter: string;
  logo: string;
  /** Höchstens sechs Wörter, klein geschrieben; wortgleich in Karte, H3 und Tabelle. */
  amBestenFuer: string;
  groesseMio: number;
  /** Zahl der Positionen im Fonds (Aktien, beim Sukuk-ETF Sukuk), justETF am 03.11.2026 (raw/2026-11-03-seo45-justetf-positionen-acht-halal-etfs.md); halalwallet zeigt sie als „Holdings“ (Elias SEO45). */
  positionen: number;
  rendite1J: string | null;
  rendite3J: string | null;
  rendite5J: string | null;
  /** Nur junge Fonds: Rendite seit Auflage. */
  seitAuflage?: string;
  sparplanBei: string[];
  /** Absätze des Eintrags, danach der fette Satz „Passt zu dir, wenn …“. */
  absaetze: string[];
  passt: string;
  dafuer: string[];
  dagegen: string[];
  geprueftText: string;
  /** Quelle für „Geprüft von“, wenn sie nicht `zertifikatLink` in `halalAnlagen` ist (HSBC: Factsheet, SEO45). */
  pruefLink?: string;
  /**
   * Beleg dafür, dass der Fonds den kleinen unreinen Anteil selbst spendet. Nur wo er gesetzt ist, darf der Beitrag „spendet der Fonds“ über diesen
   * ETF sagen (Prüfer Halal ETF Fund 19, SEO102 O4); ohne Beleg sagt der Beitrag nichts dazu.
   */
  spendeBeleg?: SpendeBeleg;
};

/** Beleg zu einer Aussage über die Spende des unreinen Anteils: Fundstelle und wörtliches Zitat des Anbieters. */
export type SpendeBeleg = {
  url: string;
  /** Dokument und Seite beim Anbieter. */
  stelle: string;
  /** Wörtlich aus dem Dokument. */
  zitat: string;
  /** Datei im Repo, in der die Prüfer den Beleg gelesen und festgehalten haben. */
  belegDatei: string;
};

/**
 * iShares II plc, Verkaufsprospekt vom 21.09.2026: Die „Shari'ah Compliant Funds“ sind die Shari'ah Equity Funds (iShares MSCI World, USA und EM Islamic) und
 * der Sukuk Fund (iShares USD Sukuk), also die vier iShares-ETFs der Liste. Der Prospekt sagt, dass Zinserträge und kleine Anteile aus nicht
 * erlaubten Quellen durch eine Spende an vom jeweiligen Panel genehmigte Wohltätigkeitsorganisationen „purified“ werden, und dass die Fonds nicht
 * garantieren können, wofür eine Organisation die gespendeten unreinen Dividenden verwendet. Gelesen und festgehalten im Prüfbericht SEO45 (Halal-Prüfer r1, SEO46).
 */
export const SPENDE_BELEG_ISHARES: SpendeBeleg = {
  url: "https://www.blackrock.com/ch/individual/en/literature/prospectus/ishares-ii-plc-prospectus-en.pdf",
  stelle: "Verkaufsprospekt iShares II plc vom 21.09.2026, S. 124 f.; Begriffe S. 2",
  zitat:
    "In the event of any interest arising … or if Investments yield small percentages of income inconsistent with Shar'iah, that gain, profit or income will then need to be “purified” by way of a donation to approved charities approved by the Shari’ah Equity Funds Panel or the Sukuk Fund Panel for purification purposes.",
  belegDatei: "docs/blog/halal-etf-seo45-entwurf.txt.belege.md",
};

/**
 * Die ETFs der Liste mit Beleg zur Spende des unreinen Anteils (heute die vier iShares-ETFs). `liste` ist optional: Ein Beitrag, der nur einen Teil der Liste zeigt
 * (/blog/halal-etf ohne den Sukuk-ETF, Runde 4 H4), übergibt seine Auswahl; die Daten selbst bleiben, wie sie sind.
 */
export const etfsMitSpendeBeleg = (liste: EtfEintrag[] = etfListe): EtfEintrag[] => liste.filter((e) => e.spendeBeleg);

const PANEL_ISHARES =
  "Laut Verkaufsprospekt von iShares II plc hat dieser Fonds ein eigenes Gremium, das Shari'ah Equity Funds Panel mit Dr. Mohamed Elgari, Scheich Nizam Yaquby und Dr. Mohd Daud Bakar. Es hat eine Fatwa erteilt und soll jedes Jahr ein Zertifikat ausstellen.";

const PANEL_WIE_PLATZ_1 =
  "Laut Verkaufsprospekt von iShares II plc prüft ihn dasselbe Gremium wie Platz 1, das Shari'ah Equity Funds Panel. Es hat eine Fatwa erteilt und soll jedes Jahr ein Zertifikat ausstellen.";

const AUSSCHUSS_HSBC =
  "Laut Factsheet von HSBC (30.09.2026) überwacht ein Shariah-Ausschuss den Fonds regelmäßig und stellt jedes Jahr ein Shariah-Zertifikat für den Fonds aus. Die Methodik des Index hat MSCI von einem Ausschuss islamischer Gelehrter freigeben lassen.";

const NUR_INDEX_MSCI =
  "Das Zertifikat gilt für den Index, dem der Fonds folgt: MSCI lässt die Methodik seiner Islamic-Indizes von einem Ausschuss islamischer Gelehrter freigeben.";

/* Zahlen in den Texten stehen als {kaufbar} (bei wie vielen Depots kaufbar) und {sparplan} (bei wie vielen Depots als Sparplan).
   Sie werden unten in `etfListe` aus ANLAGEN_KAUFBAR und `sparplanBei` eingesetzt, damit Fließtext, Karten und Tabelle
   dieselbe Zahl zeigen und der Text nicht mehr veraltet (SEO81, Befund 25.11.2026: Text 27, Tabelle 34). */
const ETF_ROH: EtfEintrag[] = [
  {
    platz: 1,
    isin: "IE00B27YCN58",
    name: "iShares MSCI World Islamic",
    anbieter: "iShares",
    spendeBeleg: SPENDE_BELEG_ISHARES,
    logo: "ishares",
    amBestenFuer: "den Einstieg mit einem ETF",
    groesseMio: 1577,
    positionen: 386,
    rendite1J: "+24,42 %",
    rendite3J: "+62,30 %",
    rendite5J: "+75,47 %",
    sparplanBei: ["Smartbroker+", "Scalable PRIME+", "flatex", "comdirect", "Consorsbank", "ING", "Finanzen invest", "1822direkt", "und 6 weitere"],
    absaetze: [
      "Der iShares MSCI World Islamic ist der bekannteste Halal ETF in Deutschland. Er kauft die großen Firmen aus Industrieländern, ohne Banken, Versicherungen und alles, was bei der Shariah-Prüfung durchfällt.",
      "Er ist seit Dezember 2007 am Markt und mit 1,6 Mrd. € der größte Fonds dieser Liste. So gibt es echte Zahlen aus fast zwei Jahrzehnten, auch aus schlechten Jahren.",
      "Er kostet 0,30 % im Jahr, bei 10.000 € also 30 €. Einen Sparplan darauf bieten {sparplan} Depots, so viele wie bei keinem anderen ETF hier. Kaufen kannst du ihn bei {kaufbar} Depots.",
      "Er schüttet zweimal im Jahr aus, das Geld legst du selbst wieder an. Ein eigenes Gremium bei iShares prüft ihn, den kleinen unreinen Anteil spendet der Fonds selbst.",
    ],
    passt: "du mit einem einzigen ETF anfangen willst",
    dafuer: ["Eigenes Gremium mit Fatwa.", "Sparplan bei {sparplan} Depots, so oft wie bei keinem hier.", "Spendet den unreinen Anteil selbst."],
    dagegen: ["Ausschüttungen legst du selbst wieder an.", "Keine Schwellenländer drin."],
    geprueftText: PANEL_ISHARES,
  },
  {
    platz: 2,
    isin: "IE000UOXRAM8",
    name: "Invesco Dow Jones Islamic Global Developed Markets",
    kurz: "Invesco Dow Jones Islamic",
    anbieter: "Invesco",
    logo: "invesco",
    amBestenFuer: "Gewinne, die im Fonds bleiben",
    groesseMio: 1046,
    positionen: 1186,
    rendite1J: "+16,98 %",
    rendite3J: "+74,34 %",
    rendite5J: null,
    sparplanBei: ["Smartbroker+", "flatex", "Consorsbank", "tradegate.direct", "Scalable PRIME+"],
    absaetze: [
      "Er nimmt die Firmenliste von Dow Jones statt der von MSCI. Darum stecken teils andere Firmen drin als bei Platz 1, die Idee ist dieselbe: Industrieländer, geprüft nach islamischen Regeln.",
      "Er schüttet nicht aus. Gewinne bleiben im Fonds und arbeiten weiter, du musst nichts selbst neu anlegen.",
      "Mit 1,0 Mrd. € ist er der zweitgrößte Fonds der Liste, am Markt seit Januar 2022. Er kostet 0,40 % im Jahr, also 40 € bei 10.000 €.",
      "Einen Sparplan bieten {sparplan} Depots, kaufen kannst du ihn bei {kaufbar}. Sein Shariah-Zertifikat gilt für genau diesen ETF.",
    ],
    passt: "Gewinne im Fonds bleiben sollen",
    dafuer: ["Keine Ausschüttung, die du selbst anlegen musst.", "Eigenes Zertifikat für genau diesen ETF."],
    dagegen: ["Teuerster passiver Aktien-ETF der Liste.", "Letztes Zertifikat gilt für 2023."],
    geprueftText:
      "Amanie Advisors hat ein Shariah-Zertifikat für genau diesen ETF ausgestellt, am 15. Oktober 2024 für das Geschäftsjahr 2023.",
  },
  {
    platz: 3,
    isin: "IE00B296QM64",
    name: "iShares MSCI USA Islamic",
    anbieter: "iShares",
    spendeBeleg: SPENDE_BELEG_ISHARES,
    logo: "ishares",
    amBestenFuer: "einen Fokus auf die USA",
    groesseMio: 609,
    positionen: 140,
    rendite1J: "+28,67 %",
    rendite3J: "+69,45 %",
    rendite5J: "+89,56 %",
    sparplanBei: ["Smartbroker+", "flatex", "1822direkt", "Finanzen invest", "finvesto", "tradegate.direct", "Scalable PRIME+", "GLS Bank"],
    absaetze: [
      "Er kauft nur Firmen aus den USA, geprüft nach denselben Regeln und vom selben Gremium bei iShares wie Platz 1.",
      "Seit Dezember 2007 am Markt, 609 Mio. € groß. Er kostet 0,30 % im Jahr, also 30 € bei 10.000 €.",
      "Einen Sparplan bieten {sparplan} Depots, kaufen kannst du ihn bei {kaufbar}. Er schüttet aus, das Geld legst du selbst wieder an.",
      "Alles steckt in einem Land. Läuft es in den USA schlecht, trifft es den ganzen Fonds.",
    ],
    passt: "du gezielt auf die USA setzen willst",
    dafuer: ["Gremium mit Fatwa wie Platz 1.", "Sparplan bei {sparplan} Depots."],
    dagegen: ["Nur ein Land.", "Er schüttet aus."],
    geprueftText: PANEL_WIE_PLATZ_1,
  },
  {
    platz: 4,
    isin: "IE00B27YCP72",
    name: "iShares MSCI Emerging Markets Islamic",
    anbieter: "iShares",
    spendeBeleg: SPENDE_BELEG_ISHARES,
    logo: "ishares",
    amBestenFuer: "Schwellenländer als Beimischung",
    groesseMio: 700,
    positionen: 398,
    rendite1J: "+40,88 %",
    rendite3J: "+94,87 %",
    rendite5J: "+68,76 %",
    sparplanBei: ["Smartbroker+", "flatex", "1822direkt", "Consorsbank", "Finanzen invest", "finvesto", "tradegate.direct", "Scalable PRIME+", "GLS Bank"],
    absaetze: [
      "Er kauft Firmen aus Schwellenländern wie China und Indien, die in Platz 1 fehlen, geprüft vom selben Gremium bei iShares wie Platz 1.",
      "Die Schwankung ist groß. 2024 lag er bei minus 2,06 %, 2025 bei plus 32,08 %. Darum steht er hier als Beimischung neben einem Welt-ETF, nicht als einziger ETF.",
      "Seit Dezember 2007 am Markt, 700 Mio. € groß. Er kostet 0,35 % im Jahr, also 35 € bei 10.000 €. Einen Sparplan bieten {sparplan} Depots, kaufen kannst du ihn bei {kaufbar}.",
      "Er schüttet aus, und allein deckt er nur einen Teil der Welt ab.",
    ],
    passt: "du neben Platz 1 einen kleinen Teil Schwellenländer willst",
    dafuer: ["Gremium mit Fatwa wie Platz 1.", "Sparplan bei {sparplan} Depots."],
    dagegen: ["Starke Schwankung, 2024 im Minus.", "Etwas teurer als Platz 1."],
    geprueftText: PANEL_WIE_PLATZ_1,
  },
  {
    platz: 5,
    isin: "IE000X9FTI22",
    name: "HSBC MSCI World Islamic Screened",
    anbieter: "HSBC",
    logo: "hsbc",
    amBestenFuer: "eine Einmalanlage ohne Ausschüttung",
    groesseMio: 182,
    positionen: 324,
    rendite1J: "+24,51 %",
    rendite3J: "+69,04 %",
    rendite5J: null,
    sparplanBei: [],
    absaetze: [
      "Er kauft wie Platz 1 Firmen aus Industrieländern nach islamischen Regeln und kostet genauso 0,30 % im Jahr, also 30 € bei 10.000 €.",
      "Anders als Platz 1 schüttet er nicht aus, Gewinne bleiben im Fonds. Ein Shariah-Ausschuss bei HSBC prüft den Fonds selbst.",
      "Seit November 2022 am Markt, 182 Mio. € groß, kaufbar bei {kaufbar} Depots.",
    ],
    passt: "du einmal anlegst und nichts ausgeschüttet haben willst",
    dafuer: ["Gewinne bleiben im Fonds.", "Shariah-Ausschuss prüft den Fonds selbst."],
    dagegen: ["Nur als Einmalkauf, nicht als Sparplan."],
    geprueftText: AUSSCHUSS_HSBC,
    pruefLink: "https://www.assetmanagement.hsbc.co.uk/api/v1/download/document/ie000x9fti22/gb/en/factsheet",
  },
  {
    platz: 6,
    isin: "IE000LFC57H7",
    name: "Invesco MSCI ACWI Islamic",
    anbieter: "Invesco",
    logo: "invesco",
    amBestenFuer: "Welt und Schwellenländer in einem ETF",
    groesseMio: 129,
    positionen: 463,
    rendite1J: null,
    rendite3J: null,
    rendite5J: null,
    seitAuflage: "+17,62 %",
    sparplanBei: ["Scalable PRIME+"],
    absaetze: [
      "ACWI heißt All Country World, also die ganze Welt. Der ETF nimmt Industrie- und Schwellenländer zusammen, du brauchst keinen zweiten ETF dafür.",
      "Er ist der jüngste der Liste, aufgelegt im Februar 2026. Seitdem steht er bei plus 17,62 %, für 1, 3 oder 5 Jahre gibt es noch keine Zahlen.",
      "Er kostet 0,35 % im Jahr, also 35 € bei 10.000 €, und schüttet nicht aus. Zertifiziert ist die Firmenliste, der er folgt, nicht der Fonds selbst.",
      "Kaufen kannst du ihn bei {kaufbar} Depots.",
    ],
    passt: "du die ganze Welt in einem ETF willst und mit wenig Geschichte leben kannst",
    dafuer: ["Industrie- und Schwellenländer in einem ETF.", "Gewinne bleiben im Fonds."],
    dagegen: ["Sehr jung, kaum Zahlen."],
    geprueftText: NUR_INDEX_MSCI,
  },
  {
    platz: 7,
    isin: "IE00BMYMHS24",
    name: "HANetf Saturna Al-Kawthar Global Focused Equity",
    kurz: "Saturna Al-Kawthar",
    anbieter: "HANetf",
    logo: "hanetf",
    amBestenFuer: "aktive Auswahl statt Index",
    groesseMio: 19,
    positionen: 39,
    rendite1J: "+8,13 %",
    rendite3J: "+57,27 %",
    rendite5J: "+39,89 %",
    sparplanBei: ["flatex", "1822direkt", "comdirect", "Finanzen invest", "tradegate.direct", "Scalable PRIME+", "comdirect Pure", "Targobank"],
    absaetze: [
      "Dieser ETF ist aktiv. Ein Fondsmanagement wählt die Firmen selbst aus, statt einem Index zu folgen.",
      "Das hat seinen Preis: 0,75 % im Jahr, also 75 € bei 10.000 €. Mit 19 Mio. € ist er außerdem der kleinste Fonds der Liste.",
      "Am Markt seit September 2020, sein Shariah-Zertifikat gilt für 2025. Einen Sparplan bieten {sparplan} Depots, kaufen kannst du ihn bei {kaufbar}.",
    ],
    passt: "du einem Fondsmanagement mehr vertraust als einem Index",
    dafuer: ["Frisches Zertifikat für 2025.", "Sparplan bei {sparplan} Depots."],
    dagegen: ["Höchste Kosten der Liste.", "Kleinster Fonds der Liste."],
    geprueftText:
      "Das Shariah Supervisory Board von Amanie Advisors hat den Fonds für das Geschäftsjahr 2025 geprüft. Das unterschriebene Zertifikat ist vom 22.05.2026.",
  },
  {
    platz: 8,
    isin: "IE000929U2U9",
    name: "iShares USD Sukuk",
    anbieter: "iShares",
    spendeBeleg: SPENDE_BELEG_ISHARES,
    logo: "ishares",
    amBestenFuer: "einen Teil ohne Aktien",
    groesseMio: 160,
    positionen: 223,
    rendite1J: "+1,62 %",
    rendite3J: null,
    rendite5J: null,
    sparplanBei: ["Scalable", "Finanzen invest", "tradegate.direct", "Scalable PRIME+"],
    absaetze: [
      "Sukuk sind das islamische Gegenstück zu Anleihen. Statt Zinsen bekommst du einen Anteil an Erträgen aus echten Werten.",
      "Der ETF kauft in US-Dollar. Darum schwankt sein Wert in Euro mit dem Dollarkurs, 2025 lag er bei minus 5,04 %.",
      "Ein eigenes Sukuk-Gremium bei iShares prüft ihn. Er schüttet jedes Quartal aus.",
      "Seit Januar 2024 am Markt, 160 Mio. € groß. Er kostet 0,40 % im Jahr, also 40 € bei 10.000 €. Einen Sparplan bieten {sparplan} Depots, kaufen kannst du ihn bei {kaufbar}.",
    ],
    passt: "ein Teil deines Geldes nicht in Aktien liegen soll",
    dafuer: ["Eigenes Sukuk-Gremium mit Fatwa.", "Zahlt dir jedes Quartal Erträge aus."],
    dagegen: ["Der Dollarkurs schwankt mit.", "Teurer als Platz 1."],
    geprueftText:
      "Laut Verkaufsprospekt von iShares II plc hat dieser Fonds ein eigenes Sukuk Fund Panel, besetzt mit dem Shariah-Board von Amanie Advisors. Es hat eine Fatwa erteilt und soll jedes Jahr ein Zertifikat ausstellen.",
  },
];

/** Daten aus der Datenbank je Eintrag: Kosten, Auflage, Beleg, Adresse der Anlage-Seite. */
export const anlageVon = (isin: string) => {
  const a = halalAnlagen.find((x) => x.isin === isin);
  if (!a) throw new Error(`Anlage ${isin} fehlt in halalAnlagen`);
  return a;
};

/**
 * SEO117 Runde 6 (Prüfung Runde 5 B, offener Punkt): Für Scalable Capital ist der Sparplan bei den meisten ETFs nur für den Tarif PRIME+ belegt
 * (Eintrag „Scalable PRIME+“ in `sparplanBei`), die Tabellen zählen ihn als Scalable Capital. Wer FREE nutzt, soll das sehen. PRIME+ kostet 4,99 € im Monat
 * (TARIF_MARKEN in vergleichKorrekturenDaten.ts, de.scalable.capital/prime-plus-broker). Der Satz steht nur, solange ein ETF der Liste den Sparplan nur bei PRIME+ hat.
 */
export const scalableNurPrimeSatz = (liste: EtfEintrag[]): string | null =>
  liste.some((e) => e.sparplanBei.includes("Scalable PRIME+") && !e.sparplanBei.includes("Scalable"))
    ? "Bei Scalable Capital steht der Sparplan auf diese ETFs in unserer Quelle nur für PRIME+, den Tarif für 4,99 € im Monat. Für den kostenlosen FREE Broker haben wir ihn noch nicht je ETF gefunden."
    : null;

/** Sparplan-Depots ohne Doppelzählung: Scalable PRIME+ ist ein Tarif von Scalable und zählt nur, wenn Scalable selbst fehlt. */
export const sparplanDepots = (e: EtfEintrag) =>
  e.sparplanBei.includes("Scalable") ? e.sparplanBei.filter((s) => s !== "Scalable PRIME+") : e.sparplanBei;

/** Sparplan-Zahl: Liste plus „und n weitere“. */
export const sparplanAnzahl = (e: EtfEintrag) =>
  sparplanDepots(e).reduce((n, s) => {
    const weitere = /^und (\d+) weitere$/.exec(s);
    return n + (weitere ? Number(weitere[1]) : 1);
  }, 0);

/**
 * Auf wie viele ETFs der Liste ein Depot einen Sparplan hat, oder null, wenn noch nicht nachgesehen. Scalable PRIME+ zählt
 * als Scalable (Elias SEO42: „Nur Scalable Prime und sowas. Das macht alles gar keinen Sinn“). Traders Place: Elias hat im
 * eigenen Depot nachgesehen, „Sparplan ist drin“ (SEO31, 02.11.2026), 6 der 8.
 */
export const sparplanAuf = (anbieter: string): number | null => {
  const n =
    anbieter === "Traders Place"
      ? 6
      : anbieter === "Scalable Capital"
        ? etfListe.filter((e) => e.sparplanBei.some((x) => x.startsWith("Scalable"))).length
        : etfListe.filter((e) => e.sparplanBei.includes(anbieter)).length;
  return n === 0 ? null : n;
};

/** Bei wie vielen Depots die Anlage laut Eigenbeleg kaufbar ist. */
/** Tarife einer App zählen als ein Depot (Bux Basic, Plus, Prime gehören zu Bux; Beleg gilt für BUX insgesamt). */
const depotName = (anbieter: string) => (anbieter.startsWith("Bux") ? "Bux" : anbieter);

export const kaufbarBei = (isin: string) => [
  ...new Set((ANLAGEN_KAUFBAR[isin]?.kaufbar ?? []).map((k) => depotName(k.anbieter))),
];

/** Wie viele ETFs der Liste ein Anbieter führt (Name wie in ANLAGEN_KAUFBAR). `liste` ist optional (siehe `etfsMitSpendeBeleg`). */
export const etfsBei = (anbieter: string, liste: EtfEintrag[] = etfListe) => liste.filter((e) => kaufbarBei(e.isin).includes(anbieter)).length;

/** Alle Depots, bei denen für mindestens einen ETF der Liste nachgesehen wurde. `liste` ist optional (siehe `etfsMitSpendeBeleg`). */
export const gepruefteDepots = (liste: EtfEintrag[] = etfListe) => {
  const alle = new Set<string>();
  for (const e of liste) {
    const k = ANLAGEN_KAUFBAR[e.isin];
    k?.kaufbar.forEach((x) => alle.add(depotName(x.anbieter)));
    k?.nichtImAngebot.forEach((x) => alle.add(depotName(x)));
  }
  return alle.size;
};

/** Setzt {kaufbar} und {sparplan} in einem Text ein. */
const zahlenEinsetzen = (text: string, e: EtfEintrag) =>
  text.replace("{kaufbar}", String(kaufbarBei(e.isin).length)).replace("{sparplan}", String(sparplanAnzahl(e)));

/** Die Liste mit eingesetzten Zahlen. Nur hier entstehen die Zahlen im Text, nie von Hand. */
export const etfListe: EtfEintrag[] = ETF_ROH.map((e) => ({
  ...e,
  absaetze: e.absaetze.map((t) => zahlenEinsetzen(t, e)),
  dafuer: e.dafuer.map((t) => zahlenEinsetzen(t, e)),
  dagegen: e.dagegen.map((t) => zahlenEinsetzen(t, e)),
}));

export const kaufbarStand = () => ANLAGEN_KAUFBAR[etfListe[0].isin]?.stand ?? "";

export const anker = (e: EtfEintrag) => anlageVon(e.isin).slug;
