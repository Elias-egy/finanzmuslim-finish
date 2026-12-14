import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, MATCH_ZIEL, RuhigeTabelle, brotkrumenSchema, faqSchema, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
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
import { TITELBILD_F_JPG } from "@/data/titelbilder";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { FLATEX_RISIKO, FLATEX_SPARPLAN_KOSTEN, FLATEX_VERWAHR, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_RECHTS } from "@/pages/blog/aufrufEnde";

const QUELLEN_LISTE = quellenVon("kinderdepot");

/**
 * /blog/kinderdepot, neu am 08.12.2026 (SEO117 Runde 5, Bau-Helfer A). Elias' Ja: raw/2026-12-08-elias-seo117-21-semrush-ja-kuendigen-in-zwei-tagen.md,
 * Entwurf Vault data/seo/seo117/writer/kinderdepot-fassung.md. Hauptwort „kinderdepot“ (Semrush DE 3.600, KD 16), Nebenwort „junior depot“ (2.900).
 * Spur Muslime (Elias SEO117-20; Hauptsitzung 08.12.: „Zins-Einstellung und Halal-Angebot je Depot gehören zur Antwort“): muslimische Eltern, Leserfrage KF 36.
 *
 * Nur Depots aus unserem Vergleich, deren Kinderdepot auf der Seite des Anbieters steht (gelesen per curl am 08.12.2026, Seitentext im Vault
 * data/seo/seo117/writer/belege/ und data/seo/seo117/r5/belege/): flatex, Scalable Capital, Traders Place. Platz und Halal ETFs kommen aus dem Depot-Vergleich
 * (Depot des Anbieters), alles zum Kinderdepot aus KINDERDEPOTS unten, jede Zeile mit Fundstelle. Nicht belegt und darum nicht auf der Seite: S Broker, DKB,
 * comdirect, Consorsbank, Trade Republic (Seite zum Kinderdepot bei Trade Republic nicht auffindbar, 13.12.2026); was der Broker mit 18 umstellt.
 * Umbau GS1 Nr. 9 (13.12.2026): Frühstart-Rente als eigener Abschnitt, Gesetz seit 16.10.2026 beschlossen (BMF-FAQ „Fragen und Antworten zur Frühstartrente“, Stand der Seite 22.10.2026,
 * per curl gelesen 13.12.2026, Text im Vault data/seo/seo119/bau/kinder-bmf-fruehstartrente-2026-12-13.txt). Halal-Einordnung der Frühstart-Rente selbst: keine Gelehrten-Aussage gefunden, darum nur
 * die Bausteine des Vertrags (BMF) und die IIFA zu Anleihen (Beschluss 60, iifa-aifi.org/en/32428.html), zugeschrieben.
 * Grundfreibetrag aus § 32a Abs. 1 Satz 2 Nr. 1 EStG (gesetze-im-internet.de, gelesen 08.12.2026: „bis 12 348 Euro (Grundfreibetrag): 0“, ab Veranlagungszeitraum 2026).
 * flatex (financeAds, 30.11.2026): Risikohinweis an jedem Knopf zu flatex, Fußnote bei „0 €“ Depot, Kostenhinweis beim Sparplan, kein „am besten für“.
 */

const PFAD = "/blog/kinderdepot";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "08.12.2026", iso: "2026-12-08T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const DATEN_STAND = "06.12.2026";
const ABRUF = "08.12.2026";
const RECHTSHINWEIS = "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Keine Steuerberatung.";
/** § 32a Abs. 1 Satz 2 Nr. 1 EStG, Veranlagungszeitraum 2026. */
export const GRUNDFREIBETRAG = "12.348 €";
/** § 20 Abs. 9 EStG, Sparer-Pauschbetrag je Person. */
export const SPARER_PAUSCHBETRAG = "1.000 €";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Kinderdepot je Anbieter, gelesen am 08.12.2026                      */
/* ------------------------------------------------------------------ */

type Kinderdepot = {
  /** Kennung im Depot-Vergleich */
  id: string;
  /** Was die Eltern brauchen */
  brauchst: string;
  /** Zinsen aufs Guthaben im Kinderdepot */
  zinsen: string;
  /** Kosten im Kinderdepot */
  kosten: string;
  /** Was du im Kinderdepot kaufst */
  angebot: string;
  /** Fundstellen (Seite des Kinderdepots, Zinsen) */
  quelle: { kinderdepot: string; zinsen: string };
};

/**
 * flatex: flatex.de/kinderdepot/ „Voraussetzung für ein Kinderdepot ist, das alle Erziehungsberechtigen jeweils ein eigenes flatex Depot besitzen.“, „Das Depot selbst ist
 *   kostenfrei.“, „Für ein Kinderdepot können alle Produkte gehandelt werden, die … als Aktien oder Standardprodukte klassifiziert sind – dazu zählen Aktien, ETFs, Fonds,
 *   Anleihen und entsprechende Sparpläne“; Zins: Preis- und Leistungsverzeichnis für Kunden der Marke flatex, gültig ab 20.11.2026, „Cash-Konto Zinssätze … Guthabenzins
 *   (freibleibend) 0,00 % p. a.“ (gilt für alle flatex Kunden, kein eigenes Verzeichnis für Kinder).
 * Scalable Capital: de.scalable.capital/kinderdepot (leitet auf /kinderkonto) „Eröffnen Sie zuerst ein Konto für alle Sorgeberechtigten. Dann können Sie ein Kinderdepot
 *   erstellen.“, „Alle Broker-Modelle: 0 € für Sparplanausführungen“, „Gebührenfreie Sparpläne auf ETFs & Co.“, „Guthaben *2,60 % Zinsen p.a. auf unbegrenztes Tagesgeld,
 *   Verrechnungskonten gemäß Zinsübersicht“, dazu Festgeld 3,25 %; Zinsübersicht de.scalable.capital/zinsuebersicht „Verrechnungskonten 0 % p.a.“ (mit und ohne PRIME+).
 * Traders Place: tradersplace.de/angebot/uebersicht/kinderdepot „Die Sorgeberechtigten eröffnen online ein Kinderdepot auf den Namen des Kindes.“, „Depotführung: 0 € –
 *   keine Depotgebühren für das Kinderdepot“, „Kleinstorders bis 500 € Volumen: Mindermengenzuschlag 0,95 € pro Order“, „Mehr als 2.000 ETFs, über 100 Fonds und über 1.300
 *   Aktien“; Zins: tradersplace.de/konditionen (abgerufen 09.12.2026) „EUR-Verrechnungskonto Guthabenzinssatz 0% p.a.“ (Konditionen für alle Depots, keine eigene Zeile für Kinder).
 */
export const KINDERDEPOTS: Kinderdepot[] = [
  {
    id: "flatex-depot",
    brauchst: "Beide Eltern brauchen je ein eigenes flatex Depot.",
    zinsen: "Cash-Konto 0 % Zinsen. Du musst nichts einstellen.",
    kosten: `Depot 0 € (${FLATEX_VERWAHR}), Sparplan 0,00 € ${FLATEX_SPARPLAN_KOSTEN}`,
    angebot: "Aktien, ETFs, Fonds und Anleihen, keine Krypto",
    quelle: { kinderdepot: "https://www.flatex.de/kinderdepot/", zinsen: "https://konto.flatex.de/formularcenter_bank/public/1300100.pdf" },
  },
  {
    id: "scalable-capital-free-broker",
    brauchst: "Zuerst ein Konto für alle Sorgeberechtigten.",
    zinsen: "Verrechnungskonto 0 % Zinsen. Tagesgeld und Festgeld eröffnest du nicht.",
    kosten: "Sparplan 0 € je Ausführung",
    angebot: "Sparpläne auf ETFs, ab 1 €",
    quelle: { kinderdepot: "https://de.scalable.capital/kinderkonto", zinsen: "https://de.scalable.capital/zinsuebersicht" },
  },
  {
    id: "traders-place-depot",
    brauchst: "Die Eltern eröffnen es online auf den Namen des Kindes.",
    zinsen: "Verrechnungskonto 0 % Zinsen. Das Zinskonto eröffnest du nicht.",
    kosten: "Depot 0 €, Order 0 €, bis 500 € Ordervolumen 0,95 €",
    angebot: "mehr als 2.000 ETFs, über 100 Fonds und über 1.300 Aktien",
    quelle: { kinderdepot: "https://tradersplace.de/angebot/uebersicht/kinderdepot", zinsen: "https://tradersplace.de/konditionen" },
  },
];

/* ------------------------------------------------------------------ */
/* Daten aus dem Depot-Vergleich                                       */
/* ------------------------------------------------------------------ */

const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}` : (teile[0] ?? ""));
const etfPhrase = (a: RohAnbieter) => (etfVon(a).x === etfVon(a).y ? `alle ${etfVon(a).y}` : `${etfVon(a).x} der ${etfVon(a).y}`);
const etfVon = (a: RohAnbieter) => {
  const e = anzahl(a, "halalEtfsFonds");
  if (!e) throw new Error(`Halal ETFs fehlen: ${a.name}`);
  return e;
};

/** Die Depots mit Kinderdepot in der Reihenfolge des Depot-Vergleichs, je mit ihrer Zeile aus KINDERDEPOTS. */
export const MIT_KINDERDEPOT: { a: RohAnbieter; k: Kinderdepot }[] = depotReihe
  .map((a) => ({ a, k: KINDERDEPOTS.find((k) => k.id === a.id) }))
  .filter((x): x is { a: RohAnbieter; k: Kinderdepot } => Boolean(x.k));
const N = MIT_KINDERDEPOT.length;
const NAMEN = MIT_KINDERDEPOT.map((x) => x.a.name);
/** Der bestplatzierte Partner mit Kinderdepot: Ziel der Aufrufe (Platz 1 des Vergleichs, S Broker, hat kein belegtes Kinderdepot). */
const ERSTER = MIT_KINDERDEPOT[0];
const EINS = ERSTER.a;
const EINS_LOGO = { id: EINS.id, name: EINS.name, domain: EINS.domain };
const EINS_PLATZ = platzIm(EINS);
const EINS_FLATEX = istFlatexLink(EINS.link);
const RISIKO = EINS_FLATEX ? <span data-flatex-risiko>{FLATEX_RISIKO}</span> : undefined;
const NACH_ETF = [...MIT_KINDERDEPOT].sort((p, q) => etfVon(q.a).x - etfVon(p.a).x || platzIm(p.a) - platzIm(q.a));

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test kinderdepot.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** alle drei Depots stehen im Vergleich, lassen sich ohne Zinsen nutzen und haben einen Partnerlink */
  alleImVergleich: N === KINDERDEPOTS.length && N === 3 && MIT_KINDERDEPOT.every((x) => x.a.werte.zinsfreiAbStart === "gut" && Boolean(x.a.link)),
  /** der erste mit Kinderdepot ist flatex (Texte zu Risikohinweis und Kinderdepot aus dem eigenen Depot heraus) */
  ersterIstFlatex: istFlatexDepot(EINS.id) && EINS_FLATEX,
  /** Platz 1 des Vergleichs hat kein belegtes Kinderdepot (sonst wäre er Ziel der Aufrufe) */
  platzEinsOhneKinderdepot: !KINDERDEPOTS.some((k) => k.id === depotReihe[0].id),
};

/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/** H1 und Title beginnen mit der Adresse (S-TITEL-ADRESSE), Jahr darin, unter 60 Zeichen. */
export const TITEL = "Kinderdepot 2026: Geld fürs Kind anlegen ohne Zinsen";
export const TITLE_TAG = TITEL;
export const META = `Kinderdepot für muslimische Eltern: Bei ${N} Depots aus unserem Vergleich spart dein Kind ohne Zinsen. So eröffnest du es und nutzt seinen Freibetrag von ${SPARER_PAUSCHBETRAG}.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Kinderdepot" },
  was: { id: "was-ist-ein-kinderdepot", text: "Was ist ein Kinderdepot?" },
  muslim: { id: "kinderdepot-als-muslim", text: "Kinderdepot als Muslim: Worauf achtest du?" },
  fruehstart: { id: "fruehstart-rente-halal", text: "Frühstart-Rente: Ist sie halal?" },
  eroeffnen: { id: "kinderdepot-eroeffnen", text: "Wie eröffnest du ein Kinderdepot?" },
  etf: { id: "welche-etf-fuer-kinderdepot", text: "ETF Sparplan für Kinder: Welche Halal ETFs?" },
  oder: { id: "kinderdepot-oder-eigenes-depot", text: "Kinderdepot oder eigenes Depot?" },
  steuer: { id: "kinderdepot-steuer", text: "Welche Steuern gelten beim Kinderdepot?" },
  achtzehn: { id: "kinderdepot-mit-18", text: "Was passiert mit dem Kinderdepot, wenn dein Kind 18 wird?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zum Kinderdepot" },
};

const INHALT: InhaltEintrag[] = Object.values(H).map((h) => ({ id: h.id, titel: h.text }));

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const scalable = MIT_KINDERDEPOT.find((x) => x.a.id === "scalable-capital-free-broker");

/** § 1642 BGB, gelesen per curl am 09.12.2026 (Vault data/seo/seo118/r11a/bgb-1642.html). */
export const BGB_1642 = "https://www.gesetze-im-internet.de/bgb/__1642.html";
/** § 1626 BGB, gelesen per curl am 09.12.2026. */
export const BGB_1626 = "https://www.gesetze-im-internet.de/bgb/__1626.html";
/** Fragen und Antworten des Bundesfinanzministeriums zur Frühstartrente (Stand der Seite 22.10.2026, gelesen am 13.12.2026). */
export const BMF_FRUEHSTART = "https://www.bundesfinanzministerium.de/Content/DE/FAQ/fruehstart-rente.html";
/** Internationale Islamische Fiqh-Akademie, Beschluss 60 (11/6) zu Anleihen. */
export const IIFA_ANLEIHEN = "https://iifa-aifi.org/en/32428.html";
const FRUEHSTART_PFAD = "/blog/altersvorsorge-halal";

const FRAGEN: Frage[] = [
  /*
   * SEO118 R11 A1a: KI-Frage wortgleich (ai-visibility.md Abschnitt 4, ChatGPT nannte uns nicht). Antwort aus den Daten: Zahl der Depots mit Kinderdepot, das erste
   * in der Reihenfolge des Vergleichs mit Platz k von n (flatex nie „vorn“, flatexHinweise), Halal ETFs mit etfPhrase. Kein Halal-Urteil, „Kinderdepot“ einmal je Antwort (STUFFING).
   */
  {
    frage: "Wie kann ich als Muslim für meine Kinder Geld anlegen?",
    antwort: [
      `Du legst es in einem Kinderdepot auf den Namen deines Kindes an, ohne Zinsen aufs Guthaben. ${N} Depots aus unserem Vergleich bieten das, ${EINS.name} auf Platz ${EINS_PLATZ} von ${depotAnzahl}.`,
      `Ein Sparplan legt dort jeden Monat einen festen Betrag an. Bei ${NACH_ETF[0].a.name} kaufst du ${etfPhrase(NACH_ETF[0].a)} Halal ETFs und Fonds aus unserem Vergleich.`,
    ],
  },
  /* SEO118 R11 A1b: ChatGPT-Prüfung messung-runde5 Abschnitt 3 (Eigentum, §§ 1626 und 1642 BGB, Wortlaut per curl 09.12.2026, Vault data/seo/seo118/r11a/). */
  {
    frage: "Wem gehört das Geld im Kinderdepot?",
    antwort: [
      <>
        Das Geld gehört deinem Kind, du verwaltest es als Elternteil bis zum 18. Geburtstag. Zur elterlichen Sorge gehört nach{" "}
        <a href={BGB_1626} target="_blank" rel="noopener noreferrer">
          § 1626 BGB
        </a>{" "}
        auch die Sorge für das Vermögen des Kindes.
      </>,
      <>
        Geld, das nicht für Ausgaben bereitliegen muss, legen die Eltern nach den Grundsätzen einer wirtschaftlichen Vermögensverwaltung an, so steht es in{" "}
        <a href={BGB_1642} target="_blank" rel="noopener noreferrer">
          § 1642 BGB
        </a>
        .
      </>,
    ],
  },
  {
    frage: "Können Großeltern ein Kinderdepot eröffnen?",
    antwort: [
      `Nein, eröffnen dürfen nur die Eltern mit Sorgerecht.${scalable ? ` Bei ${scalable.a.name} können Familie und Freunde aber als Sparpaten mit einzahlen.` : ""}`,
    ],
  },
  {
    frage: "Wer entscheidet im Kinderdepot, was gekauft wird?",
    antwort: ["Bis zum 18. Geburtstag verwalten die Eltern das Depot. Bei flatex und Traders Place kann dein Kind es mit eigenem Zugang ansehen, aber nichts kaufen oder verkaufen."],
  },
  {
    frage: "Wie viele Kinderdepots kann ich eröffnen?",
    antwort: ["Bei flatex eins je Kind. Hast du mehrere Kinder, eröffnest du für jedes ein eigenes, eins nach dem anderen."],
  },
  {
    frage: "Bekommt mein Kind die Frühstart-Rente im Kinderdepot?",
    antwort: [
      <>
        Nein. Ein bestehendes Kinderdepot kann sie nicht aufnehmen, sie geht nur in einen neuen Standarddepot-Vertrag ab 2027. Das steht beim{" "}
        <a href={BMF_FRUEHSTART} target="_blank" rel="noopener noreferrer">
          Bundesfinanzministerium
        </a>
        .
      </>,
    ],
  },
  ...(scalable
    ? [
        {
          frage: "Wie läuft das Kinderdepot bei Scalable Capital?",
          antwort: [
            `Zuerst eröffnen alle Sorgeberechtigten ein Konto bei ${scalable.a.name}, dann legst du das Kinderdepot an. Das Verrechnungskonto hat ${scalable.k.zinsen.split(".")[0].replace("Verrechnungskonto ", "")}, die Sparplanausführung kostet 0 €.`,
            "Tagesgeld und Festgeld eröffnest du nicht mit.",
          ],
        } as Frage,
      ]
    : []),
  {
    frage: "Ist ein Kinderdepot halal?",
    antwort: [`Für das Kinderdepot gilt dasselbe wie für dein Depot. ${DEPOT_HALAL_SATZ}`, `Bei ${reihe(NAMEN)} hat das Verrechnungskonto 0 % Zinsen.`],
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
/* Schluss                                                             */
/* ------------------------------------------------------------------ */

/**
 * Warum der Knopf zu diesem Depot führt (Elias SEO118-09: Platz 1 direkt nur mit Begründung). Der Knopf führt zum ersten Depot mit belegtem Kinderdepot (nicht zu Platz 1 des
 * Vergleichs, S Broker hat kein belegtes Kinderdepot), darum steht hier nicht PLATZ_EINS_GRUND_DEPOT, sondern der Grund aus den Daten dieser Seite.
 */
/* GS2 (14.12.2026): Prüfer-Fund, flatex untersagt „liegt vorn“ (financeAds 30.11.2026, flatex-compliance/LIESMICH.md Z. 11). */
export const SCHLUSS_GRUND = `Unter den ${N} Kinderdepots ohne Zinsen in meinem Vergleich für Muslime steht ${EINS.name} im Depot-Vergleich auf Platz ${EINS_PLATZ} von ${depotAnzahl}. Das Verrechnungskonto zahlt 0 % Zinsen, und du kaufst ${etfPhrase(EINS)} Halal ETFs und Fonds.`;

const SCHLUSS = {
  titel: `Kinderdepot ohne Zinsen: ${EINS.name}, Platz ${EINS_PLATZ} unter ${depotAnzahl} Depots`,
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

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const Kinderdepot = () => (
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
        {/* Hook (Elias SEO118-09: erst der Pain Point der Eltern, dann „Hier siehst du …“), danach die Antwort mit dem Hauptwort (Depots aus dem Vergleich mit Kinderdepot). */}
        <p data-hook="">
          Viele muslimische Eltern wollen für ihr Kind sparen, aber ohne Zinsen. Hier siehst du, bei welchen Depots dein Kind ohne Zinsen aufs Guthaben spart.
        </p>
        <p data-antwort-zuerst="">
          Ein Kinderdepot ist ein Depot auf den Namen deines Kindes, das du als Elternteil eröffnest und führst. Bei {reihe(NAMEN)} hat es 0 % Zinsen aufs
          Verrechnungskonto.
        </p>
        <p>
          Alle drei stehen in unserem Depot-Vergleich, {EINS.name} auf Platz {EINS_PLATZ} von {depotAnzahl}. Das beste Depot, um als Muslim langfristig ein gutes Portfolio
          aufzubauen, findest du im <TL to={DEPOT}>Halal Depot Vergleich</TL>.
        </p>
      </Fliesstext>

      {/* SEO118-09: Hier bleibt der frühe Block, weil er nur die Depots mit Kinderdepot zeigt; der allgemeine Block „Entdecke meine Top 3 …“ entfällt, damit die Top 3 nur einmal stehen. */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Kinderdepot ohne Zinsen: ${N} Depots aus ${depotAnzahl}`}
        knopfText="Zum Depot-Vergleich"
        ziel={DEPOT}
        logos={MIT_KINDERDEPOT.map((x) => ({ id: x.a.id, name: x.a.name, domain: x.a.domain }))}
        stelle="text-vorn"
      />

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <Fliesstext>
          <ul data-liste="kurz-gesagt">
            <li>
              <strong>Wer eröffnet:</strong> nur die Eltern mit Sorgerecht. Das Geld gehört deinem Kind.
            </li>
            <li>
              <strong>Ohne Zinsen:</strong> Bei allen {N} Depots hier hat das Verrechnungskonto 0 % Zinsen.
            </li>
            <li>
              <strong>Halal ETFs:</strong> Bei {NACH_ETF[0].a.name} kaufst du {etfPhrase(NACH_ETF[0].a)} Halal ETFs und Fonds aus unserem Vergleich.
            </li>
            <li>
              <strong>Steuer:</strong> Dein Kind hat einen eigenen Freibetrag von {SPARER_PAUSCHBETRAG} im Jahr.
            </li>
            <li>
              <strong>Mit 18:</strong> Dann entscheidet dein Kind selbst über sein Depot.
            </li>
            <li>
              <strong>Frühstart-Rente:</strong> Die 10 € im Monat vom Staat gehen nicht ins Kinderdepot, sondern in einen eigenen Vertrag. <a href={`#${H.fruehstart.id}`}>So passt sie dazu</a>.
            </li>
          </ul>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="kinderdepot-vergleich">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung={`${N} Depots aus unserem Vergleich mit Kinderdepot, mit Platz, Halal ETFs und Fonds und Zinsen aufs Guthaben`}
            spalten={["Platz", "Halal ETFs und Fonds", "Zinsen aufs Guthaben"]}
            zeilen={MIT_KINDERDEPOT.map(({ a, k }) => ({
              schluessel: a.id,
              merkmal: a.name,
              werte: [`${platzIm(a)} von ${depotAnzahl}`, `${etfVon(a).x} von ${etfVon(a).y}`, k.zinsen],
            }))}
            quelle={`Platz und Halal ETFs und Fonds aus unserem Depot-Vergleich (Depot des Anbieters), Stand ${DATEN_STAND}. Zinsen aus Preisverzeichnis und Zinsübersicht der Anbieter, gelesen am ${ABRUF}.`}
          />
        </div>
      </section>

      <Base44SatzAufruf
        frage={`Welches Kinderdepot ohne Zinsen passt zu deinem Kind? ${depotAnzahl} Depots im Vergleich:`}
        linkText={ANKER_VERGLEICH[DEPOT]}
        ziel={DEPOT}
        stelle="text-vorn"
      />

      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>Ein Kinderdepot, auch Junior Depot genannt, ist ein Wertpapierdepot auf den Namen deines Kindes. Das Geld darin gehört deinem Kind.</p>
          <p>
            Du als Elternteil eröffnest es, legst die Sparpläne an und entscheidest, was gekauft wird. Bei flatex und Traders Place bekommt dein Kind einen eigenen Zugang und
            kann sein Depot ansehen.
          </p>
          <p>Was du einzahlst, ist ein Geschenk an dein Kind.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.muslim.id}>{H.muslim.text}</H2>
        <Fliesstext>
          <p>Für das Kinderdepot gilt dasselbe wie für dein eigenes Depot. {DEPOT_HALAL_SATZ}</p>
          {scalable && (
            <p>
              Manche Anbieter werben beim Kinderdepot mit Zinsen. {scalable.a.name} zeigt auf der Seite zum Kinderdepot Tagesgeld und Festgeld. Diese Konten eröffnest du nicht mit,
              für den Sparplan brauchst du sie nicht.
            </p>
          )}
          <p>
            Warum Zinsen für dich ein Thema sind, steht in <TL to="/blog/zinsen-im-islam">{beitragName("/blog/zinsen-im-islam")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.fruehstart.id}>{H.fruehstart.text}</H2>
        <Fliesstext>
          <p data-antwort-fruehstart="">
            Die Frühstart-Rente zahlt der Staat ab 2027 für jedes Kind von 6 bis 18 Jahren: 10 € im Monat in einen Standarddepot-Vertrag. Ob sie für dich passt, hängt an den zwei
            Fonds, die der Anbieter in diesen Vertrag legt.
          </p>
          <ul data-liste="fruehstart-rente">
            <li>
              <strong>Seit wann:</strong> Der Bundestag hat das Gesetz am 16. Oktober 2026 beschlossen. Es startet am 1. Januar 2027 mit den Jahrgängen 2020 und 2021.
            </li>
            <li>
              <strong>Dein Kinderdepot reicht nicht:</strong> Du brauchst einen neuen Vertrag. Ein bestehendes Kinderdepot kann die Zahlung nicht aufnehmen.
            </li>
            <li>
              <strong>Zwei Fonds:</strong> Einer legt vorsichtig an, einer mit mehr Risiko. Du darfst bis zu 100 % in den Fonds mit mehr Risiko legen.
            </li>
            <li>
              <strong>Bis 65 gebunden:</strong> Die Förderung und ihre Erträge kommen nicht vor dem 65. Geburtstag heraus. Dein Kinderdepot bleibt jederzeit frei.
            </li>
          </ul>
          <p>Welche Fonds es sind, legt der Anbieter fest. Das Bundesfinanzministerium nennt Aktien- oder Anleihenfonds und entsprechende ETFs, Einzelaktien gibt es nicht.</p>
          <p>
            Die Internationale Islamische Fiqh-Akademie nennt verzinste Anleihen in{" "}
            <a href={IIFA_ANLEIHEN} target="_blank" rel="noopener noreferrer">
              Beschluss 60
            </a>{" "}
            verboten. Frag den Anbieter vor dem Vertrag, was im vorsichtigen Fonds steckt, und besprich es mit deinem Gelehrten.
          </p>
          <p>
            Die Zahlen des Staates stehen in den{" "}
            <a href={BMF_FRUEHSTART} target="_blank" rel="noopener noreferrer">
              Fragen und Antworten des Bundesfinanzministeriums
            </a>
            . Welche Depots 2027 einen Vertrag anbieten, steht in <TL to={FRUEHSTART_PFAD}>Altersvorsorge halal</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.eroeffnen.id}>{H.eroeffnen.text}</H2>
        <Fliesstext>
          <ol data-liste="schritte">
            <li>
              <strong>Eigenes Depot.</strong> Bei flatex brauchen beide Eltern ein eigenes flatex Depot, bei Scalable Capital ein Konto für alle Sorgeberechtigten. Wie du deins
              eröffnest, steht in <TL to="/blog/depot-eroeffnen">{beitragName("/blog/depot-eroeffnen")}</TL>.
            </li>
            <li>
              <strong>Kinderdepot beantragen.</strong> Bei flatex gibst du die Daten deines Kindes an und lädst die Geburtsurkunde hoch.
            </li>
            <li>
              <strong>Zweiter Elternteil stimmt zu.</strong> Bei gemeinsamem Sorgerecht stimmen beide zu, erst dann schaltet flatex das Kinderdepot frei.
            </li>
            <li>
              <strong>Zinsen auslassen.</strong> Kein Tagesgeld, kein Festgeld, kein Zinskonto.
            </li>
            <li>
              <strong>Freistellungsauftrag und Sparplan.</strong> Stell den Freistellungsauftrag für dein Kind und leg den Sparplan an.
            </li>
          </ol>
        </Fliesstext>
        <div className={TABELLE_KLASSE} data-liste="kinderdepot-eroeffnen">
          <RuhigeTabelle
            merkmalTitel="Depot"
            beschriftung="Was die Eltern zur Eröffnung je Depot brauchen und was das Depot fürs Kind kostet"
            spalten={["Was du brauchst", "Kosten im Kinderdepot"]}
            zeilen={MIT_KINDERDEPOT.map(({ a, k }) => ({ schluessel: a.id, merkmal: <NameLink a={a} />, werte: [k.brauchst, k.kosten] }))}
            quelle={`Seiten der Anbieter zum Kinderdepot, gelesen am ${ABRUF}.`}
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
        <H2 id={H.etf.id}>{H.etf.text}</H2>
        <Fliesstext>
          <p>Bis dein Kind 18 ist, hast du viele Jahre Zeit. Darum passt ein Sparplan für Kinder, der jeden Monat einen festen Betrag in einen Halal ETF legt.</p>
          <p>Wie bei deinem eigenen Depot fragst du zuerst: Wo kann ich meine Halal ETFs überhaupt kaufen?</p>
          <p>
            Im Depot der Anbieter kaufst du {reihe(NACH_ETF.map((x) => `bei ${x.a.name} ${etfVon(x.a).x}`))} der {etfVon(EINS).y} Halal ETFs und Fonds aus unserem Vergleich.
          </p>
          <ul data-liste="angebot-kinderdepot">
            {MIT_KINDERDEPOT.map(({ a, k }) => (
              <li key={a.id}>
                <strong>Bei {a.name}:</strong> {k.angebot}.
              </li>
            ))}
          </ul>
          <p>
            Such deinen Halal ETF vor dem Sparplan über die ISIN. Welche Halal ETFs es gibt und was sie kosten, steht in{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.oder.id}>{H.oder.text}</H2>
        {/* Register C8: Frage-Antwort-Tabellen werden Text. */}
        <Fliesstext>
          <ul data-liste="kinderdepot-oder-eigenes">
            <li>
              <strong>Wem gehört das Geld?</strong> Im Kinderdepot deinem Kind, in deinem Depot dir.
            </li>
            <li>
              <strong>Freibetrag:</strong> Im Kinderdepot gilt der eigene Freibetrag deines Kindes von {SPARER_PAUSCHBETRAG}, deiner bleibt frei.
            </li>
            <li>
              <strong>Mit 18:</strong> Im Kinderdepot entscheidet dann dein Kind allein. Sparst du in deinem Depot, entscheidest du, wann du es gibst.
            </li>
          </ul>
        </Fliesstext>
        <Fliesstext>
          <p>Der größte Vorteil vom Kinderdepot ist der eigene Freibetrag deines Kindes. Dafür entscheidet dein Kind mit 18 selbst, was es mit dem Geld macht.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.steuer.id}>{H.steuer.text}</H2>
        <Fliesstext>
          <p>
            Dein Kind hat eigene steuerliche Freibeträge. Der erste ist der Sparer-Pauschbetrag: Stellst du für dein Kind einen Freistellungsauftrag, bleiben{" "}
            {SPARER_PAUSCHBETRAG} Kapitalerträge im Jahr ohne Steuer.
          </p>
          <p>
            Der zweite ist der Grundfreibetrag von {GRUNDFREIBETRAG} im Jahr 2026. Bleibt das Einkommen deines Kindes darunter, beantragst du beim Finanzamt eine
            Nichtveranlagungsbescheinigung (NV-Bescheinigung).
          </p>
          <p>Die schickst du an den Broker, dann führt er keine Steuer ab.</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.achtzehn.id}>{H.achtzehn.text}</H2>
        <Fliesstext>
          <p>Mit 18 ist dein Kind volljährig, dein Sorgerecht endet. Ab dann entscheidet dein Kind allein über sein Depot.</p>
          <p>Sprich deshalb früh mit deinem Kind darüber, wofür das Geld da ist.</p>
        </Fliesstext>
      </section>

      {/* SEO118-09: kein Aufruf direkt zu Platz 1 im Text; der Top-3-Block steht hier, der Grund für das erste Depot mit Kinderdepot im Schluss. */}

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>Ein Kinderdepot wächst mit deinem Kind. Bis 18 bestimmst du, was gekauft wird, danach gehört es ganz deinem Kind.</p>
          <p>
            Achte bei der Eröffnung nur darauf, nichts mit Zinsen mit abzuschließen. Alle {depotAnzahl} Depots nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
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
export default Kinderdepot;
