import { type ReactNode } from "react";
import { Link } from "react-router-dom";
import Seo from "@/components/Seo";
import {
  BIO,
  INSTAGRAM,
  LINKEDIN_FIRMA,
  PROFILE,
  SITE,
  TL,
  Werbung,
  YOUTUBE,
} from "@/components/blog/bausteine";
import {
  AufrufBlock,
  AutorKasten,
  BeitragsKopf,
  BeitragsRahmen,
  BildMitUnterzeile,
  DasWichtigsteListe,
  Fliesstext,
  FragenOffen,
  GoogleKastenRuhig,
  H2,
  H3,
  InhaltLinks,
  RuhigeTabelle,
  SchlussAufruf,
  TOP3_ZIEL,
  TitelbildStartseiten,
  brotkrumenSchema,
  faqSchema,
  type Eintrag,
  type Frage,
} from "@/components/blog/bausteine2";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, depotSiegerId, tradeRepublic } from "@/data/depotRatgeber";
import { DERIVATE, KREDIT_MARGIN, ZINS_SPENDEN } from "@/data/halalDepotSaetze";

/**
 * Muster 1 „Versus mit drei“ (SEO99, 02.12.2026): Scalable Capital vs Trade Republic vs S Broker auf den neuen Bausteinen aus bausteine2.tsx.
 * Karte: fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/beitraege/scalable-capital-vs-trade-republic.seo.json. Hauptwort „scalable capital vs
 * trade republic“ (Ahrefs 26.11.2026: 1.500 Suchen).
 *
 * Aufbau nach Elias' Urteil SEO99-11 (Vault raw/2026-12-02-elias-seo99-11-…md) wie zite.com/blog/lovable-vs-base44: „Lovable at a glance … Dann die
 * Tabelle. … Choose lovable if. Choose Base 44 if. Choose side if. Und dann meet the contenders. … Dann ein Screenshot, dann die Erklärung.“
 * Also: Einstieg mit der Antwort, „auf einen Blick“ mit Tabelle, drei Zeilen „Nimm …, wenn“, Google-Kasten („deutlich weiter oben“), „Die drei im
 * Überblick“ je mit Foto der Startseite (Elias' drei Fotos, gleicher Zuschnitt 1600 × 816), dann die Unterschiede je Merkmal mit Sieger-Satz, dann für
 * wen was passt, Fazit, Fragen. Mehr H3 („die haben deutlich mehr Überschriften“): gemessen bei zite 2.200 Wörter unter 25 Überschriften.
 *
 * Muslim-Bezug als roter Faden („Hier muss man auch deutlich mehr Muslime irgendwie reinbringen“): jede solche Aussage kommt aus den Daten des
 * Depot-Vergleichs (zinsfreiAbStart → „Ohne Zinsen nutzbar“, zinsHinweise.ts, Zählungen halalEtfsFonds/halalSukuk/halalEdelmetalle mit den Namen aus
 * quellen.*.hinweis, depotOhneZinsen, depotSiegerId → Auszeichnung „Bestes Halal-Depot“ wie VergleichDepot.tsx) oder ist ein geprüfter Satz aus
 * halalDepotSaetze.ts beziehungsweise DEPOT_HALAL_SATZ (Belege dort). Kein eigenes Halal-Urteil über ein Depot. Zu Wertpapierleihe und Kredit ab Start
 * haben die Daten für diese drei keinen Wert; darum steht dazu nur die allgemeine Regel, nie eine Aussage über den Anbieter.
 *
 * Kein Doppel (Kannibalisierung): „trade republic alternative“ gehört /blog/trade-republic-alternative, „depot vergleich“ gehört /vergleich/depot,
 * „ist scalable capital halal“ steht in den Fragen des Depot-Vergleichs; „s broker vs trade republic“ steht nur im Fließtext, nie als Überschrift.
 * Partnerlinks: Scalable Capital und S Broker über ihren /out-Link aus den Daten; Trade Republic hat kein Partnerprogramm und führt in den Vergleich.
 *
 * Runde 3 nach Elias' Wahl SEO99-13 (Vault raw/2026-12-02-elias-seo99-13-…md): „erstmal der Titel ganz anders, ne? Wie zum Beispiel jetzt bei
 * Base versus Lovable versus Site, tested and compared oder sowas“. zite: „Base44 vs Lovable vs Zite: Tested and Compared (2026)“. Muster: die
 * drei Namen, ein kurzer Zusatz, was der Leser bekommt, das Jahr in Klammern. „Getestet“ steht nirgends, weil Elias bei S Broker kein Konto hat.
 * Titel-Fassungen (Elias entscheidet; Regelbuch seo-und-blog „Nie“, 03.11.: „Titel nie mit Doppelpunkt“):
 *   T-a mit Doppelpunkt wie zite: „Scalable Capital vs Trade Republic vs S Broker: Halal ETFs und Zinsen im Vergleich (2026)“
 *   T-b ohne Doppelpunkt (gesetzt): „Scalable Capital vs Trade Republic vs S Broker im Halal-Vergleich (2026)“
 *   T-c ohne Doppelpunkt: „Scalable Capital vs Trade Republic vs S Broker nach Halal ETFs und Zinsen verglichen (2026)“
 * Title-Tag: „Scalable Capital vs Trade Republic vs S Broker (2026)“ (53 Zeichen), dieselben Anfangswörter wie die H1, Hauptwort vorn, ohne
 * „für Muslime“ (Muslime passiv, h3-versus-woerter Abschnitt 5 Zeile 2).
 *
 * Für Muslime sichtbar im ersten Bildschirm („es muss irgendwie auch für Muslime sichtbar sein … das Thema ist zu wenig Islam“):
 *   M-a (gesetzt): Rubrik und Pfad „Halal-Depot-Vergleich“ (verlinkt auf /vergleich/depot), H1-Zusatz „im Halal-Vergleich“, goldenes Band im
 *          Titelbild „Für Muslime: alle drei ohne Zinsen nutzbar“.
 *   M-b: Rubrik „Depots für Muslime“, Marke im Titelbild „Wo gibt es deine Halal ETFs?“.
 *   M-c: Rubrik „Halal investieren“, Marke im Titelbild „Halal ETFs und Zinsen im Vergleich“.
 * M-a gewinnt, weil jede Zeile etwas aus unseren Daten sagt (alleOhneZinsen, Auszeichnung „Bestes Halal-Depot“ des Depot-Vergleichs) und die
 * Rubrik dasselbe Wort trägt wie unser Vergleich; ein eigenes Halal-Urteil über ein Depot steht in keiner.
 *
 * Einstieg direkt unter dem ersten Bildschirm (zite: 71 Wörter mit der Antwort; goodtaco: eine Unterzeile), die Frage so, wie ein Muslim sie hat:
 *   E-a (gesetzt): „Welches der drei Depots kannst du ohne Zinsen nutzen, und wo bekommst du deine Halal ETFs? Ohne Zinsen geht es bei allen drei.
 *          Die meisten Halal ETFs hat S Broker mit 11 von 12, unter den zwei Apps liegt Scalable Capital vorn.“ (Zahlen aus den Daten)
 *   E-b: „Als Muslim willst du von deinem Depot zwei Dinge: Dein Geld liegt ohne Zinsen, und du bekommst dort deine Halal ETFs. Beides geht bei
 *          allen drei, nur die Auswahl ist verschieden.“
 *   E-c: „Scalable Capital oder Trade Republic? Für dich als Muslim zählt zuerst, ob dein Geld ohne Zinsen liegt und wo du deine Halal ETFs
 *          kaufst. S Broker kommt als dritte Wahl dazu.“
 * E-a gewinnt, weil es die Frage stellt und gleich beantwortet wie zite.
 */

const PFAD = "/blog/scalable-capital-vs-trade-republic";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "26.11.2026", iso: "2026-11-26T09:00:00+01:00" };
const AKTUALISIERT = { text: "02.12.2026", iso: "2026-12-02T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Dieser Beitrag ist keine Fatwa und keine Anlageberatung. Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich. Investitionen in Wertpapiere sind mit Risiken verbunden, bis hin zum Totalverlust.";

/** Wortlaut der Auszeichnung für Platz 1 auf /vergleich/depot (VergleichDepot.tsx, AUSZEICHNUNGEN.nummerEins). */
const AUSZEICHNUNG_PLATZ_EINS = "Bestes Halal-Depot";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const finde = (id: string): RohAnbieter => {
  const a = depotAnzeige.find((x) => x.id === id) as RohAnbieter | undefined;
  if (!a) throw new Error(`${id} fehlt im Depot-Vergleich`);
  return a;
};
const sc = finde("scalable-capital-free-broker");
const tr = (tradeRepublic as RohAnbieter | undefined) ?? finde("trade-republic-depot");
const sb = finde("s-broker-direkt-depot");

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Zählung fehlt: ${was}`);
  return x;
};
const scE = must(anzahl(sc, "halalEtfsFonds"), "Scalable Halal ETFs");
const trE = must(anzahl(tr, "halalEtfsFonds"), "Trade Republic Halal ETFs");
const sbE = must(anzahl(sb, "halalEtfsFonds"), "S Broker Halal ETFs");
const scS = must(anzahl(sc, "halalSukuk"), "Scalable Sukuk");
const trS = must(anzahl(tr, "halalSukuk"), "Trade Republic Sukuk");
const sbS = must(anzahl(sb, "halalSukuk"), "S Broker Sukuk");
const scG = must(anzahl(sc, "halalEdelmetalle"), "Scalable ETCs");
const trG = must(anzahl(tr, "halalEdelmetalle"), "Trade Republic ETCs");
const sbG = must(anzahl(sb, "halalEdelmetalle"), "S Broker ETCs");

const zahl = (n: { x: number; y: number }) => `${n.x} von ${n.y}`;
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} oder ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** Ordergebühr als „0,99 €“, die erste Zahl der Kostenangabe. */
const orderEuro = (a: RohAnbieter) => `${(kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")).match(/\d+(?:,\d+)?/)?.[0] ?? ""} €`;
const euroZahl = (s: string) => Number(s.replace(/[^\d,]/g, "").replace(",", "."));
const euro = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const zehnOrders = (a: RohAnbieter) => euro(euroZahl(orderEuro(a)) * 10);
const sparrateAb = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const RHYTHMUS: Record<string, string> = {
  Woche: "jede Woche",
  Zweiwöchentlich: "alle 2 Wochen",
  Monat: "jeden Monat",
  Zweimonatlich: "alle 2 Monate",
  Quartal: "jedes Quartal",
  Halbjahr: "jedes Halbjahr",
  Jahr: "einmal im Jahr",
};
const rhythmus = (a: RohAnbieter) =>
  reihe(
    String(a.werte.intervalle ?? "")
      .split(", ")
      .map((w) => RHYTHMUS[w] ?? w),
  );
const appIos = (a: RohAnbieter) => String(a.werte.appIos ?? "").replace(" / 5", "");
const appAndroid = (a: RohAnbieter) => String(a.werte.appAndroid ?? "").replace(" / 5", "");
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
/** „Ja“ nur, wenn die Zins-Ampel des Depot-Vergleichs grün ist (dort „Ohne Zinsen nutzbar“). */
const ohneZinsen = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut";

/** Abstand der Ordergebühr von `a` zu `b` in Cent, aus orderEuro() gerechnet (Prüfbericht Muster 1, Fund 3). */
const centUnter = (a: RohAnbieter, b: RohAnbieter) => Math.round((euroZahl(orderEuro(b)) - euroZahl(orderEuro(a))) * 100);
const centWort = (n: number, fall: "nom" | "akk" = "nom") => (n === 1 ? (fall === "nom" ? "ein Cent" : "einen Cent") : `${n} Cent`);
const sbFehlt = sbE.y - sbE.x;
const sbSieger = depotSiegerId === sb.id;

/** Der Gewinner steht im Text nur, wenn die Daten ihn tragen (Test scalableVsTradeRepublic.test.tsx). */
export const scalableVorn = scE.x > trE.x && scS.x >= trS.x;

/** Aussagen im Text, die fest geschrieben sind und nur stimmen, solange die Daten sie tragen (Test). */
export const DATEN_AUSSAGEN = {
  /** „Bei der normalen Order ist S Broker am günstigsten“ */
  sbOrderAmGuenstigsten: centUnter(sb, sc) > 0 && centUnter(sb, tr) > 0,
  /** „fehlt dort nur einer, der Invesco MSCI ACWI Islamic“, Überschrift „S Broker mit fast allen Halal ETFs“ */
  sbFehltEiner: sbFehlt === 1,
  /** „Beide Apps haben bei iOS …“ */
  appsGleich: appIos(sc) === appIos(tr) && appAndroid(sc) === appAndroid(tr),
  /** „Sparplan läuft auch jede Woche … das kann von den dreien sonst keiner“ */
  nurTrWoechentlich: /Woche/.test(String(tr.werte.intervalle)) && ![sc, sb].some((a) => /Woche/.test(String(a.werte.intervalle))),
  /** „Alle drei nutzt du ohne Zinsen“, „Alle drei hier gehören dazu“ */
  alleOhneZinsen: [sc, tr, sb].every(ohneZinsen),
  /** „als einziges der drei mit allen 3 Sukuk“ */
  nurScAlleSukuk: scS.x === scS.y && trS.x < trS.y && sbS.x < sbS.y,
  /** „Beide laufen jeden Monat, …“ (Scalable Capital und S Broker) */
  scSbGleicherRhythmus: sc.werte.intervalle === sb.werte.intervalle,
  /** Einstieg „Die meisten Halal ETFs hat S Broker“ */
  sbMeisteEtfs: sbE.x > scE.x && sbE.x > trE.x,
  /** „steht S Broker auf Platz 1 … Auszeichnung Bestes Halal-Depot“ (wie auf /vergleich/depot) */
  sbSieger,
};

const zinsSc = zinsHinweis("depot", sc) ?? "";
const zinsTr = zinsHinweis("depot", tr) ?? "";
const zinsSb = zinsHinweis("depot", sb) ?? "";
const zinsScName = zinsSc.replace(/^Dein Guthaben (.*) hat 0 % Zinsen/, "Bei Scalable Capital hat dein Guthaben $1 0 % Zinsen");

/** Einstieg unter dem ersten Bildschirm (Fassung E-a): die Frage des Muslims, dann die Antwort aus den Daten. */
const EINSTIEG = [
  "Welches der drei Depots kannst du ohne Zinsen nutzen, und wo bekommst du deine Halal ETFs?",
  `Ohne Zinsen geht es bei allen drei. Die meisten Halal ETFs hat S Broker mit ${zahl(sbE)}, unter den zwei Apps liegt Scalable Capital vorn.`,
];

/** Goldenes Band im Titelbild T2 (Fassung M-a); „alle drei ohne Zinsen“ nur, solange die Daten es tragen. */
const BILD_MARKE = DATEN_AUSSAGEN.alleOhneZinsen ? "Für Muslime: alle drei ohne Zinsen nutzbar" : "Für Muslime verglichen";

const ANDERE_DEPOTS = depotAnzahl - 3;
const ANKER_DEPOT = ANKER_VERGLEICH["/vergleich/depot"];

/** Elias' drei Fotos der Startseiten (SEO99-11), mit ffmpeg auf denselben Zuschnitt gebracht: oben bündig, 1800 × 919, dann 1600 × 816. */
const STARTSEITE = {
  sc: {
    src: "/blog/versus/scalable-capital-startseite.jpg",
    alt: "Startseite von Scalable Capital: Logo und Menü oben, groß die Überschrift „Der neue Ruhestandard“ und der Knopf „Konto eröffnen“",
    unterzeile: "Startseite von Scalable Capital, Stand Dezember 2026",
  },
  tr: {
    src: "/blog/versus/trade-republic-startseite.jpg",
    alt: "Startseite von Trade Republic: Logo oben links, ein Mann mit Zeitschrift vor einem Weihnachtsbaum und der Satz „Was bietet deine Bank?“",
    unterzeile: "Startseite von Trade Republic, Stand Dezember 2026",
  },
  sb: {
    src: "/blog/versus/s-broker-startseite.jpg",
    alt: "Startseite von S Broker: Logo oben links, darunter „Neue Konditionen: Jetzt noch günstiger handeln!“ und „Ab 0,95 € pro Trade“",
    unterzeile: "Startseite von S Broker, Stand Dezember 2026",
  },
} as const;
const BILD_BREITE = 1600;
const BILD_HOEHE = 816;

/* Titel, Meta, Adresse (Fassungen oben im Kopfkommentar) */
const NAMEN = "Scalable Capital vs Trade Republic vs S Broker";
/** Sichtbare Überschrift (H1), Fassung T-b. */
export const H1_TITEL = `${NAMEN} im Halal-Vergleich (2026)`;
/** Die H1 auf der Seite: „Halal-Vergleich“ mit festem Bindestrich, damit die Zeile nicht nach „Halal-“ bricht. */
const H1_SICHTBAR = H1_TITEL.replace("Halal-Vergleich", "Halal\u2011Vergleich");
/** Title-Tag unter 60 Zeichen, dieselben Anfangswörter wie die H1. */
export const TITEL = `${NAMEN} (2026)`;
/** Rubrik in Pfad und Marke (Fassung M-a). */
export const RUBRIK = "Halal-Depot-Vergleich";
/** Link der Rubrik im Pfad: der Vergleich, nach dem die Rubrik heißt. */
const RUBRIK_ZIEL = "/vergleich/depot";
export const META = `Scalable Capital oder Trade Republic? Halal ETFs, Order, Sparplan und Zinsen im Vergleich 2026, dazu S Broker als dritte Wahl mit ${zahl(sbE)} Halal ETFs.`;

/** Inhaltsverzeichnis mit den vollen Überschriften (Elias SEO99-11: „da stehen echte Sachen“); die drei Anbieter eingerückt wie bei zite. */
const EINTRAEGE: Eintrag[] = [
  { id: "das-wichtigste", titel: "Das Wichtigste" },
  { id: "ueberblick", titel: "Scalable Capital, Trade Republic und S Broker auf einen Blick" },
  { id: "die-drei", titel: "Die drei im Überblick" },
  { id: "scalable", titel: "Scalable Capital für viele Halal ETFs und alle Sukuk", tief: true },
  { id: "trade-republic", titel: "Trade Republic für den Sparplan jede Woche", tief: true },
  { id: "s-broker", titel: "S Broker mit fast allen Halal ETFs", tief: true },
  { id: "unterschiede", titel: "Wo unterscheiden sich die drei für dich als Muslim?" },
  { id: "was-passt", titel: "Welches Depot passt zu dir?" },
  { id: "oder", titel: "Scalable Capital oder Trade Republic?" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
];

const FRAGEN: Frage[] = [
  {
    frage: "Wer ist besser, Scalable Capital oder Trade Republic?",
    antwort: [
      `Scalable Capital ist besser, wenn du viele Halal ETFs willst. Dort kaufst du ${scE.x} der ${scE.y} Halal ETFs und Fonds aus unserem Vergleich und alle ${scS.y} Sukuk, bei Trade Republic ${trE.x} und ${trS.x}.`,
      `Trade Republic ist besser, wenn du jede Woche sparen willst. Die Kosten sind fast gleich, eine Order kostet ${orderEuro(sc)} gegen ${orderEuro(tr)}.`,
    ],
  },
  {
    frage: "Trade Republic oder Scalable für Anfänger?",
    antwort: [
      `Beide passen für Anfänger, denn bei beiden startet der ETF-Sparplan mit ${sparrateAb(sc)} € und kostet nichts. Für den Einstieg zählt, was du kaufen willst.`,
      `Willst du viele Halal ETFs, nimm Scalable Capital. Willst du jede Woche automatisch sparen, nimm Trade Republic. Beide Apps haben bei iOS ${appIos(sc)} von 5 Sternen.`,
    ],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      <>
        Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich, dazu den iShares USD Sukuk. Was die Fonds kosten,
        steht unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
      </>,
      <>
        Die {trE.x} heißen iShares MSCI World Islamic, iShares MSCI Emerging Markets Islamic, iShares MSCI USA Islamic, Invesco Dow Jones Islamic Global
        Developed Markets, Invesco MSCI ACWI Islamic und HANetf Saturna Al-Kawthar.
      </>,
    ],
  },
  {
    frage: "Wie schalte ich bei Trade Republic die Zinsen ab?",
    antwort: [
      "In der App gehst du auf den Tab Cash, dann auf die Kachel Zinsen, auf Verwalten und auf Deaktivieren. Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.",
      "Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.",
    ],
  },
  {
    frage: "Worauf achte ich als Muslim bei diesen drei Depots?",
    antwort: [
      DEPOT_HALAL_SATZ,
      "Alle drei kannst du ohne Zinsen nutzen. Bei Scalable Capital aktivierst du das Tagesgeld nicht, bei S Broker beantragst du das KontoPlus nicht, bei Trade Republic lässt du die Zinsfunktion aus.",
    ],
  },
  {
    frage: "Kann ich von Trade Republic zu Scalable Capital wechseln?",
    antwort: [
      "Ja. Du eröffnest das Depot bei Scalable Capital und beantragst dort den Depotübertrag. Für den Übertrag darf dein altes Depot kein Entgelt verlangen.",
      "Oder du behältst beide: Trade Republic für das, was du dort schon hast, Scalable Capital für die fehlenden Halal ETFs. Zu S Broker geht es genauso.",
    ],
  },
  {
    frage: "Warum steht S Broker in diesem Vergleich?",
    antwort: [
      `Weil S Broker in unserem Depot-Vergleich auf Platz ${platz(sb)} steht. Wer Scalable Capital und Trade Republic vergleicht, sucht meist ein Depot für den ersten Sparplan.`,
      `S Broker führt dafür ${sbE.x} der ${sbE.y} Halal ETFs und Fonds, die Order kostet ${orderEuro(sb)}, und dein Guthaben hat 0 % Zinsen. Eröffnest du dort über meinen Link ein Depot, bekomme ich eine Provision.`,
    ],
  },
];

const PASST_DAZU: { to: string; name: string; text: string }[] = [
  { to: "/blog/trade-republic-alternative", name: ANKER_BEITRAG["/blog/trade-republic-alternative"], text: "Wenn du bei Trade Republic bleiben und nur ergänzen willst." },
  { to: "/blog/halal-etf", name: "Beste Halal ETFs 2026", text: "Welche Halal ETFs es gibt und was sie kosten." },
  { to: "/blog/girokonto-ohne-zinsen", name: "Girokonto ohne Zinsen", text: "Stell dein Konto in zehn Minuten um." },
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
      headline: H1_TITEL,
      description: META,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      datePublished: VEROEFFENTLICHT.iso,
      dateModified: AKTUALISIERT.iso,
      inLanguage: "de-DE",
      image: `${SITE}/og/blog--scalable-capital-vs-trade-republic.jpg`,
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: RUBRIK, rubrikZiel: RUBRIK_ZIEL, titel: H1_TITEL, url: URL_VOLL }),
    {
      "@type": "Person",
      "@id": `${SITE}/ueber-mich#elias`,
      name: "Elias El-Gendy",
      jobTitle: "Gründer von finanzmuslim",
      description: BIO,
      url: `${SITE}/ueber-mich`,
      image: `${SITE}/elias-el-gendy.webp`,
      worksFor: { "@id": `${SITE}/#organization` },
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
/* Kleine Teile dieser Seite                                           */
/* ------------------------------------------------------------------ */

/**
 * Schmaler Textlink-Knopf ohne Kasten am Ende eines Anbieter-Abschnitts. Partnerlinks tragen Sternchen im Text, sponsored im rel und
 * das Etikett „Werbung“ direkt daneben (Prüfbericht Muster 1, Fund 16).
 */
const AnbieterLink = ({ href, partner, children }: { href: string; partner?: boolean; children: ReactNode }) => {
  const klasse =
    "inline-flex min-h-[44px] items-center gap-2 text-[17px] font-semibold text-primary underline decoration-primary/40 underline-offset-[5px] transition-colors hover:decoration-primary";
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3">
      {partner ? (
        <>
          <a href={href} rel="sponsored nofollow" className={klasse}>
            {children}
            <span aria-hidden>→</span>
          </a>
          <Werbung />
        </>
      ) : (
        <Link to={href} className={klasse}>
          {children}
          <span aria-hidden>→</span>
        </Link>
      )}
    </div>
  );
};

/** Foto der Startseite eines Anbieters im Rahmen F2 (Elias SEO99-13: „F2 ist das Beste“), alle drei im selben Zuschnitt. */
const Startseite = ({ bild }: { bild: (typeof STARTSEITE)[keyof typeof STARTSEITE] }) => (
  <BildMitUnterzeile format="quer" rahmen="f2" src={bild.src} breite={BILD_BREITE} hoehe={BILD_HOEHE} alt={bild.alt} unterzeile={bild.unterzeile} />
);

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const ScalableVsTradeRepublic = () => {
  const startseiten = [
    // Ausschnitte wie T2 in der Werkstatt: Überschrift und Gesicht in der Mitte jeder Spalte.
    { src: STARTSEITE.sc.src, name: sc.name, domain: sc.domain, ausschnitt: "54% top" },
    { src: STARTSEITE.tr.src, name: tr.name, domain: tr.domain, ausschnitt: "48% top" },
    { src: STARTSEITE.sb.src, name: sb.name, domain: sb.domain, ausschnitt: "64% bottom" },
  ];

  return (
    <main className="bg-background">
      <Seo title={TITEL} description={META} path={PFAD} jsonLd={graph()} />
      <BeitragsRahmen
        kopf={
          <BeitragsKopf
            variante="bild-rechts"
            rubrik={RUBRIK}
            rubrikZiel={RUBRIK_ZIEL}
            titel={H1_SICHTBAR}
            bild={
              <TitelbildStartseiten
                bilder={startseiten}
                muslimBezug={BILD_MARKE}
                alt={`Die Startseiten von Scalable Capital, Trade Republic und S Broker nebeneinander, darüber das Band „${BILD_MARKE}“`}
              />
            }
            veroeffentlicht={VEROEFFENTLICHT}
            aktualisiert={AKTUALISIERT}
            url={URL_VOLL}
          />
        }
        leiste={
          <InhaltLinks eintraege={EINTRAEGE} karte="r2" />
        }
        einstieg={EINSTIEG.map((satz) => (
          <p key={satz}>{satz}</p>
        ))}
        schluss={
          <>
            <SchlussAufruf
              oberzeile="Dein nächster Schritt"
              titel={
                <>
                  Sieh dir die
                  <br />
                  {/* Festes Leerzeichen vor „an“: am Handy steht „an“ sonst allein in Zeile 3 (Prüfbericht Muster 1, Fund 18). */}
                  Top 3 Depots{"\u00a0"}an
                </>
              }
              satz={`Aus den ${depotAnzahl} Depots in unserem Vergleich zeigen wir dir die drei, die vorn liegen.`}
              knopfText="Unsere Top 3 Depots ansehen"
              ziel={TOP3_ZIEL}
            />
            <footer className="mx-auto mt-8 max-w-[720px] xl:ml-[390px] xl:mr-0">
              <p className="text-[15px] leading-relaxed text-foreground/80">
                * Werbung: Eröffnest du über meinen Link ein Depot, bekomme ich eine Provision, ohne Mehrkosten für dich.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-foreground/80">{RECHTSHINWEIS}</p>
            </footer>
          </>
        }
      >
        <DasWichtigsteListe
          punkte={[
            <>
              <strong>Alle drei nutzt du ohne Zinsen.</strong> Bei Scalable Capital und S Broker hat dein Guthaben 0 % Zinsen, bei Trade Republic schaltest
              du die Zinsfunktion nicht ein.
            </>,
            <>
              <strong>Scalable Capital hat mehr Halal ETFs als Trade Republic.</strong> Dort kaufst du {scE.x} der {scE.y} Halal ETFs und Fonds aus unserem
              Vergleich und alle {scS.y} Sukuk, bei Trade Republic {trE.x} und {trS.x}.
            </>,
            <>
              <strong>Bei Trade Republic sparst du öfter.</strong> Der Sparplan läuft dort auch jede Woche oder alle 2 Wochen, bei Scalable Capital höchstens
              jeden Monat.
            </>,
            <>
              <strong>Die Kosten sind fast gleich.</strong> Depot und ETF-Sparplan kosten bei beiden 0 €, eine Order {orderEuro(sc)} gegen {orderEuro(tr)}.
            </>,
            <>
              <strong>S Broker hat fast alle Halal ETFs.</strong> Dort kaufst du {sbE.x} der {sbE.y}, im Depot-Vergleich steht S Broker auf Platz {platz(sb)}
              {sbSieger ? ` als ${AUSZEICHNUNG_PLATZ_EINS}` : ""}.
            </>,
          ]}
        />

        <section>
          <H2 id="ueberblick">Scalable Capital, Trade Republic und S Broker auf einen Blick</H2>
          <RuhigeTabelle
            beschriftung="Scalable Capital, Trade Republic und S Broker im Vergleich: Zinsen, Halal ETFs, Sukuk, Gold, Kosten, Sparplan und Platz"
            spalten={["Scalable Capital", "Trade Republic", "S Broker"]}
            hervorgehobeneSpalte={2}
            zeilen={[
              { schluessel: "fuer", merkmal: "Am besten für", werte: ["viele Halal ETFs und alle Sukuk", "Sparplan jede Woche", "fast alle Halal ETFs"] },
              {
                schluessel: "zinsen",
                merkmal: "Ohne Zinsen nutzbar",
                werte: [
                  ohneZinsen(sc) ? "ja, Tagesgeld nicht aktivieren" : "offen",
                  ohneZinsen(tr) ? "ja, Zinsfunktion aus lassen" : "offen",
                  ohneZinsen(sb) ? "ja, KontoPlus nicht beantragen" : "offen",
                ],
              },
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: [zahl(scE), zahl(trE), zahl(sbE)] },
              { schluessel: "sukuk", merkmal: "Sukuk", werte: [zahl(scS), zahl(trS), zahl(sbS)] },
              { schluessel: "etc", merkmal: "Gold- und Silber-ETCs", werte: [zahl(scG), zahl(trG), zahl(sbG)] },
              { schluessel: "depot", merkmal: "Depot im Jahr", werte: ["0 €", "0 €", "0 €"] },
              {
                schluessel: "order",
                merkmal: "Order",
                werte: [`${orderEuro(sc)}, iShares-ETFs ab 250 € 0 €`, orderEuro(tr), orderEuro(sb)],
              },
              {
                schluessel: "sparplan",
                merkmal: "ETF-Sparplan",
                werte: [`0 €, von ${sparrateAb(sc)} € an`, `0 €, von ${sparrateAb(tr)} € an`, `0 €, von ${sparrateAb(sb)} € an`],
              },
              { schluessel: "rhythmus", merkmal: "Sparplan läuft", werte: ["monatlich bis jährlich", "wöchentlich bis vierteljährlich", "monatlich bis jährlich"] },
              { schluessel: "platz", merkmal: "Platz im Depot-Vergleich", werte: [String(platz(sc)), String(platz(tr)), String(platz(sb))] },
            ]}
          />
          <Fliesstext>
            <p>
              <strong>Nimm Scalable Capital, wenn</strong> du für deinen Halal-ETF-Sparplan viel Auswahl und alle {scS.y} Sukuk willst.
            </p>
            <p>
              <strong>Nimm Trade Republic, wenn</strong> du jede Woche sparen willst oder die App schon hast und dir {trE.x} Halal ETFs reichen.
            </p>
            <p>
              <strong>Nimm S Broker, wenn</strong> du {sbE.x} der {sbE.y} Halal ETFs in einem Depot willst, auch die vier HSBC Islamic ETFs.
            </p>
            <p>
              Ich habe Konten bei Scalable Capital und Trade Republic. Alle drei habe ich nach denselben Punkten verglichen wie die {depotAnzahl} Depots in
              unserem Depot-Vergleich.
            </p>
            <p>
              Die Zahlen kommen aus unserem Depot-Vergleich. Die Halal ETFs und Fonds haben wir je Depot beim Anbieter nachgesehen, im September und November
              2026.
            </p>
            <p>
              Die Reihenfolge dort folgt nie der Rendite. Es zählt, ob du das Depot ohne Zinsen nutzen kannst und was du dort halal kaufst. Wie wir bewerten,
              steht in der <TL to="/vergleiche/methodik">Methodik unserer Vergleiche</TL>.
            </p>
          </Fliesstext>
          <GoogleKastenRuhig />
        </section>

        <section>
          <H2 id="die-drei">Die drei im Überblick</H2>

          <H3 id="scalable">Scalable Capital für viele Halal ETFs und alle Sukuk</H3>
          <Startseite bild={STARTSEITE.sc} />
          <Fliesstext>
            <p>
              Bei Scalable Capital kaufst du {scE.x} der {scE.y} Halal ETFs und Fonds aus unserem Vergleich, dazu alle {scS.y} Sukuk und alle {scG.y} Gold-
              und Silber-ETCs. Ich nutze Scalable Capital selbst.
            </p>
            <p>
              {zinsScName} Das Tagesgeld ist ein eigenes Konto mit eigener IBAN, das du aktiv wählst und befüllst.
            </p>
            <p>
              Depot und ETF-Sparplan kosten im Free Broker nichts, eine Order {orderEuro(sc)}. Ein Minus hat er. Du handelst nur an deutschen Börsen, für
              einen Halal-ETF-Sparplan spielt das aber kaum eine Rolle.
            </p>
          </Fliesstext>
          <AnbieterLink href={sc.link ?? "/vergleich/depot"} partner={!!sc.link}>
            Scalable Capital eröffnen*
          </AnbieterLink>

          <H3 id="trade-republic">Trade Republic für den Sparplan jede Woche</H3>
          <Startseite bild={STARTSEITE.tr} />
          <Fliesstext>
            <p>
              Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds, {trS.x} der {trS.y} Sukuk und alle {trG.y} Gold- und Silber-ETCs.
            </p>
            <p>
              Ich habe auch ein Konto bei Trade Republic. Der Sparplan läuft dort auch jede Woche oder alle 2 Wochen, und das kann von den dreien sonst keiner.
            </p>
            <p>Worauf du als Muslim hier achtest, sind die Zinsen. {zinsTr}</p>
          </Fliesstext>
          <AnbieterLink href={tr.link ?? "/vergleich/depot"} partner={!!tr.link}>
            Trade Republic im Vergleich
          </AnbieterLink>

          <H3 id="s-broker">S Broker mit fast allen Halal ETFs</H3>
          <Startseite bild={STARTSEITE.sb} />
          <Fliesstext>
            <p>
              S Broker ist der Sparkassen-Broker. In unserem Depot-Vergleich steht er auf Platz {platz(sb)} von {depotAnzahl}
              {sbSieger ? ` und trägt dort die Auszeichnung „${AUSZEICHNUNG_PLATZ_EINS}“` : ""}.
            </p>
            <p>
              Von den {sbE.y} Halal ETFs und Fonds fehlt dort nur {sbFehlt === 1 ? "einer" : sbFehlt}, der Invesco MSCI ACWI Islamic. Dafür bekommst du die
              vier HSBC Islamic ETFs, die es bei den zwei Apps nicht gibt.
            </p>
            <p>Auch hier liegt dein Geld ohne Zinsen. {zinsSb}</p>
            <p>
              Ein eigenes Konto habe ich bei S Broker nicht. Alles hier kommt aus dem Depot-Vergleich, die Halal ETFs haben wir am 11.11.2026 beim Anbieter
              nachgesehen.
            </p>
          </Fliesstext>
          <AnbieterLink href={sb.link ?? "/vergleich/depot"} partner={!!sb.link}>
            S Broker eröffnen*
          </AnbieterLink>
        </section>

        {/* Fassung C5 (Elias SEO99-13), Texte und Ziel (Top-3-Seite) aus dem Baustein. */}
        <AufrufBlock variante="c5" />

        <section>
          <H2 id="unterschiede">Wo unterscheiden sich die drei für dich als Muslim?</H2>

          <H3 id="zinsen">Bekommst du Zinsen auf dein Guthaben?</H3>
          <Fliesstext>
            <p>
              Zinsen sind Riba, und Riba ist im Islam verboten. Darum zählt bei jedem Depot, was mit dem Geld passiert, das noch nicht angelegt ist.
            </p>
            <p>{ZINS_SPENDEN}</p>
            <p>
              {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen. Alle drei hier gehören dazu, nur der Weg ist anders.
            </p>
            <p>
              Bei Scalable Capital und S Broker hat dein Guthaben 0 % Zinsen. Das Tagesgeld und das KontoPlus sind eigene Konten, die du einfach nicht
              eröffnest.
            </p>
            <p>
              Bei Trade Republic lässt du die Zinsfunktion aus. Hast du sie schon an, schaltest du sie unter Cash, Kachel Zinsen, Verwalten und Deaktivieren
              wieder ab.
            </p>
            <p>Bei den Zinsen liegen alle drei gleich. Bei keinem bekommt dein Guthaben von selbst Zinsen.</p>
          </Fliesstext>

          <H3 id="halal-etfs">Wo bekommst du die meisten Halal ETFs?</H3>
          <Fliesstext>
            <p>
              Scalable Capital führt {scE.x} der {scE.y} Halal ETFs und Fonds. Comgest Growth Europe und den Franklin Shariah Technology Fund gibt es von den
              zwei Apps nur hier.
            </p>
            <p>
              Trade Republic führt {trE.x}, darunter den iShares MSCI World Islamic. Es fehlen die vier HSBC Islamic ETFs, die es auch bei Scalable Capital
              nicht gibt.
            </p>
            <p>
              S Broker führt {sbE.x} der {sbE.y}, auch die vier HSBC Islamic ETFs. Nur der Invesco MSCI ACWI Islamic fehlt.
            </p>
            <p>
              Vorn liegt S Broker. Zwischen den zwei Apps gewinnt Scalable Capital mit {scE.x - trE.x} Halal ETFs und Fonds mehr. Was die Fonds kosten, steht
              unter <TL to="/blog/halal-etf">Beste Halal ETFs 2026</TL>.
            </p>
          </Fliesstext>

          <H3 id="sukuk-gold">Wo gibt es Sukuk und Gold?</H3>
          <Fliesstext>
            <p>
              Sukuk sind islamische Anleihen. Bei Scalable Capital kaufst du alle {scS.y}, bei S Broker {sbS.x}, bei Trade Republic nur den iShares USD Sukuk.
              Den bekommst du bei allen drei.
            </p>
            <p>
              Gold und Silber sind kein Unterschied. Alle drei führen die {scG.y} Gold- und Silber-ETCs aus unserem Vergleich, du sparst sie im selben Depot
              wie deinen ETF.
            </p>
            <p>Vorn liegt Scalable Capital, als einziges der drei mit allen {scS.y} Sukuk.</p>
          </Fliesstext>

          <H3 id="kosten">Was kosten Order und Sparplan?</H3>
          <Fliesstext>
            <p>Depot und ETF-Sparplan kosten bei allen drei 0 €. Unterschiede gibt es nur bei der einzelnen Order.</p>
            <p>
              Bei Scalable Capital kostet sie {orderEuro(sc)}. ETFs von iShares, Amundi, Vanguard und Xtrackers kaufst du von 250 € an ohne Ordergebühr, der
              Verkauf kostet wieder {orderEuro(sc)}.
            </p>
            <p>
              Bei Trade Republic kostet jede Order {orderEuro(tr)}. Trade Republic vs Scalable Capital ist hier fast ein Unentschieden, dazwischen liegt{" "}
              {centWort(centUnter(sc, tr))} je Order.
            </p>
            <p>
              Rechne mit zehn einzelnen Orders im Jahr. Dann zahlst du {zehnOrders(sb)} bei S Broker, {zehnOrders(sc)} bei Scalable Capital und{" "}
              {zehnOrders(tr)} bei Trade Republic.
            </p>
            <p>
              Bei der normalen Order ist S Broker am günstigsten. Mit {orderEuro(sb)} zahlst du {centWort(centUnter(sb, sc))} weniger als bei Scalable Capital
              und {centWort(centUnter(sb, tr))} weniger als bei Trade Republic.
            </p>
          </Fliesstext>

          <H3 id="sparplan">Wie oft läuft der Sparplan?</H3>
          <Fliesstext>
            <p>
              Bei Trade Republic startet der Sparplan mit {sparrateAb(tr)} € und läuft {rhythmus(tr)}.
            </p>
            <p>
              Bei Scalable Capital startet er auch mit {sparrateAb(sc)} €, bei S Broker mit {sparrateAb(sb)} €. Beide laufen {rhythmus(sc)}.
            </p>
            <p>
              Vorn liegt Trade Republic. Willst du jede Woche einen kleinen Betrag in deinen Halal ETF legen, kann das von den dreien nur diese App. Für 100 €
              im Monat sind alle drei gleich gut.
            </p>
          </Fliesstext>

          <H3 id="auslassen">Was lässt du in jedem Depot aus?</H3>
          <Fliesstext>
            <p>{KREDIT_MARGIN} Bietet dir dein Depot so einen Kredit an, nimmst du ihn nicht.</p>
            <p>{DERIVATE}</p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="was-passt">Welches Depot passt zu dir?</H2>

          <H3 id="jeden-monat">Du sparst jeden Monat in einen Halal ETF</H3>
          <Fliesstext>
            <p>
              Dann passen alle drei. Der ETF-Sparplan kostet überall 0 €, und dein Guthaben liegt ohne Zinsen. Willst du später mehr als einen Halal ETF
              besparen, ist die Auswahl bei Scalable Capital und S Broker größer.
            </p>
          </Fliesstext>

          <H3 id="sukuk-und-gold">Du willst Sukuk und Gold im selben Depot</H3>
          <Fliesstext>
            <p>
              Dann nimm Scalable Capital. Dort bekommst du alle {scS.y} Sukuk und alle {scG.y} Gold- und Silber-ETCs neben deinen Halal ETFs.
            </p>
          </Fliesstext>

          <H3 id="schon-trade-republic">Du hast schon Trade Republic</H3>
          <Fliesstext>
            <p>
              Dann lass die Zinsfunktion aus und nimm für die fehlenden Halal ETFs ein zweites Depot dazu. Was dafür passt, steht unter{" "}
              <TL to="/blog/trade-republic-alternative">{ANKER_BEITRAG["/blog/trade-republic-alternative"]}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="oder">Scalable Capital oder Trade Republic?</H2>
          <Fliesstext>
            <p>
              Zwischen den zwei bekannten Apps liegt Scalable Capital für Muslime vorn, weil du dort mehr Halal ETFs und alle {scS.y} Sukuk kaufst. Trade
              Republic passt, wenn du jede Woche sparen willst oder es schon hast.
            </p>
            <p>
              Ist dir die Auswahl am wichtigsten, schau dir S Broker an. Und wenn du sehen willst, was die anderen {ANDERE_DEPOTS} Depots können, findest du
              alle unter <TL to="/vergleich/depot">{ANKER_DEPOT}</TL>.
            </p>
          </Fliesstext>
        </section>

        <section>
          <H2 id="haeufige-fragen">Häufige Fragen</H2>
          <FragenOffen fragen={FRAGEN} />
        </section>

        <AutorKasten />

        <aside className="mt-10" aria-labelledby="passt-dazu">
          <p id="passt-dazu" className="font-titel text-[22px] text-foreground">
            Passt dazu
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {PASST_DAZU.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="block h-full border border-border p-4 transition-colors hover:border-primary">
                  <span className="block text-[16px] font-semibold text-foreground">{p.name}</span>
                  <span className="mt-1 block text-[16px] leading-snug text-foreground">{p.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </BeitragsRahmen>
    </main>
  );
};

export default ScalableVsTradeRepublic;
