import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, Video, YOUTUBE } from "@/components/blog/bausteine";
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
import { ANKER_OESTERREICH, ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { halalAnlagen } from "@/data/halalAnlagen";
import { etfListe as etfListeAlle, etfsMitSpendeBeleg, anlageVon, sparplanAnzahl } from "@/data/halalEtfListe";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotGebuehrFrei, depotOhneZinsen, depotReihe, depotSparplanFrei, sparplanStart } from "@/data/depotRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { DERIVATE, KAUF_FINANZEN, KAUF_GESCHAEFT, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { fotoDa } from "@/lib/blogFotos";
import { Base44AppBilder } from "@/components/blog/appBilderPaar";
import { VIDEO_DEPOT_EROEFFNEN } from "@/data/blogVideos";
import { beitragName } from "@/data/wissenBeitraege";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";
import { quellenVon } from "@/data/beitragQuellen";
import { aktien as TOP100 } from "@/data/top100Aktien";
import { kursFuerIsin, kursQuelle, kursStand } from "@/lib/kurse";

const QUELLEN_LISTE = quellenVon("halal-investieren");

/**
 * D7 „Halal investieren in 2026: der komplette Guide für Anfänger“, erstes Muster der Art „Kompletter Guide“ (SEO103 Nacht, 04.12.2026).
 * Anlass: Elias, raw/2026-12-04-elias-seo102-18 Z. 6: „du hast einfach 4 SEO-Beiträge oder so aus einem Stil genommen … aber keinen einzigen kompletter Guide.“
 *
 * Bauvorschrift: ~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/data/seo/ENDSYSTEM.md, Abschnitt 1 (alle Arten) und 2.5 Vorlage 1 (Grundthema):
 *  (a) Titel wortgleich die Karte D7 der Themenliste (THEMEN Z. 673); „für Muslime“ entfällt, weil „halal“ vorn steht.
 *  (c) Reihenfolge: Kopf, Einstieg, H2 „Kurz gesagt“, Aufruf 1 (Top 3 Depots, gehört zum Thema, R1.51), H2 „Auf einen Blick“ mit Tabelle, Aufruf 2 (Selbsttest),
 *      H2 „Was ist X und warum es dich als Muslim betrifft“, H2 „So fängst du an“, H2 je Unterthema mit Link in den passenden Beitrag („ETF für Anfänger“ und
 *      „Aktien für Anfänger“ werden H2, D1 geht in D7 auf), Aufruf 3 „Platz 1 von N“, H2 „Checkliste“, H2 „Was du noch wissen musst“, H2 „Häufige Fragen“, Schluss.
 *  (d) Tabelle „Auf einen Blick“: Kosten zuerst (Prozent, darunter Euro bei 10.000 €), Auswahl, Passt zu (R1.33).
 *  (f) Titelbild: Bildart B1 „die drei nebeneinander“ mit Platz 1 bis 3 des Depot-Vergleichs (Auftrag SEO103 Nacht, F3 offen). Von Platz 2 und 3 (Smartbroker+,
 *      flatex) liegt noch kein Startseiten-Foto im Repo; smartbrokerplus.de ist in Chrome gesperrt. Darum steht das F-Bild (B3, ENDSYSTEM 2.5 f erlaubt es),
 *      bis beide Dateien liegen; dann schaltet die Seite von selbst auf B1 um (fotoDa).
 *
 * Jede Zahl kommt aus den Daten des Depot-Vergleichs (depotRatgeber.ts) oder der Halal-Anlagen (halalAnlagen.ts, halalEtfListe.ts). Halal-Sätze nur aus
 * halalDepotSaetze.ts (Belege Hourani dort), DEPOT_HALAL_SATZ und den geprüften Sätzen aus /blog/halal-etf. Kein eigenes Halal-Urteil, keine Anlageberatung.
 */

const PFAD = "/blog/halal-investieren";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const VEROEFFENTLICHT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
/** SEO117 Runde 3: neue Zeilen, Raten-Tabelle und Fragen, darum neues Datum. Die Kosten der Anlagen stammen weiter vom 07.12.2026 (KOSTEN_STAND). */
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const KOSTEN_STAND = "07.12.2026";
const RECHTSHINWEIS =
  "Zahlen und Reihenfolge stammen aus unseren Vergleichen.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};

/** Die Liste von /blog/halal-etf: die Aktien-ETFs ohne den Sukuk-ETF (wie dort, NICHT_IM_BEITRAG). */
export const ETFS = etfListeAlle.filter((e) => anlageVon(e.isin).kategorie === "aktien");
const SUKUK = halalAnlagen.filter((a) => a.kategorie === "sukuk");
const GOLD = halalAnlagen.filter((a) => a.kategorie === "gold");

const pz = (n: number) => `${n.toLocaleString("de-DE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} %`;
const euro = (n: number) => `${(Math.round(n * 100) / 100).toLocaleString("de-DE", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} €`;
/** Kosten bei 10.000 € im Jahr: Prozent mal 100. */
const bei10000 = (p: number) => euro(p * 100);
const spanne = (werte: number[]) => ({ min: Math.min(...werte), max: Math.max(...werte) });
const etfK = spanne(ETFS.map((e) => anlageVon(e.isin).kosten));
const sukukK = spanne(SUKUK.map((a) => a.kosten));
const goldK = spanne(GOLD.map((a) => a.kosten));
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** Günstigster ETF der Liste (Platz in der Liste kleinster), als Beispiel für die Kosten in Euro. */
const BEISPIEL_ETF = [...ETFS].sort((a, b) => anlageVon(a.isin).kosten - anlageVon(b.isin).kosten || a.platz - b.platz)[0];
const beispielKosten = anlageVon(BEISPIEL_ETF.isin).kosten;
/** Beispiel 100 € im Monat: nach einem Jahr 1.200 € angelegt, Kosten des ETFs darauf im Jahr. */
const SPARRATE_BEISPIEL = 100;
const jahresSumme = SPARRATE_BEISPIEL * 12;
const kostenBeispielJahr = euro((jahresSumme * beispielKosten) / 100);

const spendeEtfs = etfsMitSpendeBeleg(ETFS);
const spendeNurIShares = spendeEtfs.length > 0 && spendeEtfs.every((e) => e.name.startsWith("iShares"));

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsEtf = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const orderNrEins = String(NR_EINS.werte.orderkosten ?? "").replace(/\s?€$/, " €");
const zinsNrEins = zinsHinweis("depot", NR_EINS) ?? "";
const start = sparplanStart();
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;

/**
 * SEO117 Runde 3 (Vault data/seo/seo117/wettbewerb-runde3.md, halal investieren Punkt 1): „Auf einen Blick“ von 3 auf 5 Zeilen. Einordnung nur mit den Etiketten, die unsere
 * Seiten schon mit Beleg führen: Halal ETF „zertifiziert“ und Einzelaktie „geht mit Prüfung“ (/blog/sind-aktien-haram, WEGE), Gold-ETC „zertifiziert“ (/blog/halal-gold-kaufen,
 * WEGE), Sukuk „zertifiziert“ (alle Sukuk-Fonds der Datenbank mit Zertifikat für das Produkt, zertifikatArt „produkt“), Bitcoin und Ether „je nach Gelehrtem“
 * (/blog/ist-bitcoin-halal, ARTEN). Immobilien und Tagesgeld fehlen: Für sie führt keine Seite ein Etikett mit Beleg (Bauliste: nicht raten, Zeile weglassen).
 */
const AKTIEN_LISTE = TOP100.length;
const KRYPTO = halalAnlagen.filter((a) => a.kategorie === "krypto");
const SUKUK_ZERTIFIZIERT = SUKUK.length > 0 && SUKUK.every((a) => a.zertifikatArt === "produkt");

/**
 * „Halal investieren mit 50, 100 oder 500 € im Monat“ (Bauliste Punkt 2): je Rate dieselbe Rechnung wie im Einstieg von /blog/halal-etf, jeden Monat eine Rate in Platz 1 der
 * ETF-Liste zu den Monatskursen der letzten fünf Jahre (src/data/kurse.json, Quelle und Stand dort), nur Kursgewinn ohne Ausschüttungen. Vergangene Rendite ist kein Versprechen.
 */
const ETF_EINS = ETFS[0];
const RATEN = [50, 100, 500];
const nachFuenfJahren = (betrag: number) => {
  const reihe = kursFuerIsin(ETF_EINS.isin)?.reihe ?? [];
  if (reihe.length < 60) return null;
  let anteile = 0;
  for (const [, kurs] of reihe.slice(-60)) anteile += betrag / kurs;
  return { eingezahlt: 60 * betrag, wert: anteile * reihe[reihe.length - 1][1] };
};
const euroGanz = (n: number) => `${Math.round(n).toLocaleString("de-DE")}\u00a0€`;
export const RATEN_ZEILEN = RATEN.map((r) => ({ rate: r, ergebnis: nachFuenfJahren(r) })).filter(
  (z): z is { rate: number; ergebnis: { eingezahlt: number; wert: number } } => z.ergebnis !== null,
);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test halalInvestieren.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Bei der Nr. 1 hat dein Guthaben 0 % Zinsen“ (Schritt 2) */
  nrEinsNullZins: /0 % Zinsen/.test(zinsNrEins),
  /** Die Nr. 1 des Depot-Vergleichs ist S Broker mit Partnerlink (Aufruf 3, Schluss, Karte rechts) */
  nrEinsMitLink: Boolean(NR_EINS.link),
  /** Der Sparplan startet bei einigen Depots schon mit 1 € */
  sparplanAbEins: start?.ab === 1,
  /** „Bei den drei iShares-ETFs spendet laut Verkaufsprospekt der Fonds den unreinen Anteil“ */
  spendeIShares: spendeNurIShares,
  /** Die Nr. 1 ist ohne Zinsen nutzbar (Zins-Ampel grün) */
  nrEinsOhneZinsen: NR_EINS.werte.zinsfreiAbStart === "gut",
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 wortgleich die Karte D7 (THEMEN Z. 673, ENDSYSTEM 2.5 a). 59 Zeichen, darum ist der Title-Tag gleich der H1 (P3: unter 60, beginnt mit „Halal investieren“). */
export const TITEL = "Halal investieren in 2026: der komplette Guide für Anfänger";
/* SEO106 K-Titel (Vault data/seo/quellen/semrush-2026-12/beitragsplan/titel/titel.tsv): Title nach Spalte empfehlung und h1_empfehlung. */
/* Das Jahr steht in der H1, nicht im Title, wie bei den Gewinnern. */
/**
 * SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 22, Abschnitt 4 Variante 1): „islamkonform investieren“ hat in der Search Console 173 Einblendungen
 * in 90 Tagen (Semrush 0), darum „islamkonform“ und „Geld anlegen“ in den Title-Tag, Jahr wie in den Varianten der Landkarte. Die H1 bleibt der komplette Guide (Regelbuch:
 * „Full Guide“, Elias SEO12), kein Titel-Entscheid von Elias gegen den Title-Tag. 49 Zeichen.
 */
export const TITLE_TAG = "Halal investieren 2026: islamkonform Geld anlegen";
export const META = `Halal investieren als Anfänger in vier Schritten: Depot ohne Zinsen, Halal ETF und Sparplan ab ${start?.ab ?? 1} €. Mit Kosten in Euro, Checkliste und Platz 1 aus ${depotAnzahl} Depots.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt" },
  blick: { id: "auf-einen-blick", text: "Halal investieren auf einen Blick" },
  was: { id: "was-ist-halal-investieren", text: "Was heißt halal oder islamkonform investieren?" },
  muslim: { id: "wie-kann-ich-als-muslim-investieren", text: "Wie kann ich als Muslim investieren?" },
  start: { id: "so-faengst-du-an", text: "Wie fange ich an, halal zu investieren?" },
  geld: { id: "wie-viel-geld-zum-start", text: "Wie viel Geld brauche ich zum Start?" },
  raten: { id: "halal-investieren-50-100-500", text: "Halal investieren mit 50, 100 oder 500 € im Monat" },
  s1: { id: "schritt-depot", text: "1. Depot ohne Zinsen eröffnen" },
  s2: { id: "schritt-zinsen", text: "2. Zinsen aufs Guthaben auslassen" },
  s3: { id: "schritt-etf", text: "3. Halal ETF wählen" },
  s4: { id: "schritt-sparplan", text: "4. Sparplan einrichten" },
  etf: { id: "etf-fuer-anfaenger", text: "ETF für Anfänger: so funktioniert ein Halal ETF" },
  etfWas: { id: "was-ist-ein-etf", text: "Was ein ETF ist" },
  etfHalal: { id: "was-einen-etf-halal-macht", text: "Was einen ETF halal macht" },
  etfKosten: { id: "was-ein-halal-etf-kostet", text: "Was ein Halal ETF kostet" },
  aktien: { id: "aktien-fuer-anfaenger", text: "Aktien für Anfänger: einzelne Halal-Aktien" },
  gold: { id: "gold-und-sukuk", text: "Gold und islamische Anleihen als Beimischung" },
  depot: { id: "depot-fuer-anfaenger", text: "Das passende Depot für Anfänger" },
  check: { id: "checkliste", text: "Checkliste: bevor du anfängst" },
  wissen: { id: "was-du-noch-wissen-musst", text: "Was du noch wissen musst" },
  reinigen: { id: "ertraege-reinigen", text: "Erträge reinigen" },
  zakat: { id: "zakat", text: "Zakat auf deine Anlagen" },
  kredit: { id: "kredit-und-derivate", text: "Kredit des Brokers und Derivate" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu halal investieren" },
} as const;

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.blick.id, titel: H.blick.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.muslim.id, titel: H.muslim.text },
  { id: H.start.id, titel: H.start.text },
  { id: H.s1.id, titel: H.s1.text, tief: true },
  { id: H.s2.id, titel: H.s2.text, tief: true },
  { id: H.s3.id, titel: H.s3.text, tief: true },
  { id: H.s4.id, titel: H.s4.text, tief: true },
  { id: H.geld.id, titel: H.geld.text },
  { id: H.etf.id, titel: H.etf.text },
  { id: H.aktien.id, titel: H.aktien.text },
  { id: H.gold.id, titel: H.gold.text },
  { id: H.depot.id, titel: H.depot.text },
  { id: H.check.id, titel: H.check.text },
  { id: H.wissen.id, titel: H.wissen.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

/** Antwort auf „Wie viel Geld brauche ich zum Start?“ (SEO115: steht als H2 im Text, nicht mehr in der FAQ, damit die Frage nur einmal steht). Zahlen aus den Daten. */
const START_ANTWORT =
  DATEN_AUSSAGEN.sparplanAbEins && start
    ? `Bei ${reihe(start.namen)} startet der Sparplan schon mit ${start.ab} €. Bei ${NR_EINS.name} geht es ab ${String(NR_EINS.werte.sparrate ?? "").match(/^[\d.,]+/)?.[0] ?? ""} € im Monat.`
    : `Bei ${NR_EINS.name} geht es ab ${String(NR_EINS.werte.sparrate ?? "").match(/^[\d.,]+/)?.[0] ?? ""} € im Monat.`;

const FRAGEN: Frage[] = [
  {
    frage: "Ist investieren haram?",
    antwort: ["Es kommt darauf an, worin du investierst. Eine Aktie ist erst halal, wenn Geschäft und Finanzen der Firma passen."],
  },
  {
    frage: "Wie kann ich als Muslim Geld anlegen?",
    antwort: [
      `Du brauchst ein Depot, in dem dein Guthaben keine Zinsen bringt, und eine Anlage, die eine Shariah-Prüfung besteht. Für Anfänger ist das meist ein Halal ETF mit Sparplan.`,
      <>
        Welche Depots ohne Zinsen gehen, steht unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
      </>,
    ],
  },
  {
    frage: "Was ist ein Halal Investment?",
    antwort: [
      "Eine Geldanlage, die nach islamischen Regeln erlaubt ist. Zum Beispiel Halal ETFs, islamische Anleihen (Sukuk) oder Gold-ETCs, die eine Shariah-Prüfung bestehen.",
    ],
  },
  {
    frage: "Ist ein ETF halal oder haram?",
    antwort: [
      "Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen.",
      <>
        Welche es gibt und was sie kosten, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
      </>,
    ],
  },
  /* SEO117 Runde 2, P1 (seo116/dm-themen.md Zeile 10: „Sparplan statt ganzer Stücke im Depot“). Bruchteile wie auf /vergleich/etf-sparplan („Reicht er nicht
     für einen ganzen Anteil, bekommst du einen Bruchteil.“), Zahl aus depotSparplanFrei (Feld etfSparplanKosten). */
  {
    frage: "Sparplan oder ganze Stücke: was ist besser für den Start?",
    antwort: [
      "Für den Start reicht ein Sparplan. Du legst jeden Monat einen festen Betrag an und bekommst auch Bruchteile eines Anteils, ganze Stücke musst du dafür nicht kaufen.",
      `Bei ${depotSparplanFrei} der ${depotAnzahl} Depots in unserem Vergleich kostet die Ausführung des ETF-Sparplans 0 €.`,
    ],
  },
  {
    frage: "Muss ich die Zinsen spenden, wenn mein Depot welche zahlt?",
    antwort: [`${ZINS_SPENDEN} Lass die Zinsen von Anfang an aus.`],
  },
  /* SEO117 Runde 3 (halal investieren Punkt 3): zwei Fragen, Antwort im ersten Satz. Keine Prozente an einer Anlage (Leser-Skill Regel 24), nur Schritte und Zahlen aus den
     Daten. „zinsfrei investieren“ nach DEPOT_HALAL_SATZ und dem Satz im Abschnitt „Was heißt halal investieren?“. */
  {
    frage: "Wie lege ich 10.000 € halal an?",
    antwort: [
      /* Prüfung R3a: ohne Dreierreihe „In drei Schritten: …“ (stimme.md), die Schritte stehen oben unter „Wie fange ich an?“. */
      `Du eröffnest ein Depot ohne Zinsen und kaufst dort einen Halal ETF. Beim ${ETF_EINS.name} zahlst du für 10.000 € im Jahr ${bei10000(anlageVon(ETF_EINS.isin).kosten)} Kosten.`,
      `Du kannst alles auf einmal anlegen oder es über einen Sparplan verteilen. Gold-ETC und Sukuk kommen dazu, wenn du einen Teil ohne Aktien willst.`,
    ],
  },
  {
    frage: "Was heißt zinsfrei investieren?",
    antwort: [
      "Zinsfrei investieren heißt: Dein Depot zahlt dir keine Zinsen aufs Guthaben, und du nimmst keinen Kredit des Brokers.",
      `Dein Gewinn kommt aus dem, was du kaufst, etwa Anteilen an Firmen oder Gold. ${depotOhneZinsen} der ${depotAnzahl} Depots in unserem Vergleich kannst du so nutzen.`,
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
      video: { "@id": `${URL_VOLL}#video` },
    },
    {
      "@type": "VideoObject",
      "@id": `${URL_VOLL}#video`,
      name: VIDEO_DEPOT_EROEFFNEN.titel,
      description: "Elias zeigt Schritt für Schritt, wie du als Muslim ein Depot eröffnest.",
      thumbnailUrl: `${SITE}${VIDEO_DEPOT_EROEFFNEN.bild}`,
      uploadDate: VIDEO_DEPOT_EROEFFNEN.hochgeladen,
      embedUrl: `https://www.youtube-nocookie.com/embed/${VIDEO_DEPOT_EROEFFNEN.id}`,
      contentUrl: `https://www.youtube.com/watch?v=${VIDEO_DEPOT_EROEFFNEN.id}`,
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: "", titel: TITEL, url: URL_VOLL, pfadName: "Blog" }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Depot", "Riba"],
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
/* Titelbild, Schluss                                                  */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `Dein erstes Halal-Depot ohne Zinsen aufs Guthaben: mein Platz 1 unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  grund: PLATZ_EINS_GRUND_DEPOT,
};
const SCHLUSS_BILD =
  NR_EINS.id === "s-broker-direkt-depot" && fotoDa("/blog/versus/s-broker-startseite.jpg")
    ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 }
    : undefined;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const HalalInvestieren = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          bild={
            // SEO104 (Elias SEO103-01: „Benutze es überall außer … Dreier, Alternativen, Erfahrung“): ein Guide bekommt das F-Bild. R1.17, P13: der Rand in der Hintergrundfarbe kommt aus dem Baustein selbst.
            <Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />
          }
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD} logo={SCHLUSS_BILD ? undefined : NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        <p data-hook="">
          Viele Muslime wollen mit dem Investieren anfangen und wissen nicht, wo sie ohne Zinsen starten. Hier siehst du die drei Dinge, die du für den Anfang brauchst, mit Kosten in Euro.
        </p>
        <p data-antwort-zuerst>
          Halal investieren heißt, dein Geld in einem Depot ohne Zinsen anzulegen, in geprüfte Anlagen wie einen Halal ETF ab {pz(etfK.min)} im Jahr. {depotOhneZinsen} von {depotAnzahl} Depots kannst du ohne Zinsen nutzen.
        </p>
        <p>Als Muslim brauchst du für den Anfang drei Dinge: ein Depot ohne Zinsen, eine geprüfte Anlage und einen Sparplan.</p>
      </Fliesstext>

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul>
            <li>
              <strong>Depot:</strong> {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen.
            </li>
            <li>
              <strong>Anlage:</strong> Für den Anfang reicht ein Halal ETF. Er kostet {pz(etfK.min)} bis {pz(etfK.max)} im Jahr, bei 10.000&nbsp;€ also {bei10000(etfK.min)} bis{" "}
              {bei10000(etfK.max)}.
            </li>
            <li>
              <strong>Sparplan:</strong> Bei {depotSparplanFrei} der {depotAnzahl} Depots kostet der ETF-Sparplan 0&nbsp;€
              {DATEN_AUSSAGEN.sparplanAbEins ? `, bei manchen startest du mit ${start!.ab} €` : ""}.
            </li>
            <li>
              <strong>Kein Kredit, keine Derivate:</strong> Leih dir kein Geld vom Broker und lass Optionen und Futures weg.
            </li>
            <li>
              <strong>Platz 1:</strong> <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>: Vorn liegt {NR_EINS.name}, mit {nrEinsEtf.x} von {nrEinsEtf.y} Halal ETFs und Fonds.
            </li>
          </ul>
        </Fliesstext>
      </section>

      {/* SEO118-09: der frühe Block „Meine Top 3“ fällt weg, die Top 3 stehen einmal nach der Erklärung („Entdecke meine Top 3 …“). */}

      <section>
        <H2 id={H.blick.id}>{H.blick.text}</H2>
        <Fliesstext>
          <p>Fast alles davon kaufst du im Depot. Daneben stehen die Kosten im Jahr, bei 10.000&nbsp;€ in Euro, und wie die Anlage eingeordnet ist.</p>
        </Fliesstext>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel="Anlage"
            beschriftung="Halal ETF, einzelne Aktien, islamische Anleihen, Gold und Krypto im Vergleich: Kosten im Jahr, Auswahl, Einordnung und wozu sie passen"
            spalten={["Kosten im Jahr", "Zur Auswahl", "Einordnung", "Passt zu"]}
            zeilen={[
              {
                schluessel: "etf",
                merkmal: "Halal ETF",
                werte: [`${pz(etfK.min)} bis ${pz(etfK.max)}, ${bei10000(etfK.min)} bis ${bei10000(etfK.max)}`, `${ETFS.length} ETFs`, "zertifiziert", BEISPIEL_ETF.amBestenFuer],
              },
              {
                schluessel: "aktie",
                merkmal: "Einzelne Aktie",
                werte: [`keine laufenden, je Kauf die Order, bei ${NR_EINS.name} ${orderNrEins}`, `${AKTIEN_LISTE} in meiner Liste`, "geht mit Prüfung", "wer eine Lieblingsfirma hat"],
              },
              ...(SUKUK_ZERTIFIZIERT
                ? [
                    {
                      schluessel: "sukuk",
                      merkmal: "Islamische Anleihen (Sukuk)",
                      werte: [`${pz(sukukK.min)} bis ${pz(sukukK.max)}, ${bei10000(sukukK.min)} bis ${bei10000(sukukK.max)}`, `${SUKUK.length} Fonds`, "zertifiziert", "einen Teil ohne Aktien"],
                    },
                  ]
                : []),
              {
                schluessel: "gold",
                merkmal: "Gold-ETC",
                werte: [`${pz(goldK.min)} bis ${pz(goldK.max)}, ${bei10000(goldK.min)} bis ${bei10000(goldK.max)}`, `${GOLD.length} ETCs`, "zertifiziert", "Gold im selben Depot"],
              },
              {
                schluessel: "krypto",
                merkmal: "Krypto (Bitcoin, Ether)",
                werte: ["keine laufenden, je Kauf eine Gebühr", `${KRYPTO.length} Coins mit Sharia-Analyse`, "je nach Gelehrtem", "einen kleinen Teil, freiwillig und mit Vorsicht"],
              },
            ]}
            quelle={
              <>
                Kosten nach den Angaben der Anbieter, je Anlage in unserer <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>. Stand {KOSTEN_STAND}.
              </>
            }
          />
        </div>
        <Fliesstext>
          <p>
            Dazu kommen die Kosten des Depots. Bei {depotGebuehrFrei} der {depotAnzahl} Depots in unserem Vergleich kostet das Depot selbst 0&nbsp;€.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 2 (2.5 c Nr. 6): Selbsttest. */}
      <Base44Aufruf erster form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            Halal investieren heißt: Du legst dein Geld nach den islamischen Prinzipien an. Manche sagen islamkonform investieren oder islamisch investieren, gemeint ist dasselbe.
          </p>
          {/* SEO117 R1: „als muslim investieren“, „zinsfrei investieren“ (Landkarte 1c, 4; unter der Semrush-Schwelle). */}
          <p>Willst du als Muslim investieren, investierst du zinsfrei: Dein Gewinn kommt aus echten Geschäften, nicht aus Zinsen.</p>
          <p>{KAUF_GESCHAEFT}</p>
          {/* SEO117 Runde 6 (Semrush On Page SEO Checker, halal-investieren, Semantik „alkohol glücksspiel“, „islamischen prinzipien“): Beleg MSCI Islamic Index Series
              Methodology, December 2025 (msci.com/index/methodology/latest/Islamic, gelesen 08.12.2026), Business Activity Screening: „Alcohol“, „Gambling / Casino:
              owners and operators of casinos and gaming facilities, including companies providing lottery and betting services“. Kein Halal-Urteil, nur was der Index ausschließt. */}
          <p>Bei Halal ETFs auf einen MSCI Islamic Index fallen neben Alkohol auch Firmen mit Glücksspiel weg, etwa Casinos, Lotto und Sportwetten.</p>
          <p>{KAUF_FINANZEN}</p>
          <p>{ZINS_RIBA} Darum zählt auch, wo dein Geld liegt, solange es noch nicht angelegt ist.</p>
          <p>{DEPOT_HALAL_SATZ}</p>
        </Fliesstext>
      </section>

      <section>
        {/* GS2 A3 (ki-sichtbarkeit-diagnose.md, ChatGPT-Frage „Wie kann ich als Muslim investieren?“): die Frage als eigene H2, Antwort im ersten Satz, nur aus den vier Schritten dieses Beitrags. */}
        <H2 id={H.muslim.id}>{H.muslim.text}</H2>
        <Fliesstext>
          <p>
            In vier Schritten: Depot ohne Zinsen eröffnen, Zinsen aufs Guthaben auslassen, einen Halal ETF wählen und den Sparplan einrichten. Wie das geht, zeige ich dir gleich darunter.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.start.id}>{H.start.text}</H2>
        {/* SEO112 M7 (Prüfer A, Elias: „Google mag, wenn man Videos einbringt“): sein Video „Depot eröffnen Schritt für Schritt“, öffentlich auf YouTube, nie live gewesen. */}
        <Fliesstext>
          <p>Wie du dein Depot eröffnest, zeige ich dir Schritt für Schritt im Video.</p>
        </Fliesstext>
        <Video id={VIDEO_DEPOT_EROEFFNEN.id} titel={VIDEO_DEPOT_EROEFFNEN.titel} bild={VIDEO_DEPOT_EROEFFNEN.bild} />
        <H3 id={H.s1.id}>{H.s1.text}</H3>
        <Fliesstext>
          <p>
            {/* SEO117 R4: Nebenwort „halal investieren deutschland“ (30), Zahl aus dem Depot-Vergleich (Depots in Deutschland). */}
            Ein Depot ist dein Konto für Wertpapiere. Zum halal Investieren in Deutschland kannst du {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich ohne Zinsen nutzen.
          </p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Zum Nachlesen: <TL to="/blog/depot-eroeffnen">{beitragName("/blog/depot-eroeffnen")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.s2.id}>{H.s2.text}</H3>
        <Fliesstext>
          <p>
            Viele Depots haben ein Tagesgeld oder eine Zinsfunktion. Aktiviere sie nicht.
            {DATEN_AUSSAGEN.nrEinsNullZins ? ` Bei ${NR_EINS.name} gilt: ${zinsNrEins}` : ""}
          </p>
        </Fliesstext>
        <H3 id={H.s3.id}>{H.s3.text}</H3>
        <Fliesstext>
          <p>
            Ein Halal ETF kauft viele geprüfte Aktien auf einmal. In unserer Liste stehen {zahlWort(ETFS.length)}, der günstigste kostet {pz(beispielKosten)} im Jahr. Welcher zu dir
            passt, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
        {/* M7: Elias' eigenes App-Bild von Traders Place, Suche „Msci world islamic“ (depotAppBilder.ts, EIGENE_APP_BILDER). */}
        <Base44AppBilder
          bilder={[{ src: "/vergleich/depot-app/traders-place-2.webp", alt: "App eines Depots: Suche nach Msci world islamic mit zwei Halal ETFs", breite: 1080, hoehe: 2207 }]}
        />
        <H3 id={H.s4.id}>{H.s4.text}</H3>
        <Fliesstext>
          <p>
            Mit einem Sparplan kauft dein Depot jeden Monat für einen festen Betrag. Ein Beispiel: {SPARRATE_BEISPIEL}&nbsp;€ im Monat sind nach einem Jahr {euro(jahresSumme)}. Bei
            einem ETF mit {pz(beispielKosten)} kostet das {kostenBeispielJahr} im Jahr. So legst du Geld an, ohne ein Sparbuch zu brauchen.
          </p>
          {/* SEO106 (Linkplan): Schritt 4 heißt Sparplan, schlichter Textlink zum ETF-Sparplan-Vergleich.
              K-Korr4 (Prüfung 5, M1): Elias' freigegebener Wortlaut statt „Welches Depot … siehst du im …“ (Nie: CTA „Welches Depot hat deine Halal ETFs ohne Zinsen?“, SEO28). */}
          <p>
            Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
          </p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Für dein Kind läuft der Sparplan in einem eigenen Depot auf seinen Namen: <TL to="/blog/kinderdepot">{beitragName("/blog/kinderdepot")}</TL>.
          </p>
        </Fliesstext>
        {/* M7: Elias' eigenes App-Bild von Scalable mit „Jetzt einrichten Sparplan“ (zeigt den iShares Sukuk ETF). */}
        <Base44AppBilder
          bilder={[{ src: "/vergleich/depot-app/scalable-1.webp", alt: "App eines Depots: Seite eines Sukuk ETF mit der Schaltfläche Jetzt einrichten Sparplan", breite: 1080, hoehe: 2207 }]}
        />
      </section>

      <section>
        <H2 id={H.geld.id}>{H.geld.text}</H2>
        <Fliesstext>
          <p>{START_ANTWORT}</p>
          <p>
            Welche Depots einen Sparplan ab einem kleinen Betrag haben, siehst du unter <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
          </p>
        </Fliesstext>
      </section>

      {RATEN_ZEILEN.length > 0 && (
        <section>
          <H2 id={H.raten.id}>{H.raten.text}</H2>
          <Fliesstext>
            <p>
              Mit 50 € im Monat legst du dein Geld genauso halal an wie mit 500 €. Depot und ETF bleiben gleich, nur die Rate ändert sich.
            </p>
            <p>
              So viel wäre in fünf Jahren aus einem Sparplan auf den {ETF_EINS.name} geworden, jeden Monat eine Rate zum Monatskurs.
            </p>
          </Fliesstext>
          <div className={TABELLE_KLASSE}>
            <RuhigeTabelle
              merkmalTitel="Rate im Monat"
              beschriftung={`Halal investieren mit 50, 100 oder 500 € im Monat: eingezahlt und Wert nach fünf Jahren im ${ETF_EINS.name}`}
              spalten={["Eingezahlt in 5 Jahren", "Wert heute"]}
              zeilen={RATEN_ZEILEN.map((z) => ({
                schluessel: String(z.rate),
                merkmal: euroGanz(z.rate),
                werte: [euroGanz(z.ergebnis.eingezahlt), euroGanz(z.ergebnis.wert)],
              }))}
              quelle={`Monatskurse von ${kursQuelle}, Stand ${kursStand}, nur Kursgewinn ohne Ausschüttungen und ohne Depotkosten. Vergangene Rendite ist kein Versprechen.`}
            />
          </div>
          <Fliesstext>
            <p>
              Einen Sparplan auf diesen ETF bieten {sparplanAnzahl(ETF_EINS)} Depots. Bei {depotSparplanFrei} der {depotAnzahl} Depots in unserem Vergleich kostet die Ausführung
              0 €.
            </p>
          </Fliesstext>
        </section>
      )}

      <section>
        <H2 id={H.etf.id}>{H.etf.text}</H2>
        <H3 id={H.etfWas.id}>{H.etfWas.text}</H3>
        <Fliesstext>
          <p>
            Ein ETF ist ein Fonds, den du an der Börse kaufst wie eine Aktie. Er hält viele Firmen auf einmal. Läuft eine schlecht, tragen die anderen mit. Darum passt er gut zum
            Einstieg.
          </p>
        </Fliesstext>
        <H3 id={H.etfHalal.id}>{H.etfHalal.text}</H3>
        <Fliesstext>
          <p>
            Ein normaler ETF kauft auch Banken und Versicherungen. Ein Islamic ETF kauft nur Aktien oder Sukuk, die eine Shariah-Prüfung bestehen.
          </p>
          <p>
            Welche geprüft sind, steht in unserer Liste unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.etfKosten.id}>{H.etfKosten.text}</H3>
        <Fliesstext>
          <p>
            Die {zahlWort(ETFS.length)} Halal ETFs unserer Liste kosten {pz(etfK.min)} bis {pz(etfK.max)} im Jahr. Bei 10.000&nbsp;€ sind das {bei10000(etfK.min)} bis{" "}
            {bei10000(etfK.max)}. Alle {zahlWort(ETFS.length)} mit Kosten, Größe und Rendite findest du unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.aktien.id}>{H.aktien.text}</H2>
        <Fliesstext>
          <p>
            Statt eines ETFs kannst du auch einzelne Aktien kaufen. Dann prüfst du jede Firma selbst. Die ganze Liste steht unter <TL to="/blog/halal-aktien">{beitragName("/blog/halal-aktien")}</TL>.
          </p>
          <p>
            Wie du jede Firma in zwei Schritten prüfst, steht unter <TL to="/blog/sind-aktien-haram">Sind Aktien haram?</TL> Geprüfte Fonds findest du in der{" "}
            <TL to="/halal-anlagen">Datenbank der Halal-Anlagen</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.gold.id}>{H.gold.text}</H2>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Sie kosten in unserer Datenbank {pz(sukukK.min)} bis {pz(sukukK.max)} im Jahr. Mehr dazu unter <TL to="/blog/sukuk">{beitragName("/blog/sukuk")}</TL>.
          </p>
          <p>
            Gold kaufst du im Depot als ETC. ETCs sind Wertpapiere auf Gold oder Silber, die du wie ETFs kaufst. Die {zahlWort(GOLD.length)} Gold-ETCs unserer Datenbank kosten {pz(goldK.min)} bis {pz(goldK.max)} im Jahr.
            {/* SEO118 R10 B5: Gold-ETC-Satz führt in den Edelmetalle-Vergleich (Geldseite), Linktext gleich Seitenname. */}
            {" "}Welche Depots sie führen: <TL to="/vergleich/edelmetalle">{ANKER_VERGLEICH["/vergleich/edelmetalle"]}</TL>.
          </p>
          <p>
            Mehr dazu unter <TL to="/blog/halal-gold-kaufen">{beitragName("/blog/halal-gold-kaufen")}</TL>.
          </p>
          {/* SEO117 R1: eingehender Link auf /blog/goldsparplan (neu, schwach verlinkt). */}
          <p>
            Wie du jeden Monat Gold sparst, steht unter <TL to="/blog/goldsparplan">{beitragName("/blog/goldsparplan")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.depot.id}>{H.depot.text}</H2>
        <Fliesstext>
          <p>Das beste Depot für Anfänger erkennst du an drei Dingen:</p>
          <ul>
            <li>Dein Guthaben bekommt keine Zinsen.</li>
            <li>Du kaufst dort die Halal ETFs, die du willst.</li>
            <li>Der Sparplan kostet nichts.</li>
          </ul>
          <p>
            {NR_EINS.name} liegt in unserem Vergleich auf Platz {platz(NR_EINS)} von {depotAnzahl}. Dort kaufst du {nrEinsEtf.x} der {nrEinsEtf.y} Halal ETFs und Fonds, eine Order
            kostet {orderNrEins}.
          </p>
          {/* SEO118 R10 B5 (Muster Runde 8, /blog/trade-republic-alternative): Weg nach Österreich im selben Absatz, Linktext gleich H1 der Seite. */}
          <p>
            Alle Depots nebeneinander siehst du unter <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>. Wohnst du in Österreich, findest du deine Depots hier:{" "}
            <TL to="/at/vergleich/depot">{ANKER_OESTERREICH["/at/vergleich/depot"]}</TL>.
          </p>
          {/* SEO117 Runde 8 (interne Links): Kontextlink auf eine schwach verlinkte Geldseite, Linktext = Name aus dem Register (beitragName). */}
          <p>
            Du bist schon bei Trade Republic? Dann lies auch{" "}
            <TL to="/blog/trade-republic-alternative">{beitragName("/blog/trade-republic-alternative")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* Aufruf 3 (SEO118-09, Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. Danach bis zum Schluss kein Aufruf (P25). */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <section>
        <H2 id={H.check.id}>{H.check.text}</H2>
        <Fliesstext>
          <ul data-liste="checkliste">
            <li>Depot ohne Zinsen aufs Guthaben gewählt</li>
            <li>Tagesgeld und Zinsfunktion bleiben aus</li>
            <li>Halal ETF aus unserer Liste ausgesucht</li>
            <li>Sparplan mit einem Betrag, der dir nicht wehtut</li>
            <li>Kein Kredit vom Broker, keine Optionen und Futures</li>
            <li>Notiert, ob dein Fonds den unreinen Anteil selbst spendet</li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wissen.id}>{H.wissen.text}</H2>
        <H3 id={H.reinigen.id}>{H.reinigen.text}</H3>
        <Fliesstext>
          <p>
            Den kleinen unreinen Anteil gibst du als Spende weiter, wenn der Fonds es nicht selbst tut.
            {DATEN_AUSSAGEN.spendeIShares ? ` Bei den ${zahlWort(spendeEtfs.length)} iShares-ETFs unserer Liste spendet ihn der Fonds selbst, das steht im Verkaufsprospekt.` : ""}
          </p>
          <p>
            Wie du rechnest, steht unter <TL to="/blog/ertraege-reinigen">{beitragName("/blog/ertraege-reinigen")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.zakat.id}>{H.zakat.text}</H3>
        <Fliesstext>
          <p>
            Auch auf Aktien und ETFs kann Zakat fallen. Wie du das rechnest, steht unter <TL to="/blog/zakat-auf-aktien-etf-krypto">{beitragName("/blog/zakat-auf-aktien-etf-krypto")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.kredit.id}>{H.kredit.text}</H3>
        <Fliesstext>
          <p>{KREDIT_MARGIN}</p>
          <p>{DERIVATE}</p>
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

export default HalalInvestieren;
