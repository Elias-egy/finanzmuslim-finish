import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
import { AltersvorsorgeRechner } from "@/components/blog/AltersvorsorgeRechner";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { FLATEX_RISIKO, FLATEX_SPARPLAN_KOSTEN, FLATEX_VERWAHR, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";
import { RENDITE_STAND, etfListe } from "@/data/halalEtfListe";
import { BERUFSEINSTEIGER_BONUS, BMF_FAQ, GRUNDZULAGE, KINDERZULAGE, renditeImJahr } from "@/data/altersvorsorgeZulage";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("altersvorsorge-halal");

/**
 * /blog/altersvorsorge-halal, neu am 13.12.2026 (GS1 Nr. 6, Gameplan Vault data/seo/seo119/GAMEPLAN-NAECHSTE-WOCHE.md Abschnitt 3 Nr. 6). Hauptwort ist die gemessene Muslim-Variante
 * „altersvorsorge halal“ (Semrush DE 0, Google-Vorschlag am 09.12.2026: „betriebliche altersvorsorge halal“, „private altersvorsorge halal“, „altersvorsorge haram“; dazu
 * „halal rentenversicherung“, „riester rente halal“). Das große Wort „altersvorsorgedepot“ (Semrush 33.100, KD 41, oben Ministerium, Banken, Medien) steht nur als Nebenwort
 * (Elias SEO118-06, fünftes Mal). Die Frühstart-Rente gehört als H2 auf /blog/kinderdepot (Nr. 9), nicht hierher.
 *
 * Gesetzeslage: Fragen und Antworten des Bundesfinanzministeriums zur Reform der geförderten privaten Altersvorsorge (Stand der Seite 25.11.2026, gelesen per curl am 13.12.2026,
 * Text im Vault data/seo/seo119/bau/altersvorsorge-bmf-faq-2026-12-13.txt): Grundzulage, Kinderzulage, Berufseinsteigerbonus, Positivliste, Standarddepot mit zwei Fonds, Garantieprodukt,
 * Riester-Bestandsschutz und Wechsel, Rürup nicht übertragbar, betriebliche Altersvorsorge, altersvorsorgewirksame Leistungen, keine Übertragung aus einem ungeförderten Depot.
 *
 * Religiöse Aussagen nur zugeschrieben, nie als eigenes Urteil: IIFA Beschluss 9 (9/2) „Insurance and Reinsurance“ (iifa-aifi.org/en/32229.html), IIFA Beschluss 60 (11/6) „Bonds“
 * (iifa-aifi.org/en/32428.html), AAOIFI Shari'ah Standard 21 Abschnitt 4 und 5 (Ausgabe und Handel mit Anleihen verboten, auch staatliche), IslamQA Antwort 125698 (freiwillige Rentenkasse,
 * Pflichtbeteiligung). Zur staatlichen Zulage, zum Standarddepot als Ganzem und zur Frage, ob ein bestimmter Halal ETF im Altersvorsorgedepot eines Anbieters steht, liegt keine
 * Aussage vor: Die Seite sagt dazu nichts (Lücke im Bericht). Hourani steht nicht auf der Seite.
 *
 * Anbieter: nur Depots aus unserem Vergleich, deren Altersvorsorgedepot auf der Seite des Anbieters steht (gelesen am 13.12.2026): flatex, Smartbroker+, Scalable Capital. Platz 1 des Vergleichs
 * (S Broker) zeigt auf sbroker.de kein Altersvorsorgedepot und steht darum nicht auf der Seite; die Aufrufe führen zum ersten Depot mit Altersvorsorgedepot (flatex, Platz 2) mit Partnerlink.
 * flatex (financeAds, 30.11.2026): Risikohinweis am Knopf zu flatex, Fußnote bei „0 €“ Depot, Kostenhinweis beim Sparplan, kein „am besten für“.
 *
 * Rechner (Elias SEO117-22: nichts, was Haram voraussetzt): Zulagen-Rechner für das Altersvorsorgedepot, Zulage nach den Regeln des Ministeriums, Kapital mit angenommener Rendite im Jahr.
 */

const PFAD = "/blog/altersvorsorge-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
const AKTUALISIERT = { text: "13.12.2026", iso: "2026-12-13T09:00:00+01:00" };
const DATEN_STAND = "06.12.2026";
const ABRUF = "13.12.2026";
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Keine Steuerberatung, keine Fatwa.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/** Quellen der religiösen Aussagen (Links, im Abschnitt „Quellen“ und im Text). */
export const IIFA_VERSICHERUNG = "https://iifa-aifi.org/en/32229.html";
export const IIFA_ANLEIHEN = "https://iifa-aifi.org/en/32428.html";
export const AAOIFI_21 = "https://aaoifi.com/wp-content/uploads/2020/08/SS-21-Financial-Paper-Shares-and-Bonds.pdf";
export const ISLAMQA_RENTENKASSE = "https://islamqa.info/en/answers/125698/ruling-on-subscribing-to-the-workers-retirement-fund";

/* ------------------------------------------------------------------ */
/* Altersvorsorgedepot je Anbieter, gelesen am 13.12.2026              */
/* ------------------------------------------------------------------ */

type Altersvorsorgedepot = {
  /** Kennung im Depot-Vergleich */
  id: string;
  /** Welche Modelle es gibt */
  modelle: string;
  /** Was du im Depot kaufst */
  auswahl: string;
  /** Kosten im Altersvorsorgedepot */
  kosten: string;
  /** Wann es startet */
  start: string;
  /** Der vorsichtige Fonds im Standarddepot ist ein Anleihen-ETF */
  standardMitAnleihen: boolean;
  /** Seite des Anbieters zum Altersvorsorgedepot */
  quelle: string;
};

/**
 * flatex: flatex.de/altersvorsorgedepot/ „Standarddepot – Core“ (zwei Xtrackers ETFs mit eigener flatex-Anteilsklasse, „Aktien-ETF“ und „Anleihen-ETF … Eurozone Gov.Bond 0-1“),
 *   „Standarddepot – Plus“, „Altersvorsorgedepot – Flex“ (Für alle, die ihre ETFs selbst auswählen wollen; „Über 800 ETFs zur individuellen Auswahl“, „9 renommierte Emittenten“,
 *   „Bis zu 25 Positionen in einem Portfolio“), Depotgebühr 0 €, Orderprovision für Sparpläne und Einmalanlagen „0 € zzgl. marktüblicher Spreads“, Produktkosten Core
 *   „0,06 % bis 0,07 % p. a.“, Flex „variabel 0,03 % bis 0,85 % p. a.“, „flatex erstattet dir die Produktkosten für die ersten fünf Jahre ab Produktstart“ (Core), Verfügbarkeit
 *   Core und Flex „ab dem 01.01.2027“, Plus „im ersten Quartal 2027“.
 * Smartbroker+: smartbrokerplus.de/de-de/altersvorsorgedepot/ „Standarddepot“ mit je einem Aktien- und Anleihebaustein (Xtrackers, Vanguard, UBS), „freies Altersvorsorgedepot“:
 *   „über 14.000 ETFs und Fonds, aus denen du frei wählen kannst“, Depotgebühr 0 €, Sparplankosten 0 €, Käufe ab 500 € Ordervolumen über gettex gebührenfrei, darunter 1 €,
 *   „Für mindestens drei Jahre erstatten wir dir die laufenden Kosten (TER) zu 100 %“ bis 25.000 €, nur im Standarddepot; „ETFs bis einschließlich Risikoklasse 5, Fonds bis
 *   einschließlich Risikoklasse 5 und EU-Staatsanleihen“; „Verfügbar ab 01.01.2027“.
 * Scalable Capital: de.scalable.capital/altersvorsorgedepot „Standarddepot“ (Aktien-ETF und Anleihen-ETF), „Selbst entscheiden“ („Aktien-, Anleihen- und Rohstoff-ETFs …
 *   frei auswählen“), „Konto und Depot 0 €“, „Sparpläne 0 €“, Käufe und Verkäufe „0 € mit PRIME+, 0,99 € mit FREE“, Produktkosten Standard „0 % p.a.“, Selbst entscheiden „ab 0 % p.a.“,
 *   „Der offizielle Start des Altersvorsorgedepots ist am 1. Januar 2027“ (help.scalable.capital).
 */
export const ALTERSVORSORGEDEPOTS: Altersvorsorgedepot[] = [
  {
    id: "flatex-depot",
    modelle: "Standarddepot Core, Standarddepot Plus und Altersvorsorgedepot Flex",
    auswahl: "Core: ein Aktien-ETF und ein Anleihen-ETF. Flex: über 800 ETFs von 9 Anbietern, bis zu 25 Positionen",
    kosten: `Depot 0 € (${FLATEX_VERWAHR}), Sparplan 0 € ${FLATEX_SPARPLAN_KOSTEN}. Fondskosten im Core 0,06 % bis 0,07 % im Jahr, in Flex 0,03 % bis 0,85 % je nach ETF`,
    start: "Core und Flex ab 01.01.2027, Plus im 1. Quartal 2027",
    standardMitAnleihen: true,
    quelle: "https://www.flatex.de/altersvorsorgedepot/",
  },
  {
    id: "smartbroker-plus-depot",
    modelle: "Standarddepot und freies Altersvorsorgedepot",
    auswahl: "Standarddepot: ein Aktien- und ein Anleihe-ETF. Freies Depot: über 14.000 ETFs und Fonds",
    kosten: "Depot 0 €, Sparplan 0 €. Freies Depot: Kauf ab 500 € über gettex 0 €, darunter 1 €. Im Standarddepot werden die Fondskosten 3 Jahre erstattet",
    start: "ab 01.01.2027",
    standardMitAnleihen: true,
    quelle: "https://www.smartbrokerplus.de/de-de/altersvorsorgedepot/",
  },
  {
    id: "scalable-capital-free-broker",
    modelle: "Standarddepot und Selbst entscheiden",
    auswahl: "Standarddepot: ein Aktien-ETF und ein Anleihen-ETF. Selbst entscheiden: Aktien-, Anleihen- und Rohstoff-ETFs frei wählen",
    kosten: "Depot 0 €, Sparplan 0 €. Selbst entscheiden: Kauf 0 € mit PRIME+, 0,99 € mit FREE. Fondskosten im Standarddepot 0 %, sonst ab 0 %",
    start: "ab 01.01.2027",
    standardMitAnleihen: true,
    quelle: "https://de.scalable.capital/altersvorsorgedepot",
  },
];

/* ------------------------------------------------------------------ */
/* Daten aus dem Depot-Vergleich                                       */
/* ------------------------------------------------------------------ */

const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const etfVon = (a: RohAnbieter) => {
  const e = anzahl(a, "halalEtfsFonds");
  if (!e) throw new Error(`Halal ETFs fehlen: ${a.name}`);
  return e;
};
const etfPhrase = (a: RohAnbieter) => (etfVon(a).x === etfVon(a).y ? `alle ${etfVon(a).y}` : `${etfVon(a).x} der ${etfVon(a).y}`);

/** Die Depots mit Altersvorsorgedepot in der Reihenfolge des Depot-Vergleichs, je mit ihrer Zeile aus ALTERSVORSORGEDEPOTS. */
export const MIT_AVD: { a: RohAnbieter; k: Altersvorsorgedepot }[] = depotReihe
  .map((a) => ({ a, k: ALTERSVORSORGEDEPOTS.find((k) => k.id === a.id) }))
  .filter((x): x is { a: RohAnbieter; k: Altersvorsorgedepot } => Boolean(x.k));
const N = MIT_AVD.length;
const NAMEN = MIT_AVD.map((x) => x.a.name);
/** Der bestplatzierte Partner mit Altersvorsorgedepot: Ziel der Aufrufe (Platz 1 des Vergleichs, S Broker, zeigt auf seiner Seite kein Altersvorsorgedepot). */
const ERSTER = MIT_AVD[0];
const EINS = ERSTER.a;
const EINS_LOGO = { id: EINS.id, name: EINS.name, domain: EINS.domain };
const EINS_PLATZ = platzIm(EINS);
const EINS_FLATEX = istFlatexLink(EINS.link);
const RISIKO = EINS_FLATEX ? <span data-flatex-risiko>{FLATEX_RISIKO}</span> : undefined;

/** Rendite im Jahr des größten Halal ETFs der Liste aus seinen 5 Jahren (justETF, Stand RENDITE_STAND). */
const WELT = etfListe[0];
const WELT_JAHR = WELT.rendite5J ? renditeImJahr(WELT.rendite5J, 5) : null;
export const RENDITE_SATZ =
  WELT.rendite5J && WELT_JAHR !== null
    ? `Zum Vergleich: ${WELT.name} hat in 5 Jahren ${WELT.rendite5J.replace(/^\+/, "+")} gemacht, das sind rund ${String(WELT_JAHR).replace(".", ",")} % im Jahr (justETF, ${RENDITE_STAND}). Das ist die Vergangenheit.`
    : undefined;

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test altersvorsorgeHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** alle Depots mit Altersvorsorgedepot stehen im Vergleich und haben einen Partnerlink */
  alleImVergleich: N === ALTERSVORSORGEDEPOTS.length && N === 3 && MIT_AVD.every((x) => Boolean(x.a.link)),
  /** der erste mit Altersvorsorgedepot ist flatex (Risikohinweis, Fußnoten) */
  ersterIstFlatex: istFlatexDepot(EINS.id) && EINS_FLATEX,
  /** Platz 1 des Vergleichs hat kein belegtes Altersvorsorgedepot (sonst wäre er Ziel der Aufrufe) */
  platzEinsOhneAltersvorsorgedepot: !ALTERSVORSORGEDEPOTS.some((k) => k.id === depotReihe[0].id),
  /** der Halal ETF mit der Rendite im Rechner ist der erste der Liste */
  weltEtfMitRendite: Boolean(WELT.rendite5J) && WELT_JAHR !== null,
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 und Title beginnen mit der Adresse (S-TITEL-ADRESSE), Jahr darin, unter 60 Zeichen. */
export const TITEL = "Altersvorsorge halal 2026: Depot, Riester, Betriebsrente";
export const TITLE_TAG = TITEL;
export const META = `Altersvorsorge halal: Was bei Riester, Betriebsrente und Rentenversicherung gilt und bei welchen ${N} Depots du ab 2027 ein Altersvorsorgedepot wählen kannst.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Altersvorsorge halal" },
  rente: { id: "ist-eine-rentenversicherung-haram", text: "Ist eine Rentenversicherung haram?" },
  riester: { id: "ist-riester-rente-halal", text: "Ist Riester Rente halal?" },
  bav: { id: "ist-die-betriebliche-altersvorsorge-halal", text: "Ist die betriebliche Altersvorsorge halal?" },
  depot: { id: "ist-das-altersvorsorgedepot-halal", text: "Was gilt beim Altersvorsorgedepot?" },
  anbieter: { id: "welche-depots-bieten-ein-altersvorsorgedepot", text: "Welche Depots bieten ein Altersvorsorgedepot an?" },
  zulage: { id: "wie-viel-zulage-bekommst-du", text: "Wie viel Zulage bekommst du?" },
  auszahlung: { id: "wie-laeuft-die-auszahlung", text: "Wie läuft die Auszahlung im Alter?" },
  wechsel: { id: "von-riester-ins-altersvorsorgedepot-wechseln", text: "Wie wechselst du von Riester ins Altersvorsorgedepot?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zur Altersvorsorge" },
};

const INHALT: InhaltEintrag[] = Object.values(H).map((h) => ({ id: h.id, titel: h.text }));

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const FRAGEN: Frage[] = [
  {
    frage: "Ist ein Altersvorsorgedepot halal?",
    antwort: [
      `Ein Altersvorsorgedepot hat keine Garantie, im freien Depot wählst du den Fonds selbst. ${DEPOT_HALAL_SATZ}`,
      "Das Standarddepot hat bei allen drei Anbietern hier einen Anleihen-ETF als vorsichtigen Fonds.",
    ],
  },
  {
    frage: "Altersvorsorgedepot oder ETF-Sparplan?",
    antwort: [
      "Im Altersvorsorgedepot bekommst du Zulage und Steuervorteil, dafür ist das Geld bis zur Rente gebunden. Der Auszahlungsbeginn liegt zwischen 65 und 70.",
      "Der Sparplan im normalen Depot bleibt frei verfügbar, ohne Zulage. Beides schließt sich nicht aus.",
    ],
  },
  {
    frage: "Ab wann gibt es das Altersvorsorgedepot?",
    antwort: ["Die Anbieter können die neuen Produkte ab dem 1. Januar 2027 anbieten, so nennt es das Bundesfinanzministerium. Bei flatex startet das Modell Plus im 1. Quartal 2027."],
  },
  {
    frage: "Kann ich meine ETFs ins Altersvorsorgedepot übertragen?",
    antwort: [
      "Aus einem normalen Depot nicht. Die Übertragung von Anteilen aus einem bisher ungeförderten Depot ist nicht vorgesehen.",
      "Einen bestehenden Riester-Vertrag kannst du übertragen. Für ihn gelten dann die neuen Konditionen.",
    ],
  },
  {
    frage: "Was passiert mit meinem Rürup-Vertrag?",
    antwort: ["Eine Übertragung von einem Basisrentenvertrag, auch Rürup genannt, auf einen Altersvorsorgevertrag ist nicht vorgesehen."],
  },
  {
    frage: "Wer bekommt die Zulage?",
    antwort: [
      "Förderberechtigt sind zum Beispiel Arbeitnehmer und Auszubildende, Minijobber ohne Befreiung von der Versicherungspflicht und Beamte.",
      "Neu dazu kommen Selbstständige mit Einkünften nach § 15 oder § 18 Absatz 1 Nummer 1 bis 3 EStG, die eine Steuererklärung abgegeben haben.",
    ],
  },
  {
    frage: "Kann mein Arbeitgeber auf mein Altersvorsorgedepot einzahlen?",
    antwort: ["Ja, Zahlungen des Arbeitgebers auf einen zertifizierten Altersvorsorgevertrag sind zulässig. Viele Tarifverträge sehen solche altersvorsorgewirksamen Leistungen vor."],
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
      knowsAbout: ["Halal Investieren", "Islamic Finance", "ETF", "Depot", "Altersvorsorge", "Riba"],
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

/**
 * Warum der Knopf zu diesem Depot führt (Elias SEO118-09: Platz 1 direkt nur mit Begründung). Der Knopf führt zum ersten Depot mit Altersvorsorgedepot (nicht zu Platz 1 des
 * Vergleichs, S Broker zeigt kein Altersvorsorgedepot), darum steht hier der Grund aus den Daten dieser Seite.
 */
/* GS2 (14.12.2026): Prüfer-Fund, flatex untersagt „liegt vorn“ (financeAds 30.11.2026, flatex-compliance/LIESMICH.md Z. 11); Halal ETFs nur fürs normale Depot belegt. */
export const SCHLUSS_GRUND = `Unter den ${N} Depots mit Altersvorsorgedepot in meinem Vergleich für Muslime steht ${EINS.name} im Depot-Vergleich auf Platz ${EINS_PLATZ} von ${depotAnzahl}. Im normalen Depot kaufst du ${etfPhrase(EINS)} Halal ETFs und Fonds aus meinem Vergleich; ob dein Halal ETF im freien Altersvorsorgedepot Flex dabei ist, siehst du ab 01.01.2027 über die ISIN.`;

const SCHLUSS = {
  titel: `Altersvorsorgedepot ohne Garantie: ${EINS.name}, Platz ${EINS_PLATZ} unter ${depotAnzahl} Depots`,
  knopfText: "Ich möchte starten",
  ziel: EINS.link!,
  partner: true,
  grund: SCHLUSS_GRUND,
};

const NameLink = ({ a }: { a: RohAnbieter }) =>
  a.link ? (
    <Base44Link href={a.link} partner>
      {a.name}*
    </Base44Link>
  ) : (
    <Base44Link href={DEPOT}>{a.name}</Base44Link>
  );

const Extern = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const AltersvorsorgeHalal = () => (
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
      schluss={<Base44Schluss {...SCHLUSS} anbieter={EINS.name} logo={EINS_LOGO} hinweis={RISIKO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09: erst der Pain Point, dann „Hier siehst du …“), danach die Antwort mit dem Hauptwort. Kein Halal-Urteil: Aussagen der Gremien mit Namen. */}
        <p data-hook="">
          Viele Muslime sorgen fürs Alter vor und wissen nicht, ob Riester, Betriebsrente oder Rentenversicherung für sie in Ordnung sind. Hier siehst du, was die Gremien sagen und was du ab 2027 selbst wählst.
        </p>
        <p data-antwort-zuerst="">
          Altersvorsorge halal hängt am Vertrag. Die IIFA nennt Versicherungen und Anleihen verboten, im freien Altersvorsorgedepot wählst du den Fonds selbst. Das gibt es ab 2027 bei {reihe(NAMEN)}.
        </p>
        <p>
          {EINS.name} liegt auf Platz {EINS_PLATZ} von {depotAnzahl} im <TL to={DEPOT}>Halal Depot Vergleich</TL>, mit Halal ETFs, Kosten und Zinsen aller Depots.
        </p>
      </Fliesstext>

      {/* SEO118-09: der frühe Block zeigt nur die Depots mit Altersvorsorgedepot; der allgemeine Block „Entdecke meine Top 3 …“ entfällt, damit die Top 3 nur einmal stehen. */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Altersvorsorgedepot: ${N} Depots aus ${depotAnzahl}`}
        knopfText="Zum Depot-Vergleich"
        ziel={DEPOT}
        logos={MIT_AVD.map((x) => ({ id: x.a.id, name: x.a.name, domain: x.a.domain }))}
        stelle="text-vorn"
      />

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul data-liste="kurz-gesagt">
            <li>
              <strong>Rentenversicherung:</strong> Die IIFA nennt den Versicherungsvertrag mit fester Prämie verboten und die genossenschaftliche Versicherung als Alternative.
            </li>
            <li>
              <strong>Riester:</strong> Ein Riester-Vertrag trägt eine Garantie. Das Altersvorsorgedepot ab 2027 ist das erste Produkt ohne Garantie.
            </li>
            <li>
              <strong>Betriebsrente:</strong> Sie läuft über Direktversicherung, Pensionskasse oder Pensionsfonds. Dein Arbeitgeber kann zusätzlich auf dein Altersvorsorgedepot einzahlen.
            </li>
            <li>
              <strong>Altersvorsorgedepot:</strong> Bei {reihe(NAMEN)} wählst du im freien Depot selbst. Der Staat zahlt bis zu {GRUNDZULAGE.hoechstens} € Zulage im Jahr.
            </li>
            <li>
              <strong>Start:</strong> Die Anbieter können die neuen Produkte ab dem 1. Januar 2027 anbieten.
            </li>
          </ul>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.rente.id}>{H.rente.text}</H2>
        <Fliesstext>
          <p>
            Eine private Rentenversicherung ist ein Versicherungsvertrag. Für Versicherungen hat die Internationale Islamische Fiqh-Akademie (IIFA) 1985 in{" "}
            <Extern href={IIFA_VERSICHERUNG}>Beschluss 9 (9/2)</Extern> entschieden.
          </p>
          <p>Die IIFA nennt den kommerziellen Versicherungsvertrag mit fester Prämie verboten. Als Alternative nennt sie die genossenschaftliche Versicherung.</p>
          <p>
            Dazu kommt, wo das Geld liegt. Anleihen nennen die IIFA in <Extern href={IIFA_ANLEIHEN}>Beschluss 60 (11/6)</Extern> und der AAOIFI in{" "}
            <Extern href={AAOIFI_21}>Standard 21</Extern> verboten, auch wenn der Staat sie ausgibt.
          </p>
          <p>
            Wann eine Versicherung für dich Pflicht ist und wann nicht, steht in <TL to="/blog/sind-versicherungen-haram">{beitragName("/blog/sind-versicherungen-haram")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.riester.id}>{H.riester.text}</H2>
        <Fliesstext>
          <p>
            Ein Riester-Vertrag trägt eine Garantie. Neu ist ab 2027 das Altersvorsorgedepot ohne Garantie, so nennt es das{" "}
            <Extern href={BMF_FAQ}>Bundesfinanzministerium</Extern>.
          </p>
          <p>Wie dein Riester-Vertrag das Geld anlegt, steht in deinen Vertragsunterlagen. Frag nach den Fonds oder Anleihen dahinter.</p>
          <p>
            Riester ist freiwillig. <Extern href={ISLAMQA_RENTENKASSE}>IslamQA (Antwort 125698)</Extern> nennt eine freiwillige Rentenkasse nicht erlaubt, weil sie auf
            Ungewissheit beruht und das Geld in Zinsbanken liegt. Pflichtbeiträge nennt die Antwort unbedenklich.
          </p>
          <p>Beim Altersvorsorgedepot entscheidest du selbst, welchen Fonds du kaufst. Ob dir das für deine Altersvorsorge reicht, klärst du mit deinem Gelehrten.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bav.id}>{H.bav.text}</H2>
        <Fliesstext>
          <p>Die betriebliche Altersvorsorge läuft über Direktversicherung, Pensionskasse oder Pensionsfonds. Diese drei Wege fördert der Staat, so das Bundesfinanzministerium.</p>
          <p>Das Altersvorsorgedepot ist kein neuer Weg der Betriebsrente. Dein Arbeitgeber kann aber auf dein Altersvorsorgedepot einzahlen. Viele Tarifverträge sehen das vor.</p>
          <p>Frag deinen Arbeitgeber, wo das Geld deiner Betriebsrente liegt und ob es ein Versicherungsvertrag ist. Für Versicherung und Anleihen gelten die Beschlüsse oben.</p>
        </Fliesstext>
      </section>

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.depot.id}>{H.depot.text}</H2>
        <Fliesstext>
          <p>
            Ein Altersvorsorgedepot hat keine Garantie. Du zahlst ein, der Anbieter legt in Fonds und ETFs an, der Staat gibt Zulage. Eine Positivliste zählt abschließend auf, was
            erlaubt ist.
          </p>
          <p>Einzelaktien sind nicht dabei. Smartbroker+ nennt ETFs und Fonds bis Risikoklasse 5 und EU-Staatsanleihen.</p>
          <p>
            Das Standarddepot hat zwei Fonds: einen mit mehr Chancen und einen vorsichtigen. Bei {reihe(NAMEN)} ist der vorsichtige ein Anleihen-ETF, vor der Rente wird in ihn
            umgeschichtet.
          </p>
          <p>
            Anleihen nennen IIFA und AAOIFI verboten. Wer keinen Anleihen-ETF will, nimmt das freie Depot: bei flatex Flex, bei Smartbroker+ das freie Altersvorsorgedepot, bei Scalable
            Capital Selbst entscheiden.
          </p>
          <p>
            Im freien Depot suchst du deinen Halal ETF über die ISIN und siehst beim Anbieter, ob er dabei ist. Welche Halal ETFs es gibt, steht in{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.anbieter.id}>{H.anbieter.text}</H2>
        <Fliesstext>
          <p>
            Bei {N} Depots aus unserem Vergleich steht das Altersvorsorgedepot auf der Seite des Anbieters. Platz und Halal ETFs und Fonds sind die Werte des normalen Depots im
            Vergleich.
          </p>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="altersvorsorgedepot-vergleich">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung={`${N} Depots aus unserem Vergleich mit Altersvorsorgedepot, mit Platz, Halal ETFs und Fonds, Modellen und Start`}
            spalten={["Platz", "Halal ETFs und Fonds", "Modelle", "Start"]}
            zeilen={MIT_AVD.map(({ a, k }) => ({
              schluessel: a.id,
              merkmal: <NameLink a={a} />,
              werte: [`${platzIm(a)} von ${depotAnzahl}`, `${etfVon(a).x} von ${etfVon(a).y}`, k.modelle, k.start],
            }))}
            quelle={`Platz und Halal ETFs und Fonds aus unserem Depot-Vergleich, Stand ${DATEN_STAND}. Modelle und Start von den Seiten der Anbieter, gelesen am ${ABRUF}.`}
          />
        </div>
        <div className={TABELLE_KLASSE} data-liste="altersvorsorgedepot-kosten">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung="Was du je Altersvorsorgedepot kaufen kannst und was es kostet"
            spalten={["Was du kaufst", "Kosten"]}
            zeilen={MIT_AVD.map(({ a, k }) => ({ schluessel: a.id, merkmal: a.name, werte: [k.auswahl, k.kosten] }))}
            quelle={`Seiten der Anbieter zum Altersvorsorgedepot, gelesen am ${ABRUF}.`}
          />
        </div>
        {DATEN_AUSSAGEN.ersterIstFlatex && (
          <Fliesstext>
            <p>
              <span data-flatex-risiko>{FLATEX_RISIKO}</span>
            </p>
          </Fliesstext>
        )}
      </section>

      <section>
        <H2 id={H.zulage.id}>{H.zulage.text}</H2>
        <Fliesstext>
          <p>
            Der Staat zahlt bis {GRUNDZULAGE.stufe1Bis} € Eigenbeitrag im Jahr 50 Cent je Euro und bis {GRUNDZULAGE.stufe2Bis.toLocaleString("de-DE")} € weitere 25 Cent. Das sind
            höchstens {GRUNDZULAGE.hoechstens} € Grundzulage im Jahr.
          </p>
          <p>
            Für jedes Kind kommen bis {KINDERZULAGE.hoechstensJeKind} € Kinderzulage dazu. Unter 25 gibt es einmal {BERUFSEINSTEIGER_BONUS} €. Du zahlst mindestens 10 € im Monat ein.
          </p>
          <p>Rechne mit deinen Zahlen. Die Rendite wählst du selbst, sie ist eine Annahme.</p>
        </Fliesstext>
        <AltersvorsorgeRechner vergleichSatz={RENDITE_SATZ} />
        <Fliesstext>
          <p>
            Die Zulage bekommst du als Arbeitnehmer, Auszubildender, Minijobber ohne Befreiung, Beamter oder Selbstständiger mit Steuererklärung. Das Finanzamt prüft zusätzlich, ob dir
            ein Steuervorteil über die Zulage hinaus zusteht.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.auszahlung.id}>{H.auszahlung.text}</H2>
        <Fliesstext>
          <p>Die Auszahlung beginnt frühestens mit 65 und spätestens mit 70 Jahren. Zu Beginn wählst du zwischen einer lebenslangen Leibrente und einem Auszahlungsplan.</p>
          <p>Der Auszahlungsplan läuft mindestens bis zum 85. Lebensjahr. Was dann noch im Depot liegt, ist vererbbar. Bis zu 30 % des Kapitals kannst du zu Beginn auf einmal nehmen.</p>
          <p>Versteuert wird erst die Auszahlung, mit deinem persönlichen Steuersatz. In der Ansparphase bleiben Erträge steuerfrei.</p>
          <p>Welche Form du nimmst, entscheidest du erst mit 65 bis 70. Bis dahin zählt für dich als Muslim, was im Depot liegt.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.wechsel.id}>{H.wechsel.text}</H2>
        <Fliesstext>
          <p>Dein Riester-Vertrag bleibt mit Bestandsschutz bestehen, du musst ihn nicht kündigen. Du kannst in einen neuen Vertrag wechseln, ohne die bisherige Förderung zurückzuzahlen.</p>
          <p>Dabei können Wechsel-, Abschluss- und Vertriebskosten anfallen. Frag deinen Anbieter vorher nach den Kosten. Beim Wechsel wählst du ein Altersvorsorgedepot oder ein Garantieprodukt.</p>
          <p>Ein Rürup-Vertrag lässt sich nicht übertragen. Als Muslim prüfst du vor dem Wechsel, ob dein alter Vertrag eine Versicherung ist und was im neuen Depot liegt.</p>
        </Fliesstext>
      </section>

      {/* SEO118-09: kein Aufruf direkt zu Platz 1 im Text; der Top-3-Block steht oben, der Grund für das erste Depot mit Altersvorsorgedepot im Schluss. */}

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>Versicherungen und Anleihen nennt die IIFA verboten, Anleihen auch die AAOIFI. Im freien Altersvorsorgedepot wählst du den Fonds selbst, bei der Zulage gibt es bis zu {GRUNDZULAGE.hoechstens} € im Jahr.</p>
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
export default AltersvorsorgeHalal;
