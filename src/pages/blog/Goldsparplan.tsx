import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { normalerLink } from "@/lib/anbieterZiel";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE, euro } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Eintrag,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44SatzAufruf,
  Base44Schluss,
  Base44Seite,
  Base44Titelbild,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzahl } from "@/data/depotRatgeber";
import { kaufTabelleFuer, zinsWort } from "@/data/anlageKaufTabelle";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { EDELMETALL_WEGE } from "@/data/edelmetallVergleich";
import { EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import { halalAnlagen } from "@/data/halalAnlagen";
import { ROYAL_MINT, ROYAL_MINT_SPARPLAN } from "@/data/royalMint";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { zinsHinweis } from "@/data/zinsHinweise";
import { rangfolge } from "@/lib/rangfolge";
import { TITEL as TITEL_HALAL_GOLD } from "@/pages/wissen/HalalGoldKaufen";
import { TITEL as TITEL_HALAL_INVESTIEREN } from "./HalalInvestieren";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";
import { vornEdelmetalle } from "@/data/antwortZuerst";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { istFlatexDepot } from "@/data/flatexHinweise";
import { beitragName } from "@/data/wissenBeitraege";
import { kursFuerIsin, kursQuelle, kursStand } from "@/lib/kurse";

const QUELLEN_LISTE = quellenVon("goldsparplan");

/**
 * /blog/goldsparplan, neu am 06.12.2026 (SEO107 Nacht, Bau-Helfer N2, Zeile N02 der Bauliste, 05-system.md 3.1 Bestenliste, Vorbild HalalEtf.tsx und halal-gold-kaufen).
 * Hauptwort „goldsparplan“ (2.400 im Monat, KD 23), Nebenwörter „gold etc“ (4.400) und „gold etf“ (6.600) im Text. Elias SEO107-01: „Ja, kann man machen. Das ist Gold ETF Sparplan.“
 * und sein Ja, den Sparplan auf den Gold-ETC der Royal Mint zu zeigen. Money Page: /vergleich/edelmetalle. Abgrenzung: Die Fragen „Ist Gold haram?“ und der Kauf von physischem Gold
 * gehören /blog/halal-gold-kaufen, diese Seite dem Sparplan. Alle Zahlen stammen aus den Daten (halalAnlagen, anlagenKaufbar, brokerVergleich, edelmetallVergleich), keine ist abgetippt.
 * Halal-Aussagen nur, was im Repo schon mit Quelle steht (docs/blog/pruefer-seo106/goldsparplan.txt.belege.md); kein eigenes Urteil.
 */

const PFAD = "/blog/goldsparplan";
const URL_VOLL = `${SITE}${PFAD}`;
const EDELMETALLE = "/vergleich/edelmetalle";
const ETF_SPARPLAN = "/vergleich/etf-sparplan";
const VEROEFFENTLICHT = { text: "06.12.2026", iso: "2026-12-06T09:00:00+01:00" };
/** SEO117 Runde 3: Händler-Tabelle, Gold-Rechnung und Halal-Antwort neu, darum neues Datum. */
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
export { VEROEFFENTLICHT, AKTUALISIERT, PFAD };
const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";
const STEUER_ABRUF = "06.12.2026";
const BFH_QUELLE = "https://www.bundesfinanzhof.de/de/entscheidung/entscheidungen-online/detail/STRE202010206/";
const INAIA_QUELLE = "https://www.inaia.finance/en/gold-dinar/";
const INAIA_STAND = "16.09.2026";
const HANETF_QUELLE = "https://hanetf.com/de/fund/rmau-the-royal-mint-responsibly-sourced-physical-gold-etc/";
/** SEO117 Runde 3 (wettbewerb-runde3.md, goldsparplan Punkt 2): Mindestrate von INAIA, Seite https://www.inaia.finance/de/sparplan/ (gelesen 08.12.2026): „Sparpläne einrichten für den
 *  langfristigen Vermögensaufbau (ab 25 € monatlich).“ */
const INAIA_SPARPLAN_QUELLE = "https://www.inaia.finance/de/sparplan/";
const INAIA_RATE_AB = 25;
const INAIA_RATE_STAND = "08.12.2026";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const RM = halalAnlagen.find((a) => a.isin === ROYAL_MINT)!;
const KAUFBAR = ANLAGEN_KAUFBAR[ROYAL_MINT];
const KAUF_TABELLE = kaufTabelleFuer(RM, KAUFBAR);
const GERANKT = rangfolge(edelmetallAnzeige, "edelmetall", { finanzMax: EDELMETALL_FINANZ_MAX }).gerankt;
const ANZAHL_DEPOTS = edelmetallAnzeige.length;
const NR_EINS = GERANKT[0].anbieter;
const NR_ZWEI = GERANKT[1].anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const NR_EINS_RM = String(NR_EINS.werte.royalMint ?? "").startsWith("ja");
/** Mit Partnerlink der Partnerweg, sonst der normale Link zur Seite des Anbieters (Regel 20: Platz 1 braucht keinen Partnerlink), sonst der Vergleich. */
const NR_EINS_ZIEL = NR_EINS.link ?? normalerLink({ name: NR_EINS.name, domain: NR_EINS.domain })?.href ?? EDELMETALLE;
const NR_EINS_PARTNER = Boolean(NR_EINS.link);

const PORTALE: [RegExp, string][] = [
  [/finanzfluss/, "Finanzfluss"],
  [/justetf/, "justETF"],
  [/extraetf/, "extraETF"],
  [/finanzen\.net/, "finanzen.net"],
  [/finanztip/, "Finanztip"],
];
const portalName = (url: string) => PORTALE.find(([r]) => r.test(url))?.[1] ?? "einem Portal";
/** Der Eintrag der Kaufbar-Liste, der den Sparplan auf den Royal-Mint-ETC belegt: ein Portal (belegart portal, seit 07.11.2026) oder die Liste ROYAL_MINT_SPARPLAN (Finanzfluss, justETF). */
const sparEintragRoh = (haus: string | undefined) =>
  haus ? KAUFBAR.kaufbar.find((k) => [k.haus, ...(k.haeuser ?? [])].includes(haus) && (k.beleg.belegart === "portal" || ROYAL_MINT_SPARPLAN.includes(k.anbieter))) : undefined;
/**
 * Der Sparplan steht nur dort, wo die Quelle ihn selbst nennt (Portal-Seite des Eintrags). Trade Republic: Der Kaufbeleg ist das Instrument-Verzeichnis des Anbieters und
 * nennt keinen Sparplan, einen Anbieter-Beleg dafür haben wir nicht; das Haus steht deshalb nicht in der Sparplan-Liste (Prüfung SEO116 M1).
 */
const sparEintrag = (haus: string | undefined) => {
  const k = sparEintragRoh(haus);
  return k && PORTALE.some(([r]) => r.test(k.beleg.url)) ? k : undefined;
};
const SPAR_ALLE = GERANKT.filter((b) => sparEintrag(b.anbieter.haus));
const SPAR_ANZAHL = SPAR_ALLE.length;
/** Die vorderen Depots des Edelmetalle-Vergleichs mit Sparplan, je Anbietername einmal (Scalable Capital führt zwei Tarife). */
const SPAR_DEPOTS = SPAR_ALLE.filter((b, i, l) => l.findIndex((x) => x.anbieter.name === b.anbieter.name) === i).slice(0, 5);
const kaufZeile = (name: string) => KAUF_TABELLE.zeilen.find((z) => z.anbieter === name);
/** „a, b und c“ */
const nennen = (l: string[]) => (l.length <= 1 ? (l[0] ?? "") : `${l.slice(0, -1).join(", ")} und ${l[l.length - 1]}`);
const euroZeichen = (s: string | undefined) => (s ?? "").replace(/(\d)€/g, "$1 €");

const GOLD = halalAnlagen.filter((a) => a.kategorie === "gold");
const PROZENT = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const KOSTEN_VON = PROZENT(Math.min(...GOLD.map((a) => a.kosten)));
const KOSTEN_BIS = PROZENT(Math.max(...GOLD.map((a) => a.kosten)));
const GOLD_MIT_ZERTIFIKAT = GOLD.filter((a) => a.zertifikatLink).length;
const WEG_HAENDLER = EDELMETALL_WEGE.find((w) => w.id === "goldsparplan-mit-zuteilung")!;
const WEG_ETC = EDELMETALL_WEGE.find((w) => w.id === "zertifizierter-etc")!;
const WEG_BARREN = EDELMETALL_WEGE.find((w) => w.id === "barren-beim-haendler")!;
const wert = (w: (typeof EDELMETALL_WEGE)[number], k: string) => String(w.werte[k] ?? "");

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test goldsparplan.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** Der Gold-ETC der Royal Mint ist in den Daten ein Gold-ETC mit Zertifikat und 0,25 % im Jahr */
  royalMintGold: RM.kategorie === "gold" && RM.kosten === 0.25 && Boolean(RM.zertifikatLink),
  /** Platz 1 des Edelmetalle-Vergleichs führt den Royal-Mint-ETC und hat ein Ziel für den Knopf (Partnerlink oder die Seite des Anbieters) */
  nrEinsRoyalMint: NR_EINS_RM && Boolean(NR_EINS_ZIEL),
  /** Der Weg „Sparplan mit Zuteilung“ nennt INAIA, die Lagerung für 1 Euro im Monat und die Prüfung durch Minhaj Shari'ah Financial Advisory */
  inaia: /INAIA/.test(wert(WEG_HAENDLER, "anbieter")) && /1 Euro im Monat/.test(wert(WEG_HAENDLER, "kosten")),
  /** Beim Royal-Mint-ETC können sich Privatanleger Barren und Münzen ausliefern lassen (HANetf, Weg „Zertifizierter ETC“) */
  royalMintAusliefern: /Privatanleger können sich Barren und Münzen ausliefern lassen/.test(String(WEG_ETC.quellen?.ausliefern?.hinweis ?? "")),
  /** Die Sparplan-Quelle je Depot der Tabelle steht in der Kaufbar-Liste */
  sparQuellen: SPAR_DEPOTS.every((b) => Boolean(sparEintrag(b.anbieter.haus)?.beleg.url)),
};

/* ------------------------------------------------------------------ */
/* Titel                                                               */
/* ------------------------------------------------------------------ */

/**
 * Hauptwort „Goldsparplan“ wortgleich vorn (Bauliste N02); Geld-Wort, darum das Jahr schon im Title-Tag (05-system Regel 4). „Vergleich“ steht nicht im Titel: Das Wort
 * „goldsparplan vergleich“ gehörte nach Bauliste Z. N02 dem Edelmetalle-Vergleich; seit Prüfung SEO117 R1 (MUSS 1, Karte goldsparplan) gehört es diesem Beitrag
 * und steht seit SEO118 R10 B3a in der Unterschrift der Depot-Tabelle, nicht im Titel.
 */
/**
 * SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 4, Abschnitt 4 Variante 1): „goldsparplan“ 2.400/KD 23 bleibt vorn, dahinter die zwei Fragen aus Googles
 * Vorschlägen „goldsparplan sinnvoll“ und „Ist ein Goldsparplan halal?“ (beide als H2 beantwortet). Kein Titel-Entscheid von Elias dagegen (Elias SEO107-01 betraf das Thema, nicht den Titel).
 */
export const TITEL = `Goldsparplan 2026: sinnvoll und halal? Gold-ETC im Sparplan, ${SPAR_DEPOTS.length} Depots`;
export const TITLE_TAG = `Goldsparplan 2026: sinnvoll und halal? ${SPAR_DEPOTS.length} Depots`;
export const META = `Goldsparplan: Gold jeden Monat kaufen, als Gold-ETC im Depot oder beim Händler. ${SPAR_DEPOTS.length} Depots für den Sparplan auf den Royal-Mint-ETC, mit Kosten und Steuer.`;

export const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  was: { id: "was-ist-ein-goldsparplan", text: "Was ist ein Goldsparplan?" },
  etc: { id: "was-ist-ein-gold-etc", text: "Wie funktioniert ein Gold-ETC im Sparplan?" },
  sinnvoll: { id: "ist-ein-goldsparplan-sinnvoll", text: "Ist ein Goldsparplan sinnvoll?" },
  depots: { id: "welche-depots-fuehren-den-sparplan", text: "Welche Depots führen einen Goldsparplan auf den Royal-Mint-ETC?" },
  passt: { id: "welches-depot-passt", text: "Welches Depot passt für deinen Goldsparplan?" },
  kosten: { id: "was-kostet-ein-goldsparplan", text: "Was kostet ein Goldsparplan?" },
  haendler: { id: "goldsparplan-beim-haendler", text: "Gibt es einen Goldsparplan beim Händler?" },
  halal: { id: "ist-ein-goldsparplan-halal", text: "Ist ein Goldsparplan halal?" },
  steuer: { id: "steuer-goldsparplan", text: "Wie wird ein Goldsparplan versteuert?" },
  methode: { id: "wie-verglichen", text: "Wie habe ich verglichen?" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen" },
} as const;

/** SEO117 Runde 3 (wettbewerb-runde3.md, goldsparplan Punkt 4): zwei Fragen als H3 unter „Ist ein Goldsparplan halal?“ (nicht in H, H trägt nur die H2). */
export const H3_HALAL = {
  inaia: { id: "goldsparplan-inaia", text: "Ist der Goldsparplan bei INAIA halal?" },
  bank: { id: "goldsparplan-bank", text: "Ist ein Goldsparplan bei der Bank halal?" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.etc.id, titel: H.etc.text },
  { id: H.sinnvoll.id, titel: H.sinnvoll.text },
  { id: H.depots.id, titel: H.depots.text },
  { id: H.passt.id, titel: H.passt.text },
  { id: H.kosten.id, titel: H.kosten.text },
  { id: H.haendler.id, titel: H.haendler.text },
  { id: H.halal.id, titel: H.halal.text },
  { id: H.steuer.id, titel: H.steuer.text },
  { id: H.methode.id, titel: H.methode.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/**
 * Der Knopf führt zu Platz 1 des Edelmetalle-Vergleichs, nicht des Depot-Vergleichs; darum steht hier nicht PLATZ_EINS_GRUND_DEPOT, sondern der Grund aus denselben Daten wie die Antwort
 * auf /vergleich/edelmetalle (`vornEdelmetalle`: Gold-ETCs, Order, Guthaben ohne Zinsen).
 */
export const SCHLUSS_GRUND = `In meinem Vergleich für Muslime: ${vornEdelmetalle(NR_EINS as unknown as RohAnbieter).replace(/^Vorn liegt [^:]*: /, "")}`;

const SCHLUSS = {
  titel: "Gold im Depot als Sparplan kaufen",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS_ZIEL,
  partner: NR_EINS_PARTNER,
  grund: SCHLUSS_GRUND,
};

/* ------------------------------------------------------------------ */
/* Bausteine                                                           */
/* ------------------------------------------------------------------ */

const extern = (href: string, text: ReactNode) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {text}
  </a>
);

/** Name im Text: mit Partnerlink und Sternchen, wo der Vergleich einen führt, sonst als reiner Name. */
const NameLink = ({ name, link }: { name: string; link?: string }) =>
  link ? (
    <Base44Link href={link} partner>
      {name}*
    </Base44Link>
  ) : (
    <>{name}</>
  );

const EINTRAEGE = SPAR_DEPOTS.map((b, i) => {
  const a = b.anbieter;
  const z = kaufZeile(a.name);
  const sp = sparEintrag(a.haus)!;
  const zins = zinsHinweis("depot", a);
  return {
    id: `depot-${a.id}`,
    nummer: i + 1,
    name: a.name,
    absaetze: [
      <>
        <NameLink name={a.name} link={a.link} /> liegt im Edelmetalle-Vergleich auf Platz {b.platz} von {ANZAHL_DEPOTS}.
      </>,
      ...(zins ? [zins] : []),
    ] as ReactNode[],
    passtZu: z?.kauf?.startsWith("0€") ? "Wer ohne Ordergebühr kaufen will." : i === 0 ? "Wer Gold-ETC und ETFs im selben Depot kaufen will." : `Wer schon bei ${a.name} ein Depot hat.`,
    punkte: [
      <>
        Sparplan auf den Royal-Mint-ETC ({extern(sp.beleg.url, portalName(sp.beleg.url))}, Stand {sp.beleg.stand})
      </>,
      `Order beim Kauf: ${euroZeichen(z?.kauf ?? String(a.werte.orderkosten ?? ""))}`,
      `ETF-Sparplan laut Depot-Vergleich: ${euroZeichen(z?.sparplan)}`,
    ] as ReactNode[],
    kosten: `Order ${euroZeichen(z?.kauf ?? String(a.werte.orderkosten ?? ""))}, dazu laufend ${RM.kostenLabel} im Jahr für den ETC.`,
  };
});

const WEGE_ZEILEN = [
  { schluessel: "kosten", merkmal: "Kosten", werte: [wert(WEG_HAENDLER, "kosten"), `${KOSTEN_VON} bis ${KOSTEN_BIS} Prozent im Jahr, dazu die Ordergebühr`] },
  { schluessel: "einstieg", merkmal: "Einstieg", werte: [wert(WEG_HAENDLER, "einstieg"), wert(WEG_ETC, "einstieg")] },
  {
    schluessel: "aufbewahrung",
    merkmal: "Aufbewahrung",
    // Royal Mint: Tresor der Royal Mint in Llantrisant, Wales, laut HANetf (Weg „Zertifizierter ETC“, quellen.aufbewahrung); „RMAU“ aus dem Datensatz ist hier nicht erklärt
    werte: [wert(WEG_HAENDLER, "aufbewahrung"), "Tresor der Verwahrstelle, beim Royal-Mint-ETC im Tresor der Royal Mint in Wales"],
  },
  /* SEO117 Runde 3 (goldsparplan Punkt 2): Rate, Prüfung und Auslieferung. INAIA: Rate von INAIA_SPARPLAN_QUELLE, Prüfung und Auslieferung aus EDELMETALL_WEGE (quellen.nachweis,
     quellen.ausliefern, Seite von INAIA); Royal Mint: Zertifikat und Auslieferung aus EDELMETALL_WEGE (HANetf). Händler ohne Beleg (Auvesta, SOLIT) nur mit „ohne Nachweis“. */
  { schluessel: "rate", merkmal: "Rate ab", werte: [`${INAIA_RATE_AB} € im Monat bei INAIA`, "je nach Depot"] },
  {
    schluessel: "pruefung",
    merkmal: "Shariah-Prüfung",
    werte: ["bei INAIA durch Minhaj Shari'ah Financial Advisory, bei Auvesta und SOLIT kein Nachweis gefunden", "beim Royal-Mint-ETC jedes Jahr ein Zertifikat von Amanie Advisors"],
  },
  { schluessel: "ausliefern", merkmal: "Auslieferung", werte: ["bei INAIA auf Wunsch nach Hause", "beim Royal-Mint-ETC Barren und Münzen"] },
];

/**
 * „50 € im Monat in Gold“ (goldsparplan Punkt 3): jeden Monat 50 € in den Royal-Mint-ETC zu den Monatskursen aus src/data/kurse.json (Quelle und Stand dort), über die letzten 1, 3 und
 * 5 Jahre. 10 Jahre gibt die Kursreihe nicht her (60 Monate), darum fehlt die Zeile. Nur Kurs, ohne Kosten. Vergangene Rendite ist kein Versprechen.
 */
const GOLD_RATE = 50;
const goldNach = (jahre: number) => {
  const reihe = kursFuerIsin(ROYAL_MINT)?.reihe ?? [];
  const n = jahre * 12;
  if (reihe.length < n) return null;
  let gramm = 0;
  for (const [, kurs] of reihe.slice(-n)) gramm += GOLD_RATE / kurs;
  return { eingezahlt: n * GOLD_RATE, wert: gramm * reihe[reihe.length - 1][1] };
};
const euroGanz = (n: number) => `${Math.round(n).toLocaleString("de-DE")}\u00a0€`;
export const GOLD_RATEN_ZEILEN = [1, 3, 5]
  .map((j) => ({ jahre: j, e: goldNach(j) }))
  .filter((z): z is { jahre: number; e: { eingezahlt: number; wert: number } } => z.e !== null);
/** Längster Zeitraum der Tabelle, für den Satz „Goldsparplan Erfahrungen in Zahlen“ (SEO117 R4). */
const GOLD_LETZTE = GOLD_RATEN_ZEILEN.length > 0 ? GOLD_RATEN_ZEILEN[GOLD_RATEN_ZEILEN.length - 1] : null;

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

export const FRAGEN: Frage[] = [
  // SEO112 (Prüfer B 17): „Wo kann ich als Muslim Gold kaufen, das halal ist?“ ist die H2 des Edelmetalle-Vergleichs (KI-Frage KF 13); der Link zu /blog/halal-gold-kaufen steht im Abschnitt zum Vertrag.
  {
    frage: "Gibt es einen Goldsparplan als Gold-ETF?",
    antwort: "Als Gold-ETC, ja. Die Produkte in meiner Liste sind Gold-ETCs, du besparst sie über dein Depot.",
  },
  /*
   * SEO118 R10 B3b (bauliste-runde10.md; Growth Actions B #2: „goldsparplan testsieger“ 390, KD 23; Google-Vorschlag „goldsparplan testsieger 2025“): „Testsieger“ ist Elias' eigenes
   * Wort für die Nummer 1 (Regelbuch vergleiche-und-rangfolge). Antwort bleibt aus den Daten. Nie für flatex (financeAds-Auflagen, flatexHinweise.ts): dann die alte Frage.
   */
  {
    frage: istFlatexDepot(NR_EINS.id) ? "Welches Depot liegt beim Goldsparplan vorn?" : "Goldsparplan Testsieger: welches Depot liegt vorn?",
    antwort: [
      `Im Edelmetalle-Vergleich liegt ${NR_EINS.name} auf Platz 1 von ${ANZAHL_DEPOTS} Depots.${NR_EINS_RM ? " Du kaufst dort den Royal-Mint-ETC." : ""}`,
      `Eine Order kostet dort ${euroZeichen(String(NR_EINS.werte.orderkosten))}.`,
    ],
  },
  {
    frage: "Ab welchem Betrag kann ich einen Goldsparplan starten?",
    antwort: [
      `Beim Händler zahlst du monatlich kleine Beträge. Beim Gold-ETC kaufst du ab einem Anteil, der oft unter 100 Euro kostet.`,
      "Den Mindestbetrag je Sparplan nennt dein Depot in seiner Preisübersicht.",
    ],
  },
  {
    frage: "Kann ich mir das Gold aus dem Sparplan ausliefern lassen?",
    antwort: [
      "Beim Royal-Mint-ETC ja: Privatanleger können sich Barren und Münzen ausliefern lassen.",
      "Bei den meisten anderen Gold-ETCs geht das nicht.",
    ],
  },
  {
    frage: "Bringt ein Goldsparplan Zinsen oder Dividenden?",
    antwort: "Nein. Gold wirft nichts ab, es zahlt keine Miete und keinen Gewinn. Es ist ein Wertspeicher, kein Einkommen.",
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
    {
      "@type": "ItemList",
      "@id": `${URL_VOLL}#liste`,
      name: "Depots mit Sparplan auf den Gold-ETC der Royal Mint",
      numberOfItems: EINTRAEGE.length,
      itemListElement: EINTRAEGE.map((e) => ({ "@type": "ListItem", position: e.nummer, name: e.name, url: `${URL_VOLL}#${e.id}` })),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "Gold", rubrikZiel: EDELMETALLE, titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      email: "elias@finanzmuslim.com",
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "Gold", "Sparplan"],
      sameAs: PROFILE,
    },
    {
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "finanzmuslim",
      url: SITE,
      logo: `${SITE}/apple-touch-icon.png`,
      description: "Bildung für islamkonformes (halal) Investieren: Guides, Rechner und Kriterien-Checks für Muslime in Deutschland.",
      founder: { "@id": `${SITE}/ueber-mich#elias` },
      contactPoint: { "@type": "ContactPoint", email: "elias@finanzmuslim.com", contactType: "customer support" },
      sameAs: [INSTAGRAM, "https://www.tiktok.com/@finanz.muslim", YOUTUBE, LINKEDIN_FIRMA],
    },
  ],
});

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Goldsparplan = () => (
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
          rubrik="Gold"
          rubrikZiel={EDELMETALLE}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} logo={NR_EINS_LOGO} />}
    >
      {/* Hook (Elias SEO118-09), dann Antwort zuerst: Hauptwort im Satz, Name und Zahl aus den Daten, unter 300 Zeichen; die Money Page im dritten Absatz. */}
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wollen jeden Monat Gold sparen und wissen nicht, ob ein Goldsparplan halal ist. Hier siehst du, wie er geht, was am Vertrag hängt und wo du ihn kaufst.
        </p>
        <p data-antwort-zuerst="">
          Beim Goldsparplan kaufst du jeden Monat Gold, als Gold-ETC im Depot oder beim Händler. Ob er halal ist, hängt am Vertrag. Den Gold-ETC der Royal Mint führen {SPAR_ANZAHL} von {ANZAHL_DEPOTS} Depots als
          Sparplan, vorn liegt {NR_EINS.name}.
        </p>
        <p>
          Hier geht es um den Sparplan. Gold kaufen im Ganzen und alle {ANZAHL_DEPOTS} Depots für Gold: <TL to={EDELMETALLE}>{ANKER_VERGLEICH[EDELMETALLE]}</TL>.
        </p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Zwei Wege:</strong> Beim Händler wird dir das Gold zugeteilt, im Depot kaufst du einen Gold-ETC als Sparplan.
            </li>
            <li>
              <strong>Der Royal-Mint-ETC:</strong> {RM.kostenLabel} im Jahr, bei 10.000&nbsp;€ also {euro(RM.kosten * 100)}. Barren und Münzen kannst du dir ausliefern lassen.
            </li>
            <li>
              <strong>Die Depots:</strong> {SPAR_ANZAHL} von {ANZAHL_DEPOTS} führen den Sparplan, {NR_EINS.name} liegt im Edelmetalle-Vergleich auf Platz 1.
            </li>
            <li>
              <strong>Steuer:</strong> Für Papiere mit Anspruch auf Lieferung von Gold sieht der Bundesfinanzhof keinen steuerpflichtigen Kapitalertrag, ob das für deinen ETC gilt, klärt dein Steuerberater.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* Aufruf 1 (05-system Regel 15 a): Top 3 der Depots, führt zum Freebie. */}
      <Base44Aufruf erster form="top3" titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`} knopfText="Zu meiner Top 3" ziel={TOP3_ZIEL} stelle="text-frueh" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          {/* SEO118 R11 A3: die Schreibweise „Gold Sparplan“ (Karte goldsparplan, Semrush 1.000, KD 29) einmal wortgleich im ersten Satz, nur hier (SEO117-15 Nebenwort, SEO117-10 kein Stopfen). */}
          <p>Bei einem Goldsparplan, oft auch Gold Sparplan geschrieben, kaufst du jeden Monat für einen festen Betrag Gold.</p>
          <p>Es gibt zwei Wege: Beim Händler wird dir das Gold zugeteilt. Im Depot kaufst du einen Gold-ETC als Sparplan.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Merkmal"
            kompakt
            beschriftung="Goldsparplan beim Händler und als Gold-ETC im Depot: Kosten, Einstieg und Aufbewahrung"
            spalten={["Sparplan beim Händler", "Gold-ETC im Depot"]}
            zeilen={WEGE_ZEILEN}
            quelle={
              <>
                Angaben der Anbieter aus meinem Edelmetalle-Vergleich, Stand {INAIA_STAND}, die Rate von{" "}
                <a href={INAIA_SPARPLAN_QUELLE} target="_blank" rel="noopener noreferrer">
                  INAIA
                </a>{" "}
                gelesen am {INAIA_RATE_STAND}. Die Kosten des ETC gelten für die {GOLD.length} Gold-ETCs meiner Datenbank.
              </>
            }
          />
        </div>
      </section>

      <section>
        <H2 id={H.etc.id}>{H.etc.text}</H2>
        <Fliesstext>
          <p>Ein Gold-ETC ist ein Wertpapier, das du wie eine Aktie über dein Depot kaufst.</p>
          <p>
            Ein Beispiel ist der <TL to={`/halal-anlagen/${RM.slug}`}>{RM.name}</TL>. Sein Gold liegt im Tresor der Royal Mint in Wales und nicht bei einer Bank.
          </p>
          <p>Viele sagen Gold-ETF. Die Produkte in meiner Liste sind Gold-ETCs, dahinter stehen nummerierte Barren.</p>
          {/* SEO117 Runde 5 (semrush-growth-actions.md, Update content 17: „goldsparplan physisches gold“ 70): Tatsache von HANetf (HANETF_QUELLE, Produktseite RMAU), kein Halal-Urteil. */}
          <p>
            Willst du einen Goldsparplan auf physisches Gold, das du auch in die Hand bekommen kannst? Beim Royal-Mint-ETC lösen Privatanleger ihre Anteile in Barren und Münzen ein, direkt bei der
            Royal Mint.
          </p>
          <p>
            In meiner Datenbank stehen {GOLD.length} Gold-ETCs, die laufenden Kosten liegen zwischen {KOSTEN_VON} und {KOSTEN_BIS} Prozent im Jahr. Der Royal-Mint-ETC kostet {PROZENT(RM.kosten)} Prozent.
          </p>
          {GOLD_RATEN_ZEILEN.length > 0 && <p>So viel wäre aus {GOLD_RATE} € im Monat im Royal-Mint-ETC geworden, jeden Monat eine Rate zum Monatskurs.</p>}
        </Fliesstext>
        {GOLD_RATEN_ZEILEN.length > 0 && (
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Zeitraum"
              beschriftung={`${GOLD_RATE} € im Monat in Gold: eingezahlt und Wert heute im Royal-Mint-ETC nach 1, 3 und 5 Jahren`}
              spalten={["Eingezahlt", "Wert heute"]}
              zeilen={GOLD_RATEN_ZEILEN.map((z) => ({
                schluessel: String(z.jahre),
                merkmal: z.jahre === 1 ? "1 Jahr" : `${z.jahre} Jahre`,
                werte: [euroGanz(z.e.eingezahlt), euroGanz(z.e.wert)],
              }))}
              quelle={`Monatskurse von ${kursQuelle}, Stand ${kursStand}, ohne Kosten. Vergangene Rendite ist kein Versprechen.`}
            />
          </div>
        )}
      </section>

      {/* SEO117 R4 (funnel-landkarte Rang 4): Googles Vorschläge „goldsparplan sinnvoll“ und „goldsparplan erfahrungen“ als Frage-H2 und Satz. Antwort ohne Rat und ohne
          Halal-Urteil: Bedingung, dann die Zahlen aus der Tabelle oben (kurse.json, Royal-Mint-ETC). „goldsparplan rechner“ nicht gebaut: auf der Seite steht kein Rechner. */}
      <section>
        <H2 id={H.sinnvoll.id}>{H.sinnvoll.text}</H2>
        <Fliesstext>
          <p>Ein Goldsparplan ist sinnvoll, wenn du jeden Monat einen festen Betrag in Gold legen willst, ohne den Zeitpunkt zu wählen. Gold zahlt keine Zinsen und keine Dividende.</p>
          {GOLD_LETZTE && (
            <p>
              Wer in den letzten {GOLD_LETZTE.jahre} Jahren jeden Monat {GOLD_RATE}&nbsp;€ in den Royal-Mint-ETC gesteckt hat, hat {euroGanz(GOLD_LETZTE.e.eingezahlt)} eingezahlt und heute{" "}
              {euroGanz(GOLD_LETZTE.e.wert)}. Das sind die Goldsparplan Erfahrungen in Zahlen, ohne Kosten gerechnet.
            </p>
          )}
          <p>Gold schwankt, und vergangene Rendite ist kein Versprechen.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.depots.id}>{H.depots.text}</H2>
        <Fliesstext>
          <p>
            {/* SEO118 R10 B3c: „goldsparpläne im vergleich“ (210, KD 30, Growth Actions B #9) als ganzer Satz vor der Depotliste. */}
            {SPAR_ANZAHL} von {ANZAHL_DEPOTS} Depots führen den Sparplan. Hier stehen die Goldsparpläne im Vergleich: die {SPAR_DEPOTS.length} Depots, die im Edelmetalle-Vergleich am weitesten vorn
            liegen.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Depot"
            kompakt
            // SEO118 R10 B3a: „goldsparplan vergleich“ (260, Karte goldsparplan MUSS 1) wortgleich in der Unterschrift.
            beschriftung="Goldsparplan Vergleich der Depots mit Sparplan auf den Gold-ETC der Royal Mint, in der Reihenfolge des Edelmetalle-Vergleichs: Order, Sparplan-Gebühr für ETF-Sparpläne und ob das Depot ohne Zinsen nutzbar ist"
            spalten={["Order", "Sparplan-Gebühr laut Depot-Vergleich (ETF)", "Ohne Zinsen nutzbar"]}
            zeilen={SPAR_DEPOTS.map((b) => {
              const z = kaufZeile(b.anbieter.name);
              return {
                schluessel: b.anbieter.id,
                merkmal: b.anbieter.name,
                werte: [euroZeichen(z?.kauf), euroZeichen(z?.sparplan), z ? (z.zinsen === "gut" ? "ja" : zinsWort[z.zinsen]) : "Offen"],
              };
            })}
            quelle={`Preise aus dem Depot-Vergleich, Sparplan auf den Royal-Mint-ETC aus den Portalen unter „Wie habe ich verglichen?“, Stand ${KAUFBAR.stand}. Der Preis im Depot-Vergleich gilt für ETF-Sparpläne.`}
          />
        </div>
      </section>

      {/* Aufruf 2 (Regel 15 b): Selbsttest zum Check, unter der Überblick-Tabelle. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.passt.id}>{H.passt.text}</H2>
        <Fliesstext>
          <p>Zu jedem Depot steht, was der Anbieter zu den Zinsen auf dein Guthaben sagt.</p>
        </Fliesstext>
        {EINTRAEGE.map((e) => (
          <Base44Eintrag key={e.id} id={e.id} nummer={e.nummer} name={e.name} foto={null} absaetze={e.absaetze} passtZu={e.passtZu} punkte={e.punkte} kosten={e.kosten} />
        ))}
        <Base44SatzAufruf frage={`Willst du alle ${ANZAHL_DEPOTS} Depots für Gold sehen?`} linkText={ANKER_VERGLEICH[EDELMETALLE]} ziel={EDELMETALLE} stelle="text-mitte" />
      </section>

      <section>
        <H2 id={H.kosten.id}>{H.kosten.text}</H2>
        <Fliesstext>
          <p>
            Der Royal-Mint-ETC kostet {RM.kostenLabel} im Jahr, bei 10.000&nbsp;€ also {euro(RM.kosten * 100)}.
          </p>
          <p>
            Dazu kommt, was dein Depot für den Kauf nimmt. {SPAR_DEPOTS.slice(0, 2)
              .map((b, i) => `${i === 0 ? "Bei" : "bei"} ${b.anbieter.name} kostet eine Order ${euroZeichen(kaufZeile(b.anbieter.name)?.kauf)}`)
              .join(", ")}.
          </p>
          <p>
            Die Preise für ETF-Sparpläne stehen im Depot-Vergleich. Für den Gold-ETC nennt er keinen eigenen Sparplanpreis, schau vor dem Start in die Preisübersicht deines Depots.
          </p>
          <p>
            Wer mehr als Gold besparen will, findet die Preise im <TL to={ETF_SPARPLAN}>{ANKER_VERGLEICH[ETF_SPARPLAN]}</TL>.
          </p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Wie du das Depot für deinen Goldsparplan eröffnest: <TL to="/blog/depot-eroeffnen">{beitragName("/blog/depot-eroeffnen")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.haendler.id}>{H.haendler.text}</H2>
        <Fliesstext>
          {/* SEO118 R10 B3d: „goldsparplan physisches gold“ (70, Growth Actions A 17) als „Goldsparplan mit physischem Gold“; Tatsachen wie die Absätze darunter (Tresor, Lieferung, Seite von INAIA). */}
          <p>Ja. Einen Goldsparplan mit physischem Gold bietet zum Beispiel INAIA aus Deutschland an, für Gold und Silber (Stand {INAIA_STAND}).</p>
          <p>
            Die {extern(INAIA_QUELLE, "Lagerung")} kostet bei INAIA 1&nbsp;€ im Monat, egal wie viel Gold lagert. Den Aufschlag je Kauf nennt INAIA auf dieser Seite nicht.
          </p>
          <p>Bei INAIA liegt das Gold in Tresoren in Deutschland und der Schweiz und wird auf Wunsch zu dir nach Hause geliefert.</p>
          <p>Kein Händler verkauft zum reinen Metallpreis. Der Abstand zwischen Ankaufs- und Verkaufspreis ist der tatsächliche Verlust am ersten Tag.</p>
          <p>Frag vor dem Abschluss nach einer Abschlussgebühr. Lass dir aufschreiben, wie viel Gold du für deine Rate bekommst und was du beim Verkauf zurückbekommst.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.halal.id}>{H.halal.text}</H2>
        <Fliesstext>
          {/* SEO117 Runde 3 (goldsparplan Punkt 1 und 4): Antwort im ersten Satz, die Regel wortgleich wie auf /blog/halal-gold-kaufen (Frage „Darf ich Gold auf Raten kaufen?“
              und Abschnitt zum Sparvertrag: „Bei Gold müssen Zahlung und Übergabe zusammenfallen“, „Auf den Vertrag, nicht auf das Wort Sparplan“; Belege dort). Kein eigenes Urteil. */}
          <p>Ob ein Goldsparplan halal ist, hängt am Vertrag: Bei Gold müssen Zahlung und Übergabe zusammenfallen.</p>
        </Fliesstext>
        <H3 id={H3_HALAL.inaia.id}>{H3_HALAL.inaia.text}</H3>
        <Fliesstext>
          <p>
            INAIA lässt seinen Gold- und Silbersparplan von Minhaj Shari&apos;ah Financial Advisory in Dubai nach den AAOIFI-Kriterien prüfen. Für Auvesta und SOLIT haben wir keinen
            solchen Nachweis gefunden.
          </p>
        </Fliesstext>
        {/* Satz 1 nach EDELMETALL_WEGE „goldsparplan-mit-zuteilung“, quellen.uebergabe („Sauber ist er, wenn für deine Einzahlung sofort gekauft und dir ein bestimmter Bestand zugeordnet wird.“). */}
        <H3 id={H3_HALAL.bank.id}>{H3_HALAL.bank.text}</H3>
        <Fliesstext>
          <p>Das hängt am Vertrag, nicht am Namen der Bank: Sauber ist er, wenn für deine Rate sofort Gold gekauft und dir ein bestimmter Bestand zugeordnet wird.</p>
          <p>
            Der Gold-ETC der Royal Mint hat jedes Jahr ein {extern(RM.zertifikatLink!, "Shariah-Zertifikat")} von Amanie Advisors.
          </p>
          <p>
            Zum Vertrag und zur Übergabe: <TL to="/blog/halal-gold-kaufen">{TITEL_HALAL_GOLD}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.steuer.id}>{H.steuer.text}</H2>
        <Fliesstext>
          <p>
            Der {extern(BFH_QUELLE, "Bundesfinanzhof")} hat am 16.06.2020 entschieden (VIII R 7/17): Der Gewinn aus dem Verkauf börsengehandelter Papiere mit Anspruch auf Lieferung physischen Goldes ist nicht
            als Kapitalertrag steuerpflichtig.
          </p>
          <p>Das Urteil habe ich am {STEUER_ABRUF} auf der Seite des Bundesfinanzhofs gelesen.</p>
          <p>
            Beim Royal-Mint-ETC können Privatanleger physische {extern(HANETF_QUELLE, "Barren und Münzen einlösen")} (Stand {STEUER_ABRUF}).
          </p>
          <p>Ob das Finanzamt deinen ETC genauso behandelt und wie lange du ihn halten musst, klärt dein Steuerberater.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.methode.id}>{H.methode.text}</H2>
        <Fliesstext>
          <p>
            Aufgenommen sind Depots, bei denen ein Portal den Sparplan auf den Gold-ETC der Royal Mint nennt. Sortiert habe ich nach dem Platz im Edelmetalle-Vergleich.
          </p>
          <p>
            Die Portale sind {nennen([...new Set(SPAR_DEPOTS.map((b) => portalName(sparEintrag(b.anbieter.haus)!.beleg.url)))])}, die Preise stammen aus dem Depot-Vergleich. Stand: {KAUFBAR.stand}.
          </p>
          <p>
            Dort liegt {NR_EINS.name} vorn{NR_EINS_RM ? ", und du kaufst dort den Gold-ETC der Royal Mint" : ""}. Mehr zu den Einstiegen:{" "}
            <TL to="/blog/halal-investieren">{TITEL_HALAL_INVESTIEREN}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3 (SEO118-09, Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. Danach kein Aufruf mehr. */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <PartnerHinweis />

      <section id="faq">
        <H2 id={H.fragen.id}>{H.fragen.text}</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default Goldsparplan;
