import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { depotAnzahl, depotOhneZinsen, depotReihe } from "@/data/depotRatgeber";
import { halalAnlagen } from "@/data/halalAnlagen";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";
import { DepotBruecke } from "@/pages/blog/GiroBruecke";

const QUELLEN_LISTE = quellenVon("vermoegenswirksame-leistungen-halal");

/**
 * /blog/vermoegenswirksame-leistungen-halal, neu am 14.12.2026 (GS2 Nr. 7, Gameplan Vault data/seo/seo119/GAMEPLAN-NAECHSTE-WOCHE.md Abschnitt 3 Nr. 7). Hauptwort ist die gemessene
 * Muslim-Variante „vermögenswirksame leistungen halal“ (Ahrefs DE 14.12.2026: 0 bis 10 Suchen; Google-Familie „vermögenswirksame leistungen halal oder haram“,
 * „bausparvertrag haram“). Die großen Allgemeinwörter stehen nur als Nebenwörter: „vermögenswirksame leistungen“ 37.000, „vermögenswirksame leistungen wo anlegen“ 900
 * (KD 7), „vermögenswirksame leistungen etf“ 2.500, „vl sparen“ 3.100 (Elias SEO118-06, fünftes Mal). Quelle der Zahlen: Vault data/seo/gs2-ergebnis/ahrefs/kw-vermoegenswirksame-leistungen.md.
 *
 * Gesetzeslage: Fünftes Vermögensbildungsgesetz, Wortlaut im Amtlichen Lohnsteuer-Handbuch 2026 des Bundesfinanzministeriums, Anhang 30 I
 * (§ 2 Anlagearten und 60 Prozent Aktien, § 4 Sparvertrag mit sechs Jahren Einzahlung und sieben Jahren Sperrfrist, § 10 und § 11 Vereinbarung und Verlangen des Arbeitnehmers,
 * § 13 Arbeitnehmer-Sparzulage mit 20 Prozent bis 400 Euro und Einkommensgrenze 40.000 Euro, § 14 Antrag beim Finanzamt). Gelesen am 14.12.2026.
 *
 * Halal nur zugeschrieben, nie als eigenes Urteil: Zins nennt der Koran in Sure 2, Vers 275 verboten (Quelle wie /blog/zinsen-im-islam). Dass Bausparvertrag und Banksparplan
 * Zinsen tragen, steht auf den Seiten der Anbieter (Wüstenrot, comdirect). Welche Halal ETFs und Fonds bei finvesto (FNZ Bank) VL-fähig sind, zeigen die Fondsdaten je ISIN im
 * Portal der FNZ Bank (portal.fnz.de/finvesto-md/p/Fonds/<ISIN>, Feld „VL-fähig“, gelesen 14.12.2026): von den 12 Halal ETFs und Fonds der Liste nur der Comgest Growth Europe S.
 *
 * Anbieter: nur Depots aus unserem Depot-Vergleich; jede Zeile der Tabelle hat die Seite des Anbieters. „Nein“ steht nur, wo der Anbieter es schreibt (Smartbroker+, Scalable
 * Capital, Consorsbank). Bei S Broker, flatex, Traders Place, Trade Republic und tradegate.direct steht auf den gelesenen Seiten nichts zu VL: „keine Angabe“, nie ein Nein.
 * Das VL-Extra in `src/data/vlAngebot.ts` (0,5 Punkte, Elias SEO115-16) bleibt leer: Die Belege liegen als Vorschlag im Vault (data/seo/gs2-ergebnis/vl-belege.md).
 *
 * Nichts, was Haram voraussetzt: Der Bausparvertrag wird erklärt, nicht empfohlen. Hourani steht nicht auf der Seite.
 */

const PFAD = "/blog/vermoegenswirksame-leistungen-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const GIRO = "/vergleich/girokonto";
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "14.12.2026", iso: "2026-12-14T09:00:00+01:00" };
const AKTUALISIERT = { text: "14.12.2026", iso: "2026-12-14T09:00:00+01:00" };
const ABRUF = "14.12.2026";
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Keine Steuerberatung, keine Fatwa.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Adressen der Anbieter und Quellen, im Text und in der Tabelle verlinkt. */
export const KORAN_ZINS = "https://quran.com/2/275";
export const BMF_VERMBG = "https://ao.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-30/I/anhang-30-I.html";
export const WUESTENROT = "https://www.wuestenrot.de/bausparen/bausparvertrag-erklaert";
export const COMDIRECT_VL = "https://magazin.comdirect.de/finanzwissen/anlegen-und-investieren/was-sind-vermoegenswirksame-leistungen";
export const FINVESTO_VL = "https://www.finvesto.de/sparen-anlegen/vermoegenswirksame-leistungen/";
export const FINVESTO_VL_FONDS = "https://www.finvesto.de/fonds-etfs/fonds-vl/";
export const FNZ_COMGEST = "https://portal.fnz.de/finvesto-md/p/Fonds/IE00B4ZJ4634";
export const BBBANK_VL = "https://www.bbbank.de/privatkunden/geldanlage/regelmaessig-ansparen/vermoegenswirksame-leistung.html";
export const COMMERZBANK_VL = "https://www.commerzbank.de/privatkunden/sparen-anlegen/vermoegenswirksame-leistungen/";
export const SMARTBROKER_FAQ = "https://www.smartbrokerplus.de/de-de/";
export const SCALABLE_VL = "https://help.scalable.capital/sparplan-78cce1af/kann-ich-f%C3%BCr-einen-sparplan-auch-verm%C3%B6genswirksame-leist-96608bfc";
export const CONSORS_VL = "https://www.consorsbank.de/web/Wissen/FAQ/wertpapierhandel/Vermoegenswirksame-Leistungen-Consorsbank";

/** Gesetz (§ 13 Absatz 1 und 2 des Fünften Vermögensbildungsgesetzes, Lohnsteuer-Handbuch 2026): Zulage und Einkommensgrenzen. */
export const ZULAGE = { prozent: 20, grenze: 400, einkommen: 40000, einkommenPaar: 80000 } as const;
export const ZULAGE_HOECHSTENS = (ZULAGE.prozent / 100) * ZULAGE.grenze;
/** Zulage beim Bausparvertrag (§ 13 Absatz 2: 9 Prozent auf bis zu 470 Euro), nur für die Tabelle der drei Wege. */
export const ZULAGE_BAU = { prozent: 9, grenze: 470 } as const;
export const ZULAGE_BAU_HOECHSTENS = String(((ZULAGE_BAU.prozent / 100) * ZULAGE_BAU.grenze).toFixed(2)).replace(".", ",");
/** Sperrfrist und Einzahlungszeit (§ 4 Absatz 1 und 2). */
export const SPERRFRIST_JAHRE = 7;
export const EINZAHLUNG_JAHRE = 6;
/** Arbeitgeber zahlen meist zwischen 6,65 und 40 Euro im Monat (Seite von finvesto: „zwischen 6,65 Euro und 40 Euro monatlich“, bis zu 480 Euro im Jahr); das Gesetz kennt keine Obergrenze. */
export const VL_MIN_TEXT = "6,65";
export const VL_MONAT = 40;
export const VL_JAHR = VL_MONAT * 12;
export const VERBRAUCHERZENTRALE = "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf";
export const GESETZ_VERMBG_PARAGRAF2 = "https://ao.bundesfinanzministerium.de/lsth/2026/B-Anhaenge/Anhang-30/I/anhang-30-I.html";

/* ------------------------------------------------------------------ */
/* Halal ETFs und Fonds bei finvesto (FNZ Bank), gelesen am 14.12.2026  */
/* ------------------------------------------------------------------ */

/**
 * Feld „VL-fähig“ der Fondsdaten je ISIN im Portal der FNZ Bank für finvesto (https://portal.fnz.de/finvesto-md/p/Fonds/<ISIN>, gelesen am 14.12.2026). Alle zwölf Halal ETFs und
 * Fonds (Aktien) aus unserer Liste von /halal-anlagen; „VL-zulagenberechtigt“ steht bei allen gleich wie „VL-fähig“.
 */
export const FNZ_VL_FAEHIG: Readonly<Record<string, boolean>> = {
  IE00B27YCN58: false, // iShares MSCI World Islamic
  IE000UOXRAM8: false, // Invesco Dow Jones Islamic Global Developed Markets
  IE00B296QM64: false, // iShares MSCI USA Islamic
  IE00B27YCP72: false, // iShares MSCI Emerging Markets Islamic
  IE000X9FTI22: false, // HSBC MSCI World Islamic Screened
  IE000LFC57H7: false, // Invesco MSCI ACWI Islamic
  IE00BMYMHS24: false, // HANetf Saturna Al-Kawthar Global Focused Equity
  IE000I5NV504: false, // HSBC MSCI USA Islamic Screened
  IE000AGFZM58: false, // HSBC MSCI Europe Islamic Screened
  IE0009BC6K22: false, // HSBC MSCI Emerging Markets Islamic Screened Capped
  LU2458330086: false, // Franklin Shariah Technology Fund
  IE00B4ZJ4634: true, // Comgest Growth Europe S
};
const AKTIEN = halalAnlagen.filter((a) => a.kategorie === "aktien");
const FAEHIG = AKTIEN.filter((a) => FNZ_VL_FAEHIG[a.isin]);
const NICHT_FAEHIG = AKTIEN.filter((a) => FNZ_VL_FAEHIG[a.isin] === false);
const COMGEST = halalAnlagen.find((a) => a.isin === "IE00B4ZJ4634")!;
const COMGEST_PFAD = `/halal-anlagen/${COMGEST.slug}`;
/** Verkaufsprospekt von Comgest Growth plc auf der Seite des Anbieters (derselbe Link wie auf /halal-anlagen/<Comgest>). */
export const COMGEST_PROSPEKT = COMGEST.zertifikatLink!;

/* ------------------------------------------------------------------ */
/* Daten aus dem Depot-Vergleich                                       */
/* ------------------------------------------------------------------ */

/** Bester Platz eines Depots des Hauses im Depot-Vergleich (die Seite des Anbieters nennt das Produkt nicht gleich wie unser Vergleich). */
const platzVon = (haus: string) => depotReihe.findIndex((x) => x.haus === haus) + 1;
const depotVon = (haus: string): RohAnbieter => {
  const a = depotReihe.find((x) => x.haus === haus);
  if (!a) throw new Error(`Depot fehlt im Vergleich: ${haus}`);
  return a;
};
const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const FINVESTO = depotVon("finvesto");
const COMDIRECT = depotVon("comdirect");

type VlZeile = {
  haus: string;
  /** Antwort der Anbieterseite auf VL */
  vl: React.ReactNode;
  /** Halal ETFs und Fonds für VL */
  halal: React.ReactNode;
};

const Extern = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/**
 * Depots, die hier ohne Partnerlink stehen. comdirect (financeAds, Janneke Aslander, 16.12.2026): „keine Empfehlung konkreter Fonds, ETFs oder
 * Einzeltitel in Content mit comdirect-Link oder comdirect-Bezug“. Dieser Beitrag nennt den Comgest Growth Europe S, also kein vergüteter
 * comdirect-Link hier (LG3g, 22.12.2026). Die Zeile bleibt, sie führt wie jedes Depot ohne Link auf den Depot-Vergleich.
 */
export const OHNE_PARTNERLINK = new Set(["comdirect"]);

const NameLink = ({ a }: { a: RohAnbieter }) =>
  a.link && !OHNE_PARTNERLINK.has(a.haus ?? "") ? (
    <Base44Link href={a.link} partner>
      {a.name}*
    </Base44Link>
  ) : (
    <Base44Link href={DEPOT}>{a.name}</Base44Link>
  );

const KEINE_ANGABE = "Keine Angabe";

/** Die Depots aus unserem Vergleich, zu denen die Seite des Anbieters etwas zu VL sagt. */
const ZEILEN: VlZeile[] = [
  { haus: "smartbroker", vl: <>„SMARTBROKER+ bietet keine VL-fähigen Produkte an.“ (<Extern href={SMARTBROKER_FAQ}>Seite des Anbieters</Extern>)</>, halal: "Entfällt" },
  {
    haus: "scalable",
    vl: <>„Vermögenswirksame Leistungen können nicht über Scalable Capital investiert werden.“ (<Extern href={SCALABLE_VL}>Seite des Anbieters</Extern>)</>,
    halal: "Entfällt",
  },
  {
    haus: "consorsbank",
    vl: <>„Nein, derzeit können Sie bei uns keine Vermögenswirksamen Leistungen anlegen.“ (<Extern href={CONSORS_VL}>Seite des Anbieters</Extern>)</>,
    halal: "Entfällt",
  },
  {
    haus: "bbbank",
    vl: <>VL-Depot bei Union Investment, mit Fonds von Union Investment (<Extern href={BBBANK_VL}>Seite des Anbieters</Extern>)</>,
    halal: KEINE_ANGABE,
  },
  {
    haus: "comdirect",
    vl: <>VL-FondsDepot mit mehr als 1.000 Fonds und 500 ETFs zum VL-Sparen (<Extern href={COMDIRECT_VL}>Seite des Anbieters</Extern>)</>,
    halal: KEINE_ANGABE,
  },
  {
    haus: "finvesto",
    vl: <>VL-Fondssparplan im finvesto Depot für 12 € im Jahr, über 2.500 VL-fähige Fonds und ETFs (<Extern href={FINVESTO_VL}>Seite des Anbieters</Extern>)</>,
    halal: (
      <>
        {FAEHIG.length} von {AKTIEN.length}: <TL to={COMGEST_PFAD}>Comgest Growth Europe S</TL> (<Extern href={FNZ_COMGEST}>Fondsdaten der FNZ Bank</Extern>)
      </>
    ),
  },
  {
    haus: "commerzbank",
    vl: <>VL-Sparplan mit Wertpapier-Sparplänen, bis zu 40 € im Monat (<Extern href={COMMERZBANK_VL}>Seite des Anbieters</Extern>)</>,
    halal: KEINE_ANGABE,
  },
];
const ZEILEN_NACH_PLATZ = [...ZEILEN].sort((a, b) => platzVon(a.haus) - platzVon(b.haus));

/** Depots aus unserem Vergleich, auf deren Seiten nichts zu VL steht (gelesen am 14.12.2026). */
const OHNE_ANGABE = ["sbroker", "flatex", "traders-place", "trade-republic", "tradegate-direct"].map((h) => depotVon(h).name);
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test vermoegenswirksameLeistungenHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** jede der zwölf Halal-Anlagen der Kategorie Aktien hat einen Eintrag aus dem Portal der FNZ Bank */
  alleAktienGelesen: AKTIEN.length === 12 && AKTIEN.every((a) => a.isin in FNZ_VL_FAEHIG) && Object.keys(FNZ_VL_FAEHIG).length === AKTIEN.length,
  /** nur der Comgest Growth Europe S ist VL-fähig, alle anderen nicht */
  nurComgestFaehig: FAEHIG.length === 1 && FAEHIG[0].isin === "IE00B4ZJ4634" && NICHT_FAEHIG.length === AKTIEN.length - 1,
  /** der Comgest-Fonds ist aktiv und kein ETF, mit Kosten im Jahr */
  comgestAktiv: COMGEST.bauart === "aktiv" && Boolean(COMGEST.kostenLabel),
  /** Platz 1 des Depot-Vergleichs hat einen Partnerlink (Ziel des Schlusses) */
  platzEinsMitLink: Boolean(NR_EINS.link),
  /** Platz 1 nimmt nach dem Stand der gelesenen Seiten keine VL an: er steht nicht in der Tabelle, sondern in der Zeile „keine Angabe“ */
  platzEinsOhneAngabe: OHNE_ANGABE.includes(NR_EINS.name),
  /** comdirect und finvesto stehen im Depot-Vergleich */
  vlDepotsImVergleich: Boolean(FINVESTO) && Boolean(COMDIRECT),
  /** die Zulage: 20 Prozent von höchstens 400 Euro sind 80 Euro */
  zulageRechnung: ZULAGE_HOECHSTENS === 80,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 und Title beginnen mit der Adresse (S-TITEL-ADRESSE), Jahr darin, unter 60 Zeichen. */
export const TITEL = "Vermögenswirksame Leistungen halal 2026: Depots und Zulage";
export const TITLE_TAG = TITEL;
export const META =
  "Vermögenswirksame Leistungen halal: Bausparvertrag und Banksparplan tragen Zinsen. Sieh, welche Depots VL annehmen und ob Halal ETFs dafür freigegeben sind.";

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-sind-vermoegenswirksame-leistungen", text: "Was sind vermögenswirksame Leistungen?" },
  bauspar: { id: "ist-ein-bausparvertrag-haram", text: "Ist ein Bausparvertrag haram?" },
  bank: { id: "ist-ein-banksparplan-mit-vl-halal", text: "Ist ein Banksparplan mit VL halal?" },
  fonds: { id: "welcher-vl-weg-geht-ohne-zinsen", text: "Welcher VL-Weg geht ohne Zinsen?" },
  depots: { id: "welche-depots-nehmen-vl-an", text: "Welche Depots nehmen VL an?" },
  zulage: { id: "wie-viel-arbeitnehmersparzulage-bekommst-du", text: "Wie viel Arbeitnehmersparzulage bekommst du?" },
  antrag: { id: "wie-legst-du-vl-an", text: "Wie legst du VL an?" },
  fazit: { id: "was-bleibt-fuer-deine-vl", text: "Was bleibt für deine VL?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu vermögenswirksamen Leistungen" },
};

const INHALT: InhaltEintrag[] = Object.values(H).map((h) => ({ id: h.id, titel: h.text }));

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  {
    frage: "Sind vermögenswirksame Leistungen halal?",
    antwort: [
      "VL sind Geld deines Arbeitgebers. Ob es halal ist, hängt an dem Vertrag, in den es fließt.",
      "Bausparvertrag und Banksparplan tragen Zinsen, der Fondssparplan ist ein Sparvertrag über Wertpapiere.",
    ],
  },
  {
    frage: "Wo kann ich vermögenswirksame Leistungen anlegen?",
    antwort: [
      "In einem Fondssparplan bei einem Anbieter, der VL annimmt. In unserem Vergleich schreiben das finvesto, comdirect, BBBank und Commerzbank auf ihren Seiten.",
      "Smartbroker+, Scalable Capital und Consorsbank schreiben, dass VL dort nicht möglich sind.",
    ],
  },
  {
    frage: "Kann ich mit VL einen Halal ETF besparen?",
    antwort: [
      `Nur wenn der Anbieter den ETF für VL freigibt. Bei finvesto ist ${FAEHIG.length} von ${AKTIEN.length} Halal ETFs und Fonds aus unserer Liste VL-fähig, der Comgest Growth Europe S.`,
      "Die Islamic ETFs kaufst du im normalen ETF-Sparplan, neben deinem VL-Vertrag.",
    ],
  },
  {
    frage: "Muss mein Arbeitgeber vermögenswirksame Leistungen zahlen?",
    antwort: [
      "Das regeln Tarifvertrag, Arbeitsvertrag oder Betriebsvereinbarung, so § 10 des Vermögensbildungsgesetzes.",
      "Teile deines Gehalts muss er auf dein schriftliches Verlangen anlegen, ab 13 € im Monat (§ 11).",
    ],
  },
  {
    frage: "Sind vermögenswirksame Leistungen steuerfrei?",
    antwort: [
      "Nein. Die VL selbst sind steuer- und sozialversicherungspflichtiger Lohn, so § 2 Abs. 6 des Vermögensbildungsgesetzes.",
      "Steuerfrei ist nur die Arbeitnehmersparzulage, sie gilt nicht als steuerpflichtige Einnahme, so § 13 des Vermögensbildungsgesetzes.",
    ],
  },
  {
    frage: "Was passiert nach sieben Jahren?",
    antwort: [
      `Die Sperrfrist von ${SPERRFRIST_JAHRE} Jahren endet, und du kannst dir das Angesparte auszahlen lassen. Bei finvesto zahlt dein Arbeitgeber ${EINZAHLUNG_JAHRE} Jahre ein, nach höchstens einem Jahr Ruhezeit kannst du dir das Geld auszahlen lassen oder weiter Vermögen aufbauen.`,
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
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Depot", "Vermögenswirksame Leistungen", "Riba"],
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

/* ------------------------------------------------------------------ */
/* Schluss                                                             */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `Dein erstes Halal-Depot neben dem VL-Vertrag, ohne Zinsen aufs Guthaben: mein Platz 1 unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const VermoegenswirksameLeistungenHalal = () => (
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
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09: erst der Pain Point, dann „Hier siehst du …“), danach die Antwort mit dem Hauptwort. Kein Halal-Urteil: Zinsen mit Quelle, Zulassung aus den Daten der Anbieter. */}
        <p data-hook="">
          Viele Muslime bekommen vermögenswirksame Leistungen vom Arbeitgeber und fragen sich, ob der Bausparvertrag dafür in Ordnung ist. Hier siehst du, welcher Weg ohne Zinsen geht.
        </p>
        <p data-antwort-zuerst="">
          Ob vermögenswirksame Leistungen halal sind, hängt am Vertrag: Bausparvertrag und Banksparplan tragen Zinsen, der Fondssparplan kauft Fondsanteile. Bei {FINVESTO.name} ist {FAEHIG.length} von{" "}
          {AKTIEN.length} Halal ETFs und Fonds aus unserer Liste dafür freigegeben.
        </p>
        <p>
          Welche Depots VL annehmen, steht unten. Alle {depotAnzahl} Depots mit Halal ETFs, Kosten und Zinsen siehst du im <TL to={DEPOT}>Halal Depot Vergleich</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul data-liste="kurz-gesagt">
            <li>
              <strong>VL:</strong> Dein Arbeitgeber zahlt meist zwischen {VL_MIN_TEXT} € und {VL_MONAT} € im Monat in einen Vertrag ein, den du wählst.
            </li>
            <li>
              <strong>Bausparvertrag:</strong> Die Bausparkasse nennt Guthabenzinsen und Darlehenszinsen. Zins nennt der Koran verboten.
            </li>
            <li>
              <strong>Banksparplan:</strong> Er läuft zu einem festen Zinssatz und bringt keine Zulage.
            </li>
            <li>
              <strong>Fondssparplan:</strong> Er kauft Fondsanteile, der Fonds braucht mindestens 60 % Aktien. Bei {FINVESTO.name} ist {FAEHIG.length} von {AKTIEN.length} Halal ETFs und Fonds VL-fähig.
            </li>
            <li>
              <strong>Zulage:</strong> Der Staat zahlt bis zu {ZULAGE_HOECHSTENS} € im Jahr dazu, bis {ZULAGE.einkommen.toLocaleString("de-DE")} € Einkommen.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Vermögenswirksame Leistungen, kurz VL, zahlt dein Arbeitgeber in einen Vertrag, den du wählst. Er überweist das Geld direkt an den Anbieter.</p>
          <p>
            Arbeitgeber zahlen meist zwischen {VL_MIN_TEXT} € und {VL_MONAT} € im Monat, das sind bis zu {VL_JAHR} € im Jahr. Wie viel dein Arbeitgeber zahlt, steht in Tarifvertrag,
            Arbeitsvertrag oder Betriebsvereinbarung.
          </p>
          <p>
            Du kannst auch verlangen, dass er Teile deines Gehalts so anlegt. Dafür gilt ein Mindestbetrag von 13 € im Monat, so steht es im{" "}
            <Extern href={BMF_VERMBG}>Vermögensbildungsgesetz</Extern>.
          </p>
          <p>Dir stehen drei Wege offen: der Bausparvertrag, der Banksparplan und der Fondssparplan.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="drei-wege">
          <RuhigeTabelle
            merkmalTitel="Weg"
            beschriftung="Die drei Wege für vermögenswirksame Leistungen mit der Frage, wo das Geld liegt, und der Arbeitnehmersparzulage"
            spalten={["Wo dein Geld liegt", "Arbeitnehmersparzulage"]}
            zeilen={[
              { schluessel: "bauspar", merkmal: "Bausparvertrag", werte: ["Bausparkasse, mit Guthabenzinsen und Darlehenszinsen", `${ZULAGE_BAU.prozent} % auf bis zu ${ZULAGE_BAU.grenze} €, höchstens ${ZULAGE_BAU_HOECHSTENS} €`] },
              { schluessel: "bank", merkmal: "Banksparplan", werte: ["Bank, zu einem festen Zinssatz", "Keine"] },
              { schluessel: "fonds", merkmal: "Fondssparplan", werte: ["Fondsanteile im Depot", `${ZULAGE.prozent} % auf bis zu ${ZULAGE.grenze} €, höchstens ${ZULAGE_HOECHSTENS} €`] },
            ]}
            quelle={`Zulage nach § 13 des Vermögensbildungsgesetzes (Lohnsteuer-Handbuch 2026), Zinsen nach den Seiten von Wüstenrot und comdirect, gelesen am ${ABRUF}.`}
          />
        </div>
      </section>

      <section>
        <H2 id={H.bauspar.id}>{H.bauspar.text}</H2>
        <Fliesstext>
          <p>
            Ein Bausparvertrag beruht auf Zinsen: In der Sparphase bekommst du Guthabenzinsen, später zahlst du Darlehenszinsen. Beides schreibt <Extern href={WUESTENROT}>Wüstenrot</Extern> auf
            seiner Seite.
          </p>
          <p>
            Zins nennt der Koran in <Extern href={KORAN_ZINS}>Sure 2, Vers 275</Extern> verboten. Mehr dazu liest du in{" "}
            <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
          <p>
            Die <Extern href={VERBRAUCHERZENTRALE}>Verbraucherzentrale Berlin</Extern> schreibt, dass alle islamischen Rechtsschulen das Zinsverbot anerkennen und dass es beim Sparen und bei der
            Kreditaufnahme gilt. Wir empfehlen den Bausparvertrag für deine VL nicht.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bank.id}>{H.bank.text}</H2>
        <Fliesstext>
          <p>
            Bei einem Banksparplan sparst du Monat für Monat zu einem festen Zinssatz, so beschreibt es <Extern href={COMDIRECT_VL}>comdirect</Extern>.
          </p>
          <p>comdirect schreibt, er sei die einzige Anlageform, die der Staat nicht bezuschusst. Du hast also Zinsen und keine Zulage.</p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.fonds.id}>{H.fonds.text}</H2>
        <Fliesstext>
          <p>
            Der Fondssparplan. Du kaufst jeden Monat Anteile an einem Fonds oder ETF. Das Gesetz nennt ihn einen Sparvertrag über Wertpapiere, so steht es im{" "}
            <Extern href={BMF_VERMBG}>Vermögensbildungsgesetz</Extern>.
          </p>
          <p>Der Fonds muss mindestens 60 Prozent Aktien enthalten. Dazu kommt die Freigabe beim Anbieter: Nicht jeder Fonds mit 60 Prozent Aktien ist dort für VL zugelassen.</p>
          <p>
            Bei {FINVESTO.name} zeigen die <Extern href={FNZ_COMGEST}>Fondsdaten der FNZ Bank</Extern> bei jedem Fonds das Feld „VL-fähig“. Bei {NICHT_FAEHIG.length} der {AKTIEN.length} Halal ETFs und
            Fonds aus unserer Liste steht dort Nein.
          </p>
          <p>
            Ja steht beim <TL to={COMGEST_PFAD}>Comgest Growth Europe S</TL>. Er ist ein aktiver Fonds, kein ETF, und kostet {COMGEST.kostenLabel} im Jahr.
          </p>
          <p>
            Sein <Extern href={COMGEST_PROSPEKT}>Verkaufsprospekt</Extern> nennt ihn Shariah Fund, ein Gremium von Amanie Advisors überwacht ihn. Ein Halal-Zertifikat haben wir nicht gefunden. Ob er
            für dich passt, klärst du mit deinem Gelehrten.
          </p>
          <p>
            Die iShares MSCI World Islamic und die anderen Islamic ETFs kaufst du im normalen ETF-Sparplan, neben dem VL-Vertrag. Welche es gibt, steht in{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.depots.id}>{H.depots.text}</H2>
        <Fliesstext>
          <p>Hier steht, was die Depots aus unserem Vergleich auf ihren Seiten zu VL schreiben, gelesen am {ABRUF}. Der Platz ist der beste Platz des Anbieters im Depot-Vergleich.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="vl-depots">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung={`${ZEILEN.length} Depots aus unserem Vergleich, mit Platz, der Antwort des Anbieters auf vermögenswirksame Leistungen und den Halal ETFs für VL`}
            spalten={["Platz", "VL beim Anbieter", "Halal ETFs für VL"]}
            zeilen={ZEILEN_NACH_PLATZ.map((z) => ({
              schluessel: z.haus,
              merkmal: <NameLink a={depotVon(z.haus)} />,
              werte: [`${platzVon(z.haus)} von ${depotAnzahl}`, z.vl, z.halal],
            }))}
            quelle={`Platz aus unserem Depot-Vergleich, Stand der Daten. Antworten von den Seiten der Anbieter, gelesen am ${ABRUF}. Halal ETFs für VL aus den Fondsdaten der FNZ Bank für finvesto.`}
          />
        </div>
        <Fliesstext>
          <p>
            Bei {reihe(OHNE_ANGABE)} nennen die gelesenen Seiten keine VL. Frag dort nach, bevor du einen Vertrag abgibst. Eine Angabe zu Halal ETFs für VL fehlt bei BBBank, comdirect und
            Commerzbank.
          </p>
        </Fliesstext>
      </section>

      {/* Brücke zum Depot (SEO118-09) mit dem Girokonto ohne Zinsen; kein Name von Platz 1 im Text, der Grund steht im Schluss. */}
      <DepotBruecke>
        <p>Arbeitgeber zahlen meist höchstens {VL_MONAT} € im Monat. Wer mehr in Halal ETFs spart, braucht dafür ein eigenes Depot neben dem VL-Vertrag.</p>
        <p>
          Zinsen stecken nicht nur im Bausparvertrag. Sie laufen oft auch auf dem Verrechnungskonto eines Depots und im Girokonto, auf das dein Gehalt kommt. Ein Girokonto ohne Zinsen findest du im{" "}
          <TL to={GIRO}>{ANKER_VERGLEICH[GIRO]}</TL>.
        </p>
        <p>
          {depotOhneZinsen} von {depotAnzahl} Depots nutzt du ohne Zinsen.
        </p>
      </DepotBruecke>

      <section>
        <H2 id={H.zulage.id}>{H.zulage.text}</H2>
        <Fliesstext>
          <p>
            Beim Fondssparplan zahlt der Staat {ZULAGE.prozent} % auf bis zu {ZULAGE.grenze} € im Jahr. Das sind höchstens {ZULAGE_HOECHSTENS} € Arbeitnehmersparzulage.
          </p>
          <p>
            Dein zu versteuerndes Einkommen darf {ZULAGE.einkommen.toLocaleString("de-DE")} € nicht übersteigen, bei Zusammenveranlagung {ZULAGE.einkommenPaar.toLocaleString("de-DE")} €. So steht es in § 13
            des <Extern href={BMF_VERMBG}>Vermögensbildungsgesetzes</Extern>.
          </p>
          <p>Die Zulage bekommst du nicht sofort. Du beantragst sie beim Finanzamt, gezahlt wird sie mit Ablauf der Sperrfrist.</p>
          <p>
            Die Sperrfrist beträgt {SPERRFRIST_JAHRE} Jahre, davon zahlst du {EINZAHLUNG_JAHRE} Jahre ein. Verfügst du früher über das Geld, entfällt die Zulage rückwirkend.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.antrag.id}>{H.antrag.text}</H2>
        <Fliesstext>
          <p>
            Du eröffnest den VL-Vertrag beim Anbieter und wählst den Fonds. Danach schickt er dir eine Bescheinigung mit den Zahlungsinformationen, die du an deinen Arbeitgeber gibst.
          </p>
          <p>
            Dein Arbeitgeber überweist monatlich auf den Vertrag. Bei <Extern href={FINVESTO_VL_FONDS}>{FINVESTO.name}</Extern> kostet das Depot mit VL-Vertrag 12 € im Jahr, dazu kommen Ausgabeaufschlag
            oder Transaktionsentgelt.
          </p>
          <p>Die Zulage beantragst du später mit deiner Steuererklärung. Frag deinen Arbeitgeber vorher, was er zu VL zahlt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>
            Bausparvertrag und Banksparplan tragen Zinsen. Der Fondssparplan geht ohne, bei {FINVESTO.name} mit dem Comgest Growth Europe S, den sein Prospekt Shariah Fund nennt. Ein Halal-Zertifikat
            haben wir nicht gefunden.
          </p>
          <p>Dazu zahlt der Staat beim Fondssparplan bis zu {ZULAGE_HOECHSTENS} € im Jahr.</p>
          <p>
            Alle {depotAnzahl} Depots nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export { PFAD };
export default VermoegenswirksameLeistungenHalal;
