import type { ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, YOUTUBE } from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  GoogleKastenRuhig,
  H3,
  MATCH_ZIEL,
  RuhigeTabelle,
  TitelbildStartseiten,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
} from "@/components/blog/bausteine2";
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Foto,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44Schluss,
  Base44Seite,
  PartnerHinweis,
  type InhaltEintrag,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, depotSiegerId, tradeRepublic } from "@/data/depotRatgeber";
import { DERIVATE, KREDIT_MARGIN, ZINS_SPENDEN } from "@/data/halalDepotSaetze";

/**
 * Muster 1 „Versus mit drei“, eins zu eins nach zite.com/blog/lovable-vs-base44 (SEO100, 02.12.2026). Umbau nach der Prüfliste
 * ~/.claude/handoffs/seo100-setup/pruefliste-versus-zite.md (V8 bis V16, nur die Abschnittsfolge).
 * Runde 2 (Elias SEO100-06, 03.12.2026: „Ein Style fahren“, „alles in dem Beispiel von Base44“): Kopf, Raster, Inhalt, Aufrufe, Tabelle und Fotos
 * stehen jetzt auf den Base44-Bausteinen (bestenlisteBase44.tsx), von zite bleibt nur das Raster am Laptop; versusZite.tsx ist weg. Das Titelbild
 * sind die drei Startseiten nebeneinander (TitelbildStartseiten, ohne Band und ohne Satz). Text rund ein Drittel kürzer (R9), kein Halal-Satz verloren.
 * Elias SEO99-18: „Entweder machst du die da nach dem Beispiel oder gar nicht. Mach keine eigenen Sachen.“ Darum hat der Beitrag nur, was
 * zite an der Stelle auch hat: Pille „Blog › Titel“, Titel, Unterzeile, Autor und Datum; links Inhalt und Teilen, in der Mitte der Text in
 * einer weißen Karte, rechts der Aufruf. Kein Titelbild, kein Kasten „Das Wichtigste“, kein Google-Kasten, keine Aufruf-Kästen im Text,
 * kein Autorkasten, keine Lesezeit, kein Ring. Reihenfolge wie zite: Hook, „auf einen Blick“ mit Tabelle und drei Zeilen „Nimm …, wenn“,
 * „Die drei im Überblick“ mit je einem Foto der Startseite, die Merkmale je Anbieter mit „Vorn“-Zeile, Preise, „Welches Depot passt zu
 * dir?“, Fazit, ein Aufruf im Text, Fragen. Nutzerstimmen (V12) fehlen, weil es keine echten Stimmen mit Quelle gibt.
 * Runde 3 (Elias SEO100-09, SEO101-01, 03.12.2026): Titelbild als Podest mit S Broker (Platz 1 aus den Daten) in der Mitte, Rangfolge und
 * Ziel der Depot-Aufrufe aus dem Depot-Vergleich (topDrei(), Ziel /vergleich/depot), S Broker in der Tabelle als „Unsere Nr. 1“ markiert und
 * in „Am besten für“ ehrlich eingeordnet, kein Etikett „Werbung“ mehr (ein Hinweis unten über den Fragen), Google-Kasten oben, Aufrufe
 * mit wechselnden Titeln und Knöpfen. Kein Halal-Urteil, jede Zahl aus den Daten.
 *
 * Karte: fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/beitraege/scalable-capital-vs-trade-republic.seo.json. Hauptwort „scalable capital vs
 * trade republic“ (Ahrefs 26.11.2026: 1.500 Suchen). Titel wörtlich nach Elias (SEO100): „Scalable Capital vs Trade Republic vs S Broker:
 * Vergleich für Muslime (2026)“; er steht als H1 und als Title-Tag.
 *
 * Muslim-Bezug als roter Faden: jede solche Aussage kommt aus den Daten des Depot-Vergleichs (zinsfreiAbStart → „Ohne Zinsen nutzbar“,
 * zinsHinweise.ts, Zählungen halalEtfsFonds/halalSukuk/halalEdelmetalle mit den Namen aus quellen.*.hinweis, depotOhneZinsen, depotSiegerId)
 * oder ist ein geprüfter Satz aus halalDepotSaetze.ts beziehungsweise DEPOT_HALAL_SATZ (Belege dort). Kein eigenes Halal-Urteil über ein
 * Depot. Zu Wertpapierleihe und Kredit ab Start haben die Daten für diese drei keinen Wert; darum steht dazu nur die allgemeine Regel.
 *
 * Kein Doppel (Kannibalisierung): „trade republic alternative“ gehört /blog/trade-republic-alternative, „depot vergleich“ gehört
 * /vergleich/depot, „ist scalable capital halal“ steht in den Fragen des Depot-Vergleichs; „s broker vs trade republic“ steht nur im
 * Fließtext, nie als Überschrift. Partnerlinks: Scalable Capital und S Broker über ihren /out-Link aus den Daten, als unterstrichener
 * Name im Text mit Sternchen (wie zite den Namen verlinkt) und dem kleinen Wort „Werbung“ gleich daneben; Trade Republic hat kein
 * Partnerprogramm und steht ohne Link. Textlinks sind überall schwarz unterstrichen (wie bei zite).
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
/** Zeile „Am besten für“ bei S Broker (Runde 3, D5): die Zahl der Halal ETFs und der Platz im Depot-Vergleich, beides aus den Daten. „Die meisten“ nur, wenn die Daten es tragen. */
const sbAmBestenFuer = `${sbE.x > scE.x && sbE.x > trE.x ? "die meisten Halal ETFs" : "Halal ETFs"} (${zahl(sbE)}) und Platz ${platz(sb)} von ${depotAnzahl} in unserem Vergleich`;
const sbSieger = depotSiegerId === sb.id;

/** Der Gewinner steht im Text nur, wenn die Daten ihn tragen (Test scalableVsTradeRepublic.test.tsx). */
export const scalableVorn = scE.x > trE.x && scS.x >= trS.x;

/** Aussagen im Text, die fest geschrieben sind und nur stimmen, solange die Daten sie tragen (Test). */
export const DATEN_AUSSAGEN = {
  /** „Bei der normalen Order ist S Broker am günstigsten“ */
  sbOrderAmGuenstigsten: centUnter(sb, sc) > 0 && centUnter(sb, tr) > 0,
  /** „fehlt dort nur einer, der Invesco MSCI ACWI Islamic“, Überschrift „S Broker mit fast allen Halal ETFs“ */
  sbFehltEiner: sbFehlt === 1,
  /** „Es fehlen die vier HSBC Islamic ETFs, Comgest Growth Europe und der Franklin Shariah Technology Fund“ (6 Namen) */
  trFehlenSechs: trE.y - trE.x === 6,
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

const ANDERE_DEPOTS = depotAnzahl - 3;
const ANKER_DEPOT = ANKER_VERGLEICH["/vergleich/depot"];

/** Elias' drei Fotos der Startseiten (SEO99-11), mit ffmpeg auf denselben Zuschnitt gebracht: 1600 × 816. Unverändert. */
const STARTSEITE = {
  sc: {
    src: "/blog/versus/scalable-capital-startseite.jpg",
    alt: "Startseite von Scalable Capital: Logo und Menü oben, groß die Überschrift „Der neue Ruhestandard“ und der Knopf „Konto eröffnen“",
  },
  tr: {
    src: "/blog/versus/trade-republic-startseite.jpg",
    alt: "Startseite von Trade Republic: Logo oben links, ein Mann mit Zeitschrift vor einem Weihnachtsbaum und der Satz „Was bietet deine Bank?“",
  },
  sb: {
    src: "/blog/versus/s-broker-startseite.jpg",
    alt: "Startseite von S Broker: Logo oben links, darunter „Neue Konditionen: Jetzt noch günstiger handeln!“ und „Ab 0,95 € pro Trade“",
  },
} as const;
const BILD_BREITE = 1600;
const BILD_HOEHE = 816;

/* Titel, Meta, Adresse */
const NAMEN = "Scalable Capital vs Trade Republic vs S Broker";
/** Sichtbare Überschrift (H1), wörtlich nach Elias (SEO100). */
export const H1_TITEL = `${NAMEN}: Vergleich für Muslime (2026)`;
/** Title-Tag unter 60 Zeichen (Prüfer Versus Fund 4); die H1 bleibt wörtlich. */
export const TITEL = `${NAMEN} für Muslime`;
export const META = `Scalable Capital, Trade Republic oder S Broker? Der Vergleich für Muslime: Zinsen, Halal ETFs, Order und Sparplan, dazu S Broker mit ${zahl(sbE)} Halal ETFs.`;

/**
 * Ein Satz für die Spitze (Runde 3, D5): S Broker liegt in unserem Vergleich vorn, und warum es sich für Halal ETFs lohnt. Er steht nur, wenn die
 * Daten ihn tragen (Platz 1 im Depot-Vergleich und die meisten Halal ETFs der drei); sonst bleibt der alte Satz über die meisten Halal ETFs.
 */
const hookSbVorn =
  platz(sb) === 1 && sbE.x > scE.x && sbE.x > trE.x
    ? `S Broker liegt in unserem Vergleich von ${depotAnzahl} Depots auf Platz 1 und hat mit ${zahl(sbE)} die meisten Halal ETFs, unter den zwei Apps liegt Scalable Capital vorn.`
    : `Die meisten Halal ETFs hat S Broker mit ${zahl(sbE)}, unter den zwei Apps liegt Scalable Capital vorn.`;

/** Hook als erster Absatz (V7, 50 bis 75 Wörter): beginnt mit dem Widerspruch, dann die Frage des Muslims und die Antwort aus den Daten. */
const HOOK = `Ein Vergleich nach Gebühren hilft dir als Muslim wenig. Für dich zählt zuerst, ob dein Geld ohne Zinsen liegt und wo du deine Halal ETFs kaufst. Ohne Zinsen geht es bei allen drei. ${hookSbVorn}`;

/** Inhaltsverzeichnis wie bei Base44 (R5): alle H2 und die H3, so lang wie die Seite sie hat. */
const EINTRAEGE: InhaltEintrag[] = [
  { id: "ueberblick", titel: "Auf einen Blick" },
  { id: "die-drei", titel: "Die drei im Überblick" },
  { id: "scalable", titel: "Scalable Capital", tief: true },
  { id: "trade-republic", titel: "Trade Republic", tief: true },
  { id: "s-broker", titel: "S Broker", tief: true },
  { id: "merkmale", titel: "Im Vergleich" },
  { id: "zinsen", titel: "Zinsen aufs Guthaben", tief: true },
  { id: "halal-etfs", titel: "Halal ETFs", tief: true },
  { id: "sukuk-gold", titel: "Sukuk und Gold", tief: true },
  { id: "sparplan", titel: "Sparplan", tief: true },
  { id: "preise", titel: "Was kosten sie?" },
  { id: "was-passt", titel: "Welches Depot passt?" },
  { id: "fazit", titel: "Mein Fazit" },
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
        steht unter <Base44Link href="/blog/halal-etf">Beste Halal ETFs 2026</Base44Link>.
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
    ],
  },
  {
    frage: "Worauf achte ich als Muslim bei diesen drei Depots?",
    antwort: [
      DEPOT_HALAL_SATZ,
      "Alle drei kannst du ohne Zinsen nutzen. Bei Scalable Capital aktivierst du das Tagesgeld nicht, bei S Broker beantragst du das KontoPlus nicht, bei Trade Republic lässt du die Zinsfunktion aus.",
      `${KREDIT_MARGIN} ${DERIVATE}`,
    ],
  },
  {
    frage: "Kann ich von Trade Republic zu Scalable Capital wechseln?",
    antwort: [
      "Ja. Du eröffnest das Depot bei Scalable Capital und beantragst dort den Depotübertrag. Für den Übertrag darf dein altes Depot kein Entgelt verlangen.",
      "Du kannst auch beide behalten. Zu S Broker geht es genauso.",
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
    brotkrumenSchema({ rubrik: "", titel: H1_TITEL, url: URL_VOLL }),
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
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TABELLE_KLASSE =
  "[&_tbody_th]:font-extrabold [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/**
 * Titelbild als Podest (D4, Elias SEO100-09: „das mit den Podest, wo S Broker auf eins war“): die drei Startseiten in der Reihenfolge der Plätze im
 * Depot-Vergleich (platz()), Platz 1 steht in der Mitte. Beim S-Broker-Foto fällt der weiße Balken oben weg (nur zugeschnitten, das Foto bleibt
 * unverändert), dazu der weiße Zipfel unten.
 */
const PODEST_FOTO = {
  [sc.id]: { src: STARTSEITE.sc.src, name: sc.name, domain: sc.domain, ausschnitt: "54%" },
  [tr.id]: { src: STARTSEITE.tr.src, name: tr.name, domain: tr.domain, ausschnitt: "48%" },
  [sb.id]: { src: STARTSEITE.sb.src, name: sb.name, domain: sb.domain, ausschnitt: "64%", oben: 0.125, unten: 0.09 },
};
export const TITELBILD_PODEST = [sc, tr, sb].sort((x, y) => platz(x) - platz(y)).map((a) => PODEST_FOTO[a.id]);

/** Die drei Zeilen „Nimm …, wenn“ unter der Tabelle (D5): in der Reihenfolge der Plätze im Depot-Vergleich, nie von Hand; ehrlich zu Trade Republic. */
const NIMM_SAETZE: Record<string, ReactNode> = {
  [sb.id]: (
    <>
      <strong>Nimm S Broker, wenn</strong> du {sbE.x} der {sbE.y} Halal ETFs in einem Depot willst, auch die vier HSBC Islamic ETFs.
    </>
  ),
  [sc.id]: (
    <>
      <strong>Nimm Scalable Capital, wenn</strong> du für deinen Halal-ETF-Sparplan viel Auswahl und alle {scS.y} Sukuk willst.
    </>
  ),
  [tr.id]: (
    <>
      <strong>Nimm Trade Republic nur, wenn</strong> du die App schon hast oder jede Woche sparen willst und dir {trE.x} Halal ETFs reichen.
    </>
  ),
};
const NIMM = [sc, tr, sb].sort((x, y) => platz(x) - platz(y)).map((a) => ({ id: a.id, satz: NIMM_SAETZE[a.id] }));

const foto = (k: keyof typeof STARTSEITE) => ({ src: STARTSEITE[k].src, alt: STARTSEITE[k].alt, breite: BILD_BREITE, hoehe: BILD_HOEHE });

const ScalableVsTradeRepublic = () => (
  <main className="bg-background">
    <Seo title={TITEL} description={META} path={PFAD} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={H1_TITEL}
          rubrik="Depot"
          bild={
            <TitelbildStartseiten
              bilder={TITELBILD_PODEST}
              alt={`Die Startseiten von ${TITELBILD_PODEST.map((b) => b.name).join(", ")} als Podest, ${TITELBILD_PODEST[0].name} auf Platz 1`}
            />
          }
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
        />
      }
      inhalt={<Base44Inhalt eintraege={EINTRAEGE} />}
      rechts={<Base44AufrufRechts titel={`Unsere Nr. 1 aus ${depotAnzahl} Depots`} knopfText="Vergleich öffnen" />}
      schluss={
        <Base44Schluss titel="Alle Depots für Muslime vergleichen" knopfText="Alle Depots vergleichen" ziel="/vergleich/depot" />
      }
      fuss={
        <p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>
      }
    >
      <Fliesstext>
        <p>{HOOK}</p>
      </Fliesstext>

      <section>
        <H2 id="ueberblick">{NAMEN} auf einen Blick</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="Scalable Capital, Trade Republic und S Broker im Vergleich: Zinsen, Halal ETFs, Order, Sparplan, Sukuk und Gold"
            spalten={["Scalable Capital", "Trade Republic", "S Broker"]}
            nrEinsSpalte={platz(sb) === 1 ? 2 : undefined}
            zeilen={[
              {
                schluessel: "fuer",
                merkmal: "Am besten für",
                werte: [`viele Halal ETFs und alle ${scS.y} Sukuk`, "nur, wenn du die App schon hast", sbAmBestenFuer],
              },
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
              { schluessel: "order", merkmal: "Order", werte: [orderEuro(sc), orderEuro(tr), orderEuro(sb)] },
              {
                schluessel: "sparplan",
                merkmal: "ETF-Sparplan",
                werte: [`ab ${sparrateAb(sc)} €`, `ab ${sparrateAb(tr)} €`, `ab ${sparrateAb(sb)} €`],
              },
              {
                schluessel: "sukuk-gold",
                merkmal: "Sukuk, Gold-ETCs",
                werte: [`${zahl(scS)}, ${zahl(scG)}`, `${zahl(trS)}, ${zahl(trG)}`, `${zahl(sbS)}, ${zahl(sbG)}`],
              },
            ]}
          />
        </div>
        <Fliesstext>
          {NIMM.map((n) => (
            <p key={n.id}>{n.satz}</p>
          ))}
        </Fliesstext>
      </section>

      {/* D7: die Google-Quelle weit oben, nach dem ersten Abschnitt und vor dem ersten blauen Aufruf, am Handy volle Textbreite. */}
      <GoogleKastenRuhig />

      {/* Aufruf 1 (D9): früh, Neugier statt Anpreisen, die Zahl der Depots aus den Daten. */}
      <Base44Aufruf form="top3" titel={`Die besten Halal Depots aus ${depotAnzahl}`} knopfText="Zeig mir den Vergleich" stelle="text-frueh" />

      <section>
        <H2 id="die-drei">Die drei im Überblick</H2>

        <H3 id="scalable">Scalable Capital: viele Halal ETFs und alle Sukuk</H3>
        <Base44Foto foto={foto("sc")} />
        <Fliesstext>
          <p>
            Bei <Base44Link href={sc.link ?? "/vergleich/depot"} partner={!!sc.link}>Scalable Capital{sc.link ? "*" : ""}</Base44Link> kaufst du {scE.x} der {scE.y} Halal
            ETFs und Fonds aus unserem Vergleich, dazu alle {scS.y} Sukuk und alle {scG.y} Gold- und Silber-ETCs. Ich nutze Scalable Capital selbst.
          </p>
          <p>Ein Minus hat er: Du handelst nur an deutschen Börsen, für einen Halal-ETF-Sparplan spielt das aber kaum eine Rolle.</p>
        </Fliesstext>

        <H3 id="trade-republic">Trade Republic: der Sparplan jede Woche</H3>
        <Base44Foto foto={foto("tr")} />
        <Fliesstext>
          <p>
            Bei {tr.link ? <Base44Link href={tr.link} partner>Trade Republic*</Base44Link> : "Trade Republic"} kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds,{" "}
            {trS.x} der {trS.y} Sukuk und alle {trG.y} Gold- und Silber-ETCs.
          </p>
          <p>Ich habe auch ein Konto bei Trade Republic.</p>
        </Fliesstext>

        <H3 id="s-broker">S Broker: fast alle Halal ETFs</H3>
        <Base44Foto foto={foto("sb")} />
        <Fliesstext>
          <p>
            <Base44Link href={sb.link ?? "/vergleich/depot"} partner={!!sb.link}>S Broker{sb.link ? "*" : ""}</Base44Link> ist der Sparkassen-Broker. In unserem Depot-Vergleich
            steht er auf Platz {platz(sb)} von {depotAnzahl}
            {sbSieger ? ` und trägt dort die Auszeichnung „${AUSZEICHNUNG_PLATZ_EINS}“` : ""}. Ein eigenes Konto habe ich bei S Broker nicht.
          </p>
        </Fliesstext>

        {/* Aufruf 2 (D9): in der Mitte „Finde dein Match“, anderer Text und andere Anordnung. */}
        <Base44Aufruf
          form="match"
          titel="Welches Depot passt zu dir?"
          satz="Ein kurzer Check, dann siehst du, welches Depot zu dir passt."
          knopfText="Finde dein Match"
          ziel={MATCH_ZIEL}
          stelle="text-mitte"
        />
      </section>

      <section>
        <H2 id="merkmale">{NAMEN} im Vergleich</H2>

        <H3 id="zinsen">Zinsen aufs Guthaben</H3>
        <Fliesstext>
          <p>Zinsen sind Riba, und Riba ist im Islam verboten. Darum zählt bei jedem Depot, was mit dem Geld passiert, das noch nicht angelegt ist.</p>
          <p>{ZINS_SPENDEN}</p>
          <p>
            <strong>Scalable Capital:</strong> {zinsSc} Das Tagesgeld ist ein eigenes Konto mit eigener IBAN, das du aktiv wählst und befüllst.
          </p>
          <p>
            <strong>Trade Republic</strong>
            {zinsTr.replace(/^Trade Republic/, "")} Hast du die Zinsfunktion schon an, schaltest du sie unter Cash, Kachel Zinsen, Verwalten und Deaktivieren
            wieder ab.
          </p>
          <p>
            <strong>S Broker:</strong> {zinsSb}
          </p>
          <p>
            <strong>Vorn: keiner, alle drei liegen gleich.</strong> {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen
            nutzen, die drei hier gehören dazu. Bei keinem bekommt dein Guthaben von selbst Zinsen.
          </p>
        </Fliesstext>

        <H3 id="halal-etfs">Halal ETFs</H3>
        <Fliesstext>
          <p>
            <strong>Scalable Capital:</strong> {scE.x} der {scE.y} Halal ETFs und Fonds. Comgest Growth Europe und den Franklin Shariah Technology Fund gibt es von
            den zwei Apps nur hier. <strong>Trade Republic:</strong> {trE.x}, darunter den iShares MSCI World Islamic. Es fehlen die vier HSBC Islamic ETFs, Comgest Growth Europe und der
            Franklin Shariah Technology Fund. <strong>S Broker:</strong> {sbE.x} der {sbE.y}, nur der Invesco MSCI ACWI Islamic fehlt.{" "}
            <strong>Vorn: S Broker.</strong> Zwischen den zwei Apps gewinnt Scalable Capital mit {scE.x - trE.x} Halal ETFs und Fonds mehr. Was die Fonds kosten,
            steht unter <Base44Link href="/blog/halal-etf">Beste Halal ETFs 2026</Base44Link>.
          </p>
        </Fliesstext>

        <H3 id="sukuk-gold">Sukuk und Gold</H3>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. <strong>Scalable Capital:</strong> alle {scS.y}. <strong>S Broker:</strong> {sbS.x}. <strong>Trade Republic:</strong> nur
            den iShares USD Sukuk, den bekommst du bei allen drei. Alle drei führen die {scG.y} Gold- und Silber-ETCs aus unserem Vergleich, du kaufst sie im selben Depot wie deinen ETF.{" "}
            <strong>Vorn: Scalable Capital,</strong> als einziges der drei mit allen {scS.y} Sukuk.
          </p>
        </Fliesstext>

        <H3 id="sparplan">Sparplan</H3>
        <Fliesstext>
          <p>
            <strong>Trade Republic:</strong> startet mit {sparrateAb(tr)} € und läuft {rhythmus(tr)}. <strong>Scalable Capital:</strong> startet auch mit{" "}
            {sparrateAb(sc)} € und läuft {rhythmus(sc)}. <strong>S Broker:</strong> startet mit {sparrateAb(sb)} € und läuft ebenfalls {rhythmus(sb)}.{" "}
            <strong>Vorn: Trade Republic.</strong> Willst du jede Woche einen kleinen Betrag in deinen Halal ETF legen, kann das von den dreien nur diese App. Für 100 € im Monat sind alle drei gleich gut.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="preise">Was kosten die drei?</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="Scalable Capital, Trade Republic und S Broker im Vergleich: Depot, ETF-Sparplan, Order und zehn Orders im Jahr"
            spalten={["Scalable Capital", "Trade Republic", "S Broker"]}
            zeilen={[
              { schluessel: "depot", merkmal: "Depot im Jahr", werte: ["0 €", "0 €", "0 €"] },
              { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: ["0 €", "0 €", "0 €"] },
              { schluessel: "order", merkmal: "Order", werte: [orderEuro(sc), orderEuro(tr), orderEuro(sb)] },
              { schluessel: "zehn", merkmal: "Zehn Orders im Jahr", werte: [zehnOrders(sc), zehnOrders(tr), zehnOrders(sb)] },
            ]}
          />
        </div>
        <Fliesstext>
          <p>
            Depot und ETF-Sparplan kosten bei allen drei 0 €. Unterschiede gibt es nur bei der einzelnen Order. Bei Scalable Capital kostet sie {orderEuro(sc)}.
            ETFs von iShares, Amundi, Vanguard und Xtrackers kaufst du von 250 € an ohne Ordergebühr, der Verkauf kostet wieder {orderEuro(sc)}.
          </p>
          <p>
            Bei Trade Republic kostet jede Order {orderEuro(tr)}. Trade Republic vs Scalable Capital ist hier fast ein Unentschieden, dazwischen liegt{" "}
            {centWort(centUnter(sc, tr))} je Order. Bei der normalen Order ist S Broker am günstigsten. Mit {orderEuro(sb)} zahlst du {centWort(centUnter(sb, sc))}{" "}
            weniger als bei Scalable Capital und {centWort(centUnter(sb, tr))} weniger als bei Trade Republic.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="was-passt">Welches Depot passt zu dir?</H2>
        <Fliesstext>
          <p>
            <strong>Du sparst jeden Monat in einen Halal ETF:</strong>
          </p>
          <ul>
            <li>Dann passen alle drei. Der ETF-Sparplan kostet überall 0 €, und dein Guthaben liegt ohne Zinsen.</li>
          </ul>
          <p>
            <strong>Du willst Sukuk und Gold im selben Depot:</strong>
          </p>
          <ul>
            <li>Dann nimm Scalable Capital. Dort bekommst du alle {scS.y} Sukuk und alle {scG.y} Gold- und Silber-ETCs neben deinen Halal ETFs.</li>
          </ul>
          <p>
            <strong>Du hast schon Trade Republic:</strong>
          </p>
          <ul>
            <li>Dann lass die Zinsfunktion aus.</li>
            <li>
              Für die fehlenden Halal ETFs nimmst du ein zweites Depot dazu. Was dafür passt, steht unter{" "}
              <Base44Link href="/blog/trade-republic-alternative">{ANKER_BEITRAG["/blog/trade-republic-alternative"]}</Base44Link>.
            </li>
          </ul>
        </Fliesstext>
        {/* Aufruf 3 (D9): hinten die Frage nach der Nummer 1 aus den Daten, die Logos als Zeilen. */}
        <Base44Aufruf
          form="top3-zwei"
          titel={`Warum ${topDrei()[0].anbieter.name} vorn liegt`}
          satz={`${depotOhneZinsen} der ${depotAnzahl} Depots kannst du ohne Zinsen nutzen. Im Vergleich siehst du, was den Unterschied macht.`}
          knopfText="Unterschiede ansehen"
          stelle="text-hinten"
        />
      </section>

      <section>
        <H2 id="fazit">Mein Fazit</H2>
        <Fliesstext>
          <p>Zwischen den zwei bekannten Apps liegt Scalable Capital für Muslime vorn, weil du dort mehr Halal ETFs und alle {scS.y} Sukuk kaufst.</p>
          <p>
            Ist dir die Auswahl am wichtigsten, schau dir S Broker an. Die anderen {ANDERE_DEPOTS} Depots findest du unter{" "}
            <Base44Link href="/vergleich/depot">{ANKER_DEPOT}</Base44Link>. Wie wir bewerten, steht in der{" "}
            <Base44Link href="/vergleiche/methodik">Methodik unserer Vergleiche</Base44Link>. Für den Sparplan jede Woche nimm Trade Republic, für die meisten Halal
            ETFs S Broker.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id="haeufige-fragen">Häufige Fragen</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
    </Base44Seite>
  </main>
);

export default ScalableVsTradeRepublic;
