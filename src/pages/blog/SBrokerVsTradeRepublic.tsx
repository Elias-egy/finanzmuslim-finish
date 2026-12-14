import { Fragment, type ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, YOUTUBE } from "@/components/blog/bausteine";
import {
  Fliesstext,
  FragenOffen,
  H2,
  H3,
  MATCH_ZIEL,
  RuhigeTabelle,
  TitelbildStartseiten,
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
  Quellen,
  quellenZitate,
} from "@/components/blog/bausteine2";
import { quellenVon } from "@/data/beitragQuellen";

/** SEO118 Runde 14: Quellen am Ende (SEO115-11), Liste in beitragQuellen.ts. */
const QUELLEN_LISTE = quellenVon("s-broker-vs-trade-republic");
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Foto,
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
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, depotSiegerId, tradeRepublic } from "@/data/depotRatgeber";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import { fotoDa } from "@/lib/blogFotos";
import { Base44AppBilder } from "@/components/blog/appBilderPaar";
import { DEPOT_APP_BILDER } from "@/data/depotAppBilder";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * Versus „mit drei“ nach dem Muster ScalableVsTradeRepublic.tsx (Elias SEO102-15: „die neue Blockvorlage ist die endgültige Vorlage“), Auftrag SEO103-8
 * (03.12.2026): gleiche Bausteine, gleiche Ordnung, gleiche Abstände. Gesucht sind S Broker und Trade Republic, Smartbroker+ ist der Dritte.
 *
 * Ordnung (VG24-08): Einstieg, Block 1 (Top 3 des Depot-Vergleichs), „auf einen Blick“ mit Tabelle, Block 2 (Selbsttest), „Die drei im Überblick“,
 * Block 3 („Platz 1 von N Depots: S Broker“, ein Logo, Partnerlink), danach bis zum Schluss kein Aufruf mehr, Schluss-Block. Kein Google-Kasten.
 * Plätze (Podest, Überschriften, Inhaltsverzeichnis, „Nimm …, wenn“) kommen aus depotReihe, nie von Hand.
 *
 * Alles, was im Text über Smartbroker+ steht, hat einen Wert in den Daten des Depot-Vergleichs (depotAnzeige „smartbroker-plus-depot“):
 * Halal ETFs und Fonds, Sukuk, Gold und Silber, Zins-Hinweis, Order samt Grenze „von 500 € an“, Sparplan und Rhythmus. Was die Daten nicht sagen, steht nicht da.
 * Das Muster sagt „S Broker hat die günstigste Order der drei“. Das stimmt mit Smartbroker+ nur bei Orders unter 500 €, darum steht es hier so (Prüfung
 * DATEN_AUSSAGEN.sbOrderUnterGrenze) und nicht als „günstigste Order“. Die Börsen-Zeile des Musters fällt weg: Alle drei handeln an denselben Plätzen.
 *
 * Karte: ~/.claude/handoffs/seo100-setup/karten-acht/s-broker-vs-trade-republic.seo.json. Hauptwort „s broker vs trade republic“ (Ahrefs 03.12.2026: 200 Suchen).
 * Kein Doppel: „trade republic alternative“ gehört /blog/trade-republic-halal (B1 Paket 1), „depot vergleich“ gehört /vergleich/depot, „scalable capital vs trade republic“
 * gehört /blog/scalable-capital-vs-trade-republic. Partnerlinks: S Broker und Smartbroker+ über ihren /out-Link aus den Daten, Trade Republic hat kein Partnerprogramm.
 * SEO118 Runde 14 (09.12.2026), Elias SEO118-07: „Ich auch immer S Broker als allererstes … So ist sogar besser, dass Trade Republic in der Mitte ist.“ Darum stehen alle
 * Tabellen und Listen in der Reihenfolge S Broker, Trade Republic, Smartbroker+ (S Broker ist Platz 1 aus den Daten, Test). Die Bilder bleiben. Freigegeben am selben Tag.
 */

const PFAD = "/blog/s-broker-vs-trade-republic";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "03.12.2026", iso: "2026-12-03T09:00:00+01:00" };
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
const RECHTSHINWEIS =
  "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich.";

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
const sb = finde("s-broker-direkt-depot");
const tr = (tradeRepublic as RohAnbieter | undefined) ?? finde("trade-republic-depot");
const sm = finde("smartbroker-plus-depot");
/** Die Nr. 1 des Depot-Vergleichs mit ihrem Partnerlink (/out/…); der Name kommt aus den Daten, nie von Hand. */
const NR_EINS = topDrei()[0].anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
/** Schluss: Knopf mit dem Namen der Nr. 1 aus den Daten. Die Karte rechts wiederholt ihn wie bei Base44. */
const SCHLUSS = {
  titel: "Das Depot, mit dem du als Muslim dein Halal-Portfolio aufbaust",
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Zählung fehlt: ${was}`);
  return x;
};
const sbE = must(anzahl(sb, "halalEtfsFonds"), "S Broker Halal ETFs");
const trE = must(anzahl(tr, "halalEtfsFonds"), "Trade Republic Halal ETFs");
const smE = must(anzahl(sm, "halalEtfsFonds"), "Smartbroker+ Halal ETFs");
const sbS = must(anzahl(sb, "halalSukuk"), "S Broker Sukuk");
const trS = must(anzahl(tr, "halalSukuk"), "Trade Republic Sukuk");
const smS = must(anzahl(sm, "halalSukuk"), "Smartbroker+ Sukuk");
const sbG = must(anzahl(sb, "halalEdelmetalle"), "S Broker ETCs");
const trG = must(anzahl(tr, "halalEdelmetalle"), "Trade Republic ETCs");
const smG = must(anzahl(sm, "halalEdelmetalle"), "Smartbroker+ ETCs");

const zahl = (n: { x: number; y: number }) => `${n.x} von ${n.y}`;
/** Wie `zahl`, aber mit geschützten Leerzeichen: in einer Tabellenzelle bricht „11 von 12“ nie mitten in der Angabe. */
const zahlZelle = (n: { x: number; y: number }) => `${n.x} von ${n.y}`;
/** Wert einer Kostenzeile aus den Daten als „0 €“. */
const euroWert = (a: RohAnbieter, feld: "depotgebuehr" | "etfSparplanKosten") => String(a.werte[feld] ?? "").replace(/\s?€$/, " €");
const reihe = (teile: string[]) => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} oder ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** Ordergebühr als „0,99 €“, die erste Zahl der Kostenangabe. */
const orderEuro = (a: RohAnbieter) => `${(kostenKurz(a.id, "orderkosten") ?? String(a.werte.orderkosten ?? "")).match(/\d+(?:,\d+)?/)?.[0] ?? ""} €`;
const euroZahl = (s: string) => Number(s.replace(/[^\d,]/g, "").replace(",", "."));
const euro = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const zehnOrders = (a: RohAnbieter) => euro(euroZahl(orderEuro(a)) * 10);
/** Grenze, von der an die Order nichts kostet („1€ je Order unter 500€, ab 500€: 0€“ bei Smartbroker+), aus `werte.orderkosten`; sonst null. */
const gratisAb = (a: RohAnbieter) => /ab ([\d.]+)\s?€: 0\s?€/.exec(String(a.werte.orderkosten ?? ""))?.[1] ?? null;
const smGrenze = gratisAb(sm);
/** Zelle „Order“ mit der Grenze aus den Daten, wo es eine gibt. */
const orderZelle = (a: RohAnbieter) => {
  const g = gratisAb(a);
  return g ? `${orderEuro(a).replace(" ", " ")}, ab ${g} €: 0 €` : orderEuro(a);
};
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
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
/** „11 von 70“: der Platz im Depot-Vergleich, aus `depotReihe`. */
const platzVon70 = (a: RohAnbieter) => `${platz(a)} von ${depotAnzahl}`;
/** „Ja“ nur, wenn die Zins-Ampel des Depot-Vergleichs grün ist (dort „Ohne Zinsen nutzbar“). */
const ohneZinsen = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut";

/** Abstand der Ordergebühr von `a` zu `b` in Cent, aus orderEuro() gerechnet. */
const centUnter = (a: RohAnbieter, b: RohAnbieter) => Math.round((euroZahl(orderEuro(b)) - euroZahl(orderEuro(a))) * 100);
const centWort = (n: number) => (n === 1 ? "ein Cent" : `${n} Cent`);
const sbFehlt = sbE.y - sbE.x;
/** Zeile „Am besten für“ bei Nr. 1: „unsere Nr. 1“ steht nur, wenn S Broker dort wirklich auf Platz 1 liegt, sonst der Platz. */
const rangKurz = (a: RohAnbieter) => (platz(a) === 1 ? "unsere Nr. 1" : `Platz ${platz(a)}`);
const amBestenFuer = (a: RohAnbieter, e: { x: number; y: number }) => (
  <>
    {zahlZelle(e)}
    {/* Am Handy (Spalte nur rund 90 px breit) fällt „Halal ETFs“ weg: so bleibt die Zelle bei zwei Zeilen. */}
    <span className="hidden md:inline"> Halal ETFs</span>, {rangKurz(a)}
  </>
);
const sbSieger = depotSiegerId === sb.id;

/** Teil „Kaufbar: …“ bzw. „Nicht im Angebot: …“ aus dem Beleg der Halal-ETF-Zeile (quellen.halalEtfsFonds.hinweis). */
const hinweisTeil = (a: RohAnbieter, teil: "Kaufbar" | "Nicht im Angebot", feld: "halalEtfsFonds" | "halalSukuk" = "halalEtfsFonds") => {
  const hinweis = String(a.quellen?.[feld]?.hinweis ?? "");
  const m = teil === "Kaufbar" ? /Kaufbar: (.*?)(?: Nicht im Angebot:|$)/.exec(hinweis) : /Nicht im Angebot: (.*)$/.exec(hinweis);
  return m ? m[1] : "";
};
const hsbcKaufbar = (a: RohAnbieter) => (hinweisTeil(a, "Kaufbar").match(/HSBC/g) ?? []).length;
const hsbcNichtImAngebot = (a: RohAnbieter) => (hinweisTeil(a, "Nicht im Angebot").match(/HSBC/g) ?? []).length;
const hatIsharesSukuk = (a: RohAnbieter) => /iShares USD Sukuk/.test(hinweisTeil(a, "Kaufbar", "halalSukuk"));

/** Aussagen im Text, die fest geschrieben sind und nur stimmen, solange die Daten sie tragen (Test). */
export const DATEN_AUSSAGEN = {
  /** Einstieg „S Broker hat die größte Halal-Auswahl“ */
  sbMeisteEtfs: sbE.x > smE.x && sbE.x > trE.x,
  /** „nur der Invesco MSCI ACWI Islamic fehlt“ bei S Broker */
  sbFehltNurAcwi: sbFehlt === 1 && /Invesco MSCI ACWI/.test(hinweisTeil(sb, "Nicht im Angebot")),
  /** „Es fehlen die vier Halal ETFs von HSBC“ bei Smartbroker+ */
  smFehlenVierHsbc: smE.y - smE.x === 4 && hsbcNichtImAngebot(sm) === 4,
  /** „Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund“ bei Trade Republic */
  trFehlenSechs: trE.y - trE.x === 6 && hsbcNichtImAngebot(tr) === 4,
  /** „auch die vier Halal ETFs von HSBC“ bei S Broker */
  sbHsbcVier: hsbcKaufbar(sb) === 4,
  /** „Alle drei nutzt du ohne Zinsen“, „Alle drei hier gehören dazu“ */
  alleOhneZinsen: [sb, tr, sm].every(ohneZinsen),
  /** Smartbroker+ „Orders von 500 € an ohne Gebühr“: die Daten tragen die Grenze (werte.orderkosten und der Beleg der Order) */
  smOrderGratisAb: smGrenze !== null && /ab 500 EUR Ordervolumen/.test(String(sm.quellen?.orderkosten?.hinweis ?? "")),
  /** „Mit 0,95 € zahlst du 5 Cent weniger als bei Trade Republic und bei Smartbroker+ unter 500 €“ */
  sbOrderUnterGrenze: centUnter(sb, tr) > 0 && centUnter(sb, sm) > 0 && smGrenze !== null,
  /** „Trade Republic vs Smartbroker+ ist unter 500 € ein Unentschieden“ */
  trSmGleicheOrder: centUnter(tr, sm) === 0,
  /** „Jede Woche … geht nur bei Trade Republic“ */
  nurTrWoechentlich: /Woche/.test(String(tr.werte.intervalle)) && ![sb, sm].some((a) => /Woche/.test(String(a.werte.intervalle))),
  /** „S Broker läuft ebenfalls jeden Monat …“ (gleicher Rhythmus wie Smartbroker+) */
  sbSmGleicherRhythmus: sb.werte.intervalle === sm.werte.intervalle,
  /** „startet auch mit 1 €“ bei Smartbroker+ (gleiche Sparrate wie Trade Republic) */
  smTrGleicheSparrate: sparrateAb(sm) === sparrateAb(tr),
  /** „Smartbroker+ alle 3 Sukuk“, „Den iShares USD Sukuk bekommst du bei allen drei“ */
  smAlleSukuk: smS.x === smS.y && [sb, tr, sm].every(hatIsharesSukuk),
  /** „Alle drei führen die 7 Gold- und Silberprodukte“ */
  alleGoldVoll: [sbG, trG, smG].every((g) => g.x === g.y && g.y === smG.y),
  /** „S Broker steht auf Platz 1 … Auszeichnung Bestes Halal-Depot“ (wie auf /vergleich/depot) */
  sbSieger,
  /** Plätze 1, 2 und 11: Smartbroker+ liegt zwischen S Broker und Trade Republic */
  plaetzeFolge: platz(sb) < platz(sm) && platz(sm) < platz(tr),
  /** „Depot und ETF-Sparplan kosten bei allen drei 0 €“ (aus werte.depotgebuehr und werte.etfSparplanKosten) */
  alleDreiNull: [sb, tr, sm].every((a) => /^0\s?€$/.test(String(a.werte.depotgebuehr)) && /^0\s?€$/.test(String(a.werte.etfSparplanKosten))),
  /** Die Nr. 1 des Depot-Vergleichs ist S Broker und hat einen Partnerlink (Knopf „Zu S Broker“) */
  nrEinsIstSbMitLink: NR_EINS.id === sb.id && Boolean(NR_EINS.link),
};

const zinsSb = zinsHinweis("depot", sb) ?? "";
const zinsTr = zinsHinweis("depot", tr) ?? "";
const zinsSm = zinsHinweis("depot", sm) ?? "";

const ANDERE_DEPOTS = depotAnzahl - 3;
const ANKER_DEPOT = ANKER_VERGLEICH["/vergleich/depot"];

/** Die Fotos der Startseiten, mit ffmpeg auf denselben Zuschnitt gebracht: 1600 × 816. Das von Smartbroker+ macht der Foto-Helfer; ohne Datei bleibt die Stelle leer (fotoDa). */
const STARTSEITE = {
  sb: {
    src: "/blog/versus/s-broker-startseite.jpg",
    alt: "Startseite von S Broker: Logo oben links, darunter „Neue Konditionen: Jetzt noch günstiger handeln!“ und „Ab 0,95 € pro Trade“",
  },
  tr: {
    src: "/blog/versus/trade-republic-startseite.jpg",
    alt: "Startseite von Trade Republic: Logo oben links, ein Mann mit Zeitschrift vor einem Weihnachtsbaum und der Satz „Was bietet deine Bank?“",
  },
  sm: {
    src: "/blog/versus/smartbroker-plus-startseite.jpg",
    alt: "Bildschirmfoto der Startseite von Smartbroker+",
  },
} as const;
const BILD_BREITE = 1600;
const BILD_HOEHE = 816;
const SM_FOTO_DA = fotoDa(STARTSEITE.sm.src);

/* Titel, Meta, Adresse */
const NAMEN = "S Broker vs Trade Republic vs Smartbroker+";
/** H1 und Title-Tag sind getrennt (siehe unten); Hauptwort vorn, Jahr. */
export const H1_TITEL = `${NAMEN}: Welches Depot ist das beste für Muslime in 2026?`;
/** Title-Tag (SEO103 Nacht Schritt 2, titel-korrektur.tsv, B5): unter 60 Zeichen (59). Die H1 ist die Karte B5 der Themenliste, wörtlich. */
export const TITLE_TAG = `${NAMEN} für Muslime 2026`;
export const TITEL = H1_TITEL;
export const META = `S Broker, Trade Republic oder Smartbroker+? Der Vergleich für Muslime: Zinsen, Halal ETFs, Order und Sparplan, dazu S Broker mit ${zahl(sbE)} Halal ETFs.`;

/**
 * Worin sich die drei unterscheiden: je Anbieter ein Schwerpunkt, nur aus den Daten. Sagen die Daten es nicht, steht der Teil nicht da.
 */
const unterschiedSatz = (() => {
  const teile = [
    DATEN_AUSSAGEN.sbMeisteEtfs ? "S Broker hat die größte Halal-Auswahl" : "",
    DATEN_AUSSAGEN.smOrderGratisAb ? `Smartbroker+ Orders von ${smGrenze} € an ohne Gebühr` : "",
    DATEN_AUSSAGEN.nurTrWoechentlich ? "Trade Republic als einzige einen Sparplan jede Woche" : "",
  ].filter(Boolean);
  return teile.length === 3 ? `Die drei unterscheiden sich vor allem hier: ${teile[0]}, ${teile[1]}, ${teile[2]}.` : "";
})();

/**
 * Ein Satz für die Spitze: S Broker liegt in unserem Vergleich vorn, mit den Plätzen der anderen beiden. Er steht nur, wenn die Daten ihn tragen
 * (Platz 1 im Depot-Vergleich, die meisten Halal ETFs, Reihenfolge der Plätze); sonst bleibt der kürzere Satz.
 */
const hookSbVorn =
  platz(sb) === 1 && DATEN_AUSSAGEN.sbMeisteEtfs && DATEN_AUSSAGEN.plaetzeFolge
    ? `S Broker liegt in unserem Vergleich von ${depotAnzahl} Depots auf Platz 1 und hat mit ${zahl(sbE)} die meisten Halal ETFs, Smartbroker+ folgt auf Platz ${platz(sm)} und Trade Republic auf Platz ${platz(tr)}.`
    : `Die meisten Halal ETFs hat ${DATEN_AUSSAGEN.sbMeisteEtfs ? `S Broker mit ${zahl(sbE)}` : "keiner der drei allein"}, in unserem Vergleich von ${depotAnzahl} Depots liegen S Broker auf Platz ${platz(sb)}, Smartbroker+ auf Platz ${platz(sm)} und Trade Republic auf Platz ${platz(tr)}.`;

/**
 * SEO107 Z08 (05-system Regel 1, 5): Der erste Absatz beginnt wortgleich mit dem Hauptwort „S Broker vs Trade Republic“ (Bauliste Z08, 110 Suchen) und beantwortet
 * mit Name und Zahl, unter 300 Zeichen. Danach der Widerspruch („Jeder vergleicht Kosten“), dann worin sich die drei unterscheiden.
 */
export const ANTWORT_ZUERST = hookSbVorn;

/** SEO118-09 (Elias: „der erste Satz sollte immer eine Hook sein“): die Hook vor der Antwort, ohne „Hauptwort:“. */
export const HOOK_SATZ = "Jeder vergleicht Kosten. Als Muslim brauchst du eine andere Frage: Liegt dein Geld ohne Zinsen, und kannst du dort deine Halal ETFs kaufen?";
const HOOK = [
  ANTWORT_ZUERST,
  "Halal ETFs sind islamisch geprüfte Fonds, die du an der Börse kaufst.",
  ...(unterschiedSatz ? [`${unterschiedSatz} Ohne Zinsen geht es bei allen drei.`] : []),
];

/** Regel 7: Rubrik über die Props am Kopf und im Schema (vorher nur über RUBRIK_JE_BEITRAG). */
const RUBRIK = { rubrik: "Depot", ziel: "/vergleich/depot" };

/** Inhaltsverzeichnis wie bei Base44: alle H2 und die H3, so lang wie die Seite sie hat. */
const EINTRAEGE: InhaltEintrag[] = [
  { id: "ueberblick", titel: "Auf einen Blick" },
  { id: "die-drei", titel: "Die drei im Überblick" },
  { id: "s-broker", titel: `S Broker (Nr. ${platz(sb)})`, tief: true },
  { id: "trade-republic", titel: `Trade Republic (Nr. ${platz(tr)})`, tief: true },
  { id: "smartbroker-plus", titel: `Smartbroker+ (Nr. ${platz(sm)})`, tief: true },
  { id: "merkmale", titel: "Im Vergleich" },
  { id: "zinsen", titel: "Zinsen aufs Guthaben", tief: true },
  { id: "halal-etfs", titel: "Halal ETFs", tief: true },
  { id: "sukuk-gold", titel: "Islamische Anleihen und Gold", tief: true },
  { id: "sparplan", titel: "Sparplan", tief: true },
  { id: "preise", titel: "Was kosten sie?" },
  { id: "was-passt", titel: "Welches Depot passt?" },
  { id: "fazit", titel: "Mein Fazit" },
  { id: "haeufige-fragen", titel: "Häufige Fragen" },
  { id: "quellen-liste", titel: "Quellen" },
];

const FRAGEN: Frage[] = [
  {
    frage: "Was ist besser, S Broker oder Trade Republic?",
    antwort: [
      `Für mehr Halal ETFs passt S Broker besser. Dort kaufst du ${sbE.x} der ${sbE.y} Halal ETFs und Fonds aus unserem Vergleich, bei Trade Republic ${trE.x}.`,
      `Wer jede Woche sparen will, findet das nur bei Trade Republic. Eine Order kostet bei S Broker ${orderEuro(sb)}, bei Trade Republic ${orderEuro(tr)}.${
        DATEN_AUSSAGEN.plaetzeFolge ? ` Smartbroker+ liegt in unserem Vergleich dazwischen, auf Platz ${platz(sm)}.` : ""
      }`,
    ],
  },
  {
    frage: "Smartbroker vs Trade Republic: Was ist für Anfänger besser?",
    antwort: [
      `Beide passen für Anfänger.${
        DATEN_AUSSAGEN.smTrGleicheSparrate ? ` Der ETF-Sparplan kostet bei beiden ${euroWert(sm, "etfSparplanKosten")} und startet mit ${sparrateAb(sm)} €.` : ""
      }`,
      `Zwischen den zwei entscheidet, was du kaufen willst: ${zahl(smE)} Halal ETFs bei Smartbroker+, ${trE.x} bei Trade Republic, dafür dort ein Sparplan jede Woche. Die iOS-App hat bei Trade Republic ${appIos(tr)} von 5 Sternen, bei Smartbroker+ ${appIos(sm)}.`,
    ],
  },
  {
    frage: "Smartbroker plus vs Trade Republic: Welche Halal ETFs gibt es?",
    antwort: [
      <>
        Bei Smartbroker+ kaufst du {smE.x} der {smE.y} Halal ETFs und Fonds aus unserem Vergleich, dazu alle {smS.y} islamischen Anleihen (Sukuk).
        {DATEN_AUSSAGEN.smFehlenVierHsbc ? " Es fehlen die vier Halal ETFs von HSBC." : ""}
      </>,
      <>
        Bei Trade Republic sind es {trE.x} der {trE.y}. Was die Fonds kosten, steht unter <Base44Link href="/blog/halal-etf">{beitragName("/blog/halal-etf")}</Base44Link>.
      </>,
      <>
        Das sind iShares MSCI World Islamic, iShares MSCI Emerging Markets Islamic, iShares MSCI USA Islamic, Invesco Dow Jones Islamic Global Developed Markets, Invesco
        MSCI ACWI Islamic und HANetf Saturna Al-Kawthar.
      </>,
    ],
  },
  {
    frage: "S Broker Zinsen und Smartbroker plus Zinsen: Was lasse ich aus?",
    antwort: [`S Broker: ${zinsSb}`, `Smartbroker+: ${zinsSm}`],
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
      "Alle drei kannst du ohne Zinsen nutzen. Bei S Broker beantragst du das KontoPlus nicht, bei Smartbroker+ eröffnest du das Zinskonto nicht, bei Trade Republic lässt du die Zinsfunktion aus.",
      `${KREDIT_MARGIN} ${DERIVATE}`,
    ],
  },
  {
    frage: "Trade Republic vs S Broker: Kann ich das Depot wechseln?",
    antwort: [
      "Ja. Du eröffnest das Depot bei S Broker und beantragst dort den Depotübertrag. Für den Übertrag darf dein altes Depot kein Entgelt verlangen.",
      "Du kannst auch beide behalten. Zu Smartbroker+ geht es genauso.",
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
      inLanguage: "de",
      image: SM_FOTO_DA ? `${SITE}/og/blog--s-broker-vs-trade-republic.jpg` : `${SITE}${TITELBILD_F_JPG}`,
      citation: quellenZitate(QUELLEN_LISTE),
    },
    faqSchema(FRAGEN, URL_VOLL),
    brotkrumenSchema({ rubrik: RUBRIK.rubrik, rubrikZiel: RUBRIK.ziel, titel: H1_TITEL, url: URL_VOLL }),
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
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/**
 * Titelbild als Podest: die drei Startseiten in der Reihenfolge der Plätze im Depot-Vergleich (platz()), Platz 1 steht in der Mitte. Beim S-Broker-Foto fällt der
 * weiße Balken oben weg (nur zugeschnitten, das Foto bleibt unverändert), dazu der weiße Zipfel unten. Das Foto von Smartbroker+ kommt vom Foto-Helfer; solange
 * es fehlt, zeigt der Kopf das F-Bild (Bildart B3, nie eine große Zahl).
 */
const PODEST_FOTO = {
  [sb.id]: { src: STARTSEITE.sb.src, name: sb.name, domain: sb.domain, ausschnitt: "64%", oben: 0.125, unten: 0.09, platz: platz(sb) },
  [tr.id]: { src: STARTSEITE.tr.src, name: tr.name, domain: tr.domain, ausschnitt: "48%", platz: platz(tr) },
  [sm.id]: { src: STARTSEITE.sm.src, name: sm.name, domain: sm.domain, ausschnitt: "50%", platz: platz(sm) },
};
export const TITELBILD_PODEST = [sb, tr, sm].sort((x, y) => platz(x) - platz(y)).map((a) => PODEST_FOTO[a.id]);

/**
 * Die drei Zeilen „Nimm …, wenn“ unter der Tabelle: in der Reihenfolge der Plätze im Depot-Vergleich, S Broker vorn mit der Auswahl, Smartbroker+ und Trade Republic
 * ehrlich mit ihrem Wert aus den Daten; kein Satz lässt einen anderen besser als S Broker wirken. Alle Zahlen aus den Daten.
 */
/** Ohne Foto von Smartbroker+ zeigt der Kopf das blaue Logo-Titelbild der Bestenlisten: die Zahl der Depots im Vergleich und die drei Logos in der Reihenfolge ihrer Plätze (depotReihe). */
export const TITELBILD_LOGOS = [sb, tr, sm].sort((x, y) => platz(x) - platz(y)).map(({ id, name, domain }) => ({ id, name, domain }));
/** Die echten Plätze aus depotReihe über den Kacheln des Logo-Titelbilds (Elias VG24-08: „Nr. 1“, „Nr. 2“, „Nr. 11“), gleiche Reihenfolge wie TITELBILD_LOGOS. */
export const TITELBILD_PLAETZE = [sb, tr, sm].sort((x, y) => platz(x) - platz(y)).map((a) => platz(a));

const NIMM_SAETZE: Record<string, ReactNode> = {
  [sb.id]: (
    <>
      <strong>Nimm S Broker (Nr.&nbsp;{platz(sb)} bei uns), wenn</strong> du fast die komplette Halal-Auswahl ({zahl(sbE)} Halal ETFs und Fonds) willst: Die Order kostet{" "}
      {orderEuro(sb)}.
    </>
  ),
  [sm.id]: (
    <>
      <strong>Nimm Smartbroker+ (Nr.&nbsp;{platz(sm)}), wenn</strong> dir {smE.x} Halal ETFs reichen
      {DATEN_AUSSAGEN.smOrderGratisAb ? ` und du Orders von ${smGrenze} € an ohne Gebühr kaufen willst.` : "."}
    </>
  ),
  [tr.id]: (
    <>
      <strong>Nimm Trade Republic (Nr.&nbsp;{platz(tr)}), wenn</strong> du die App schon hast und dir {trE.x} Halal ETFs reichen.
    </>
  ),
};
const NIMM = [sb, tr, sm].sort((x, y) => platz(x) - platz(y)).map((a) => ({ id: a.id, satz: NIMM_SAETZE[a.id] }));

/** Erster Satz des Fazits: S Broker zuerst, mit dem Platz im Depot-Vergleich, den Halal ETFs und der Order aus den Daten; ohne Platz 1 steht nur, was die Daten tragen. */
const fazitSbVorn =
  platz(sb) === 1
    ? `S Broker liegt in unserem Vergleich auf Platz 1 von ${depotAnzahl} Depots: Du kaufst dort ${zahl(sbE)} Halal ETFs und Fonds und zahlst ${orderEuro(sb)} je Order.`
    : `S Broker steht in unserem Vergleich auf Platz ${platz(sb)} von ${depotAnzahl} Depots und hat mit ${zahl(sbE)} Halal ETFs ${DATEN_AUSSAGEN.sbMeisteEtfs ? "die meisten der drei" : "viele"}.`;

/**
 * „Welches Depot passt zu dir?“: in der Reihenfolge der Plätze im Depot-Vergleich, S Broker zuerst und klar als unsere Nr. 1 (Platz aus depotReihe),
 * dann Smartbroker+, Trade Republic nur, wenn du die App schon hast.
 */
const PASST_FAELLE: Record<string, { id: string; knoten: ReactNode }> = {
  [sb.id]: {
    id: "sb",
    knoten: (
      <>
        <p>
          <strong>Du willst die komplette Halal-Auswahl:</strong>
        </p>
        <ul>
          <li>
            Dann nimm S Broker, bei uns Platz {platz(sb)} von {depotAnzahl}. Du kaufst dort {zahl(sbE)} Halal ETFs und Fonds
            {DATEN_AUSSAGEN.sbHsbcVier ? ", auch die vier Halal ETFs von HSBC" : ""}, und eine Order kostet {orderEuro(sb)}.
          </li>
        </ul>
      </>
    ),
  },
  [sm.id]: {
    id: "sm",
    knoten: (
      <>
        <p>
          <strong>Dir reichen {smE.x} Halal ETFs und du kaufst auch größere Orders:</strong>
        </p>
        <ul>
          <li>
            Dann nimm Smartbroker+, bei uns Platz {platz(sm)} von {depotAnzahl}. Du kaufst dort {zahl(smE)} Halal ETFs und Fonds, alle {smS.y} islamischen Anleihen (Sukuk), Gold und
            Silber{DATEN_AUSSAGEN.smOrderGratisAb ? `, und Orders von ${smGrenze} € an kosten nichts` : ""}.
          </li>
        </ul>
      </>
    ),
  },
  [tr.id]: {
    id: "tr",
    knoten: (
      <>
        <p>
          <strong>Du hast die App von Trade Republic schon:</strong>
        </p>
        <ul>
          <li>Reichen dir {trE.x} Halal ETFs, bleib dabei und lass die Zinsfunktion aus.</li>
          <li>
            Für die fehlenden Halal ETFs nimmst du ein zweites Depot dazu. Was dafür passt, steht unter{" "}
            <Base44Link href="/blog/trade-republic-alternative">{beitragName("/blog/trade-republic-alternative")}</Base44Link>.
          </li>
        </ul>
      </>
    ),
  },
};
const PASST = [sb, tr, sm].sort((x, y) => platz(x) - platz(y)).map((a) => PASST_FAELLE[a.id]);

const foto = (k: keyof typeof STARTSEITE) => ({ src: STARTSEITE[k].src, alt: STARTSEITE[k].alt, breite: BILD_BREITE, hoehe: BILD_HOEHE });

const SBrokerVsTradeRepublic = () => (
  <main className="bg-background">
    {/* SEO104 (Teilen-Bild = Titelbild): solange der Kopf das F-Bild zeigt, ist das Teilen-Bild das F-Bild als JPG; mit dem Dreier-Bild (S Broker, Smartbroker+, Trade Republic) kommt dessen Datei hierher. */}
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={SM_FOTO_DA ? undefined : `${SITE}${TITELBILD_F_JPG}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={H1_TITEL}
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
          bild={
            SM_FOTO_DA ? (
              <TitelbildStartseiten
                bilder={TITELBILD_PODEST}
                alt={`Die Startseiten von ${TITELBILD_PODEST.map((b) => b.name).join(", ")} als Podest, ${TITELBILD_PODEST[0].name} auf Platz 1`}
              />
            ) : (
              // Bildart B3 (ENDSYSTEM 3, Elias VG24-09: „Ja, dann mach einfach immer dieses Finanzmuslim, dieses F-Bild“) statt der verbotenen Zahl „70 Depots“, bis das Foto von Smartbroker+ da ist.
              <Base44Titelbild alt="Das Zeichen von finanzmuslim auf blauer Fläche" />
            )
          }
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
        />
      }
      inhalt={<Base44Inhalt eintraege={EINTRAEGE} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={NR_EINS.id === sb.id ? { src: STARTSEITE.sb.src, alt: "Bildschirmfoto der Startseite von S Broker", breite: BILD_BREITE, hoehe: BILD_HOEHE } : undefined} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        <p data-hook="">{HOOK_SATZ}</p>
        {HOOK.map((absatz, i) => (
          <p key={absatz} data-antwort-zuerst={i === 0 ? "" : undefined}>
            {absatz}
          </p>
        ))}
        {/* SEO107 Z08 (Regel 25): die Money Page im ersten Drittel, noch vor dem ersten Aufruf. */}
        <p>
          Alle {depotAnzahl} Depots mit Platz, Kosten und Halal ETFs siehst du unter <Base44Link href="/vergleich/depot">{ANKER_DEPOT}</Base44Link>.
        </p>
      </Fliesstext>

      {/* Block 1 (VG24-08): die Top 3 aus dem Depot-Vergleich, direkt vor dem ersten Abschnitt. */}
      <Base44Aufruf erster form="top3" titel="Meine Halal-Top 3 aus den Depots" knopfText="Zu meiner Top 3" stelle="text-vorn" />

      <section>
        <H2 id="ueberblick">{NAMEN} auf einen Blick</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="S Broker, Trade Republic und Smartbroker+ im Vergleich: Zinsen, Halal ETFs, Order, Sparplan, Sukuk und Gold"
            spalten={["S Broker", "Trade Republic", "Smartbroker+"]}
            nrEinsSpalte={platz(sb) === 1 ? 0 : undefined}
            zeilen={[
              { schluessel: "platz", merkmal: "Platz bei uns", werte: [platzVon70(sb), platzVon70(tr), platzVon70(sm)] },
              {
                schluessel: "fuer",
                merkmal: "Am besten für",
                werte: [amBestenFuer(sb, sbE), "nur, wenn du die App hast", amBestenFuer(sm, smE)],
              },
              {
                schluessel: "zinsen",
                merkmal: "Ohne Zinsen nutzbar",
                werte: [
                  ohneZinsen(sb) ? "ja, KontoPlus nicht beantragen" : "offen",
                  ohneZinsen(tr) ? "ja, Zinsfunktion aus lassen" : "offen",
                  ohneZinsen(sm) ? "ja, Zinskonto nicht eröffnen" : "offen",
                ],
              },
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: [zahlZelle(sbE), zahlZelle(trE), zahlZelle(smE)] },
              { schluessel: "order", merkmal: "Order", werte: [orderZelle(sb), orderZelle(tr), orderZelle(sm)] },
              {
                schluessel: "sparplan",
                merkmal: "ETF-Sparplan",
                werte: [`ab ${sparrateAb(sb)} €`, `ab ${sparrateAb(tr)} €`, `ab ${sparrateAb(sm)} €`],
              },
              {
                schluessel: "sukuk-gold",
                merkmal: "Islamische Anleihen, Gold",
                werte: [`${zahlZelle(sbS)}, ${zahlZelle(sbG)}`, `${zahlZelle(trS)}, ${zahlZelle(trG)}`, `${zahlZelle(smS)}, ${zahlZelle(smG)}`],
              },
            ]}
          />
        </div>
        <Fliesstext>
          {NIMM.map((n) => (
            <p key={n.id}>{n.satz}</p>
          ))}
          {/* Kosten schon im oberen Teil, aus den Daten (Depot, ETF-Sparplan und die drei Orders). */}
          {DATEN_AUSSAGEN.alleDreiNull && DATEN_AUSSAGEN.smOrderGratisAb && (
            <p>
              Depot und ETF-Sparplan kosten bei allen drei 0&nbsp;€. Die Order kostet bei S Broker {orderEuro(sb)}, bei Trade Republic {orderEuro(tr)} und bei Smartbroker+{" "}
              {orderEuro(sm)}, von {smGrenze}&nbsp;€ an nichts.
            </p>
          )}
        </Fliesstext>
      </section>

      {/* Block 2 (VG24-08): unter dem Überblick der Selbsttest. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id="die-drei">Die drei im Überblick</H2>

        {/* VG24-08: der Platz aus depotReihe steht in jeder Überschrift. */}
        <H3 id="s-broker">{`S Broker, Nr. ${platz(sb)} bei uns: fast alle Halal ETFs`}</H3>
        {fotoDa(STARTSEITE.sb.src) && <Base44Foto foto={foto("sb")} />}
        <Fliesstext>
          <p>
            <Base44Link href={sb.link ?? "/vergleich/depot"} partner={!!sb.link}>S Broker{sb.link ? "*" : ""}</Base44Link> ist der Sparkassen-Broker. Du kaufst dort {zahl(sbE)} Halal ETFs und
            Fonds aus unserem Vergleich, dazu {zahl(sbS)} islamischen Anleihen (Sukuk), Gold und Silber.
          </p>
          <p>
            In unserem Depot-Vergleich steht er auf Platz {platz(sb)} von {depotAnzahl}
            {sbSieger ? ` und trägt dort die Auszeichnung „${AUSZEICHNUNG_PLATZ_EINS}“` : ""}.
          </p>
        </Fliesstext>

        <H3 id="trade-republic">{`Trade Republic, Nr. ${platz(tr)} bei uns: der Sparplan jede Woche`}</H3>
        {fotoDa(STARTSEITE.tr.src) && <Base44Foto foto={foto("tr")} />}
        <Fliesstext>
          <p>
            Bei {tr.link ? <Base44Link href={tr.link} partner>Trade Republic*</Base44Link> : "Trade Republic"} kaufst du {zahl(trE)} Halal ETFs und Fonds, {zahl(trS)}{" "}
            islamischen Anleihen und alle {trG.y} Gold- und Silberprodukte. In unserem Depot-Vergleich liegt es auf Platz {platz(tr)} von {depotAnzahl}.
          </p>
        </Fliesstext>

        <H3 id="smartbroker-plus">{`Smartbroker+, Nr. ${platz(sm)} bei uns: ${[DATEN_AUSSAGEN.smAlleSukuk ? "alle Sukuk" : "", DATEN_AUSSAGEN.smOrderGratisAb ? `Orders von ${smGrenze} € an gratis` : ""].filter(Boolean).join(", ") || "viele Halal ETFs"}`}</H3>
        {/* Elias SEO118-09: „bei Smart Broker hast du nicht mal ein Bild vorne“. Die Startseite von Smartbroker+ lässt sich in Elias' Chrome nicht öffnen (Domain für die
            Erweiterung gesperrt); bis das Foto da ist, stehen hier die zwei Bilder der App aus dem App Store (depotAppBilder.ts), wie bei der KT Bank. */}
        {SM_FOTO_DA ? <Base44Foto foto={foto("sm")} /> : <Base44AppBilder bilder={DEPOT_APP_BILDER.smartbroker} />}
        <Fliesstext>
          <p>
            Bei <Base44Link href={sm.link ?? "/vergleich/depot"} partner={!!sm.link}>Smartbroker+{sm.link ? "*" : ""}</Base44Link> kaufst du {zahl(smE)} Halal ETFs und Fonds aus
            unserem Vergleich, alle {smS.y} islamischen Anleihen (Sukuk) und alle {smG.y} Gold- und Silberprodukte. In unserem Depot-Vergleich liegt es auf Platz {platz(sm)} von{" "}
            {depotAnzahl}.
          </p>
        </Fliesstext>
      </section>

      {/* Block 3 (VG24-05, VG24-08: „Platz 1 von 70. Doch das ist gut“): ein Logo, Platz und Zahl aus den Daten, Partnerlink. Danach bis zum Schluss kein Aufruf mehr. */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${topDrei()[0].platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={NR_EINS.id === sb.id ? `${zahl(sbE)} Halal ETFs und Fonds, die Order für ${orderEuro(sb)}.` : undefined}
        // Kurz wie im Schluss, aber nicht derselbe Text (Elias SEO100-09: „dass man nicht immer den gleichen Call to Action liest“).
        knopfText={`Zu ${NR_EINS.name}`}
        ziel={SCHLUSS.ziel}
        partner
        logos={[NR_EINS_LOGO]}
        stelle="text-nr1"
      />

      <section>
        <H2 id="merkmale">{NAMEN} im Vergleich</H2>

        <H3 id="zinsen">Zinsen aufs Guthaben</H3>
        <Fliesstext>
          <p>
            {ZINS_RIBA} Darum zählt bei jedem Depot, was mit dem Geld passiert, das noch nicht angelegt ist.
          </p>
          <p>{ZINS_SPENDEN}</p>
          <p>
            <strong>S Broker:</strong> {zinsSb}
          </p>
          <p>
            <strong>Trade Republic</strong>
            {zinsTr.replace(/^Trade Republic/, "")} Hast du die Zinsfunktion schon an, schaltest du sie unter Cash, Kachel Zinsen, Verwalten und Deaktivieren
            wieder ab.
          </p>
          <p>
            <strong>Smartbroker+:</strong> {zinsSm}
          </p>
          <p>
            <strong>Bei den Zinsen liegen alle drei gleich.</strong> {depotOhneZinsen} der {depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen
            nutzen, die drei hier gehören dazu. Bei keinem bekommt dein Guthaben von selbst Zinsen.
          </p>
        </Fliesstext>

        <H3 id="halal-etfs">Halal ETFs</H3>
        <Fliesstext>
          <ul>
            <li>
              <strong>S Broker:</strong> {sbE.x} der {sbE.y} Halal ETFs und Fonds{DATEN_AUSSAGEN.sbFehltNurAcwi ? ", nur der Invesco MSCI ACWI Islamic fehlt" : ""}.
            </li>
            <li>
              <strong>Trade Republic:</strong> {trE.x}, darunter der iShares MSCI World Islamic. Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe
              und der Franklin Shariah Technology Fund.
            </li>
            <li>
              <strong>Smartbroker+:</strong> {smE.x} der {smE.y}
              {DATEN_AUSSAGEN.smFehlenVierHsbc ? ". Es fehlen die vier Halal ETFs von HSBC." : "."}
            </li>
          </ul>
          <p>
            <strong>Vorn: S Broker.</strong> Smartbroker+ hat {smE.x - trE.x} Halal ETFs und Fonds mehr als Trade Republic. Was die Fonds kosten,
            steht unter <Base44Link href="/blog/halal-etf">{beitragName("/blog/halal-etf")}</Base44Link>.
          </p>
        </Fliesstext>

        <H3 id="sukuk-gold">Islamische Anleihen und Gold</H3>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Den iShares USD Sukuk bekommst du bei allen drei. Für die Wahl des Depots zählen sie wenig, wichtiger sind Halal ETFs,
            Kosten und Sparplan.
          </p>
          <ul>
            <li>
              <strong>S Broker:</strong> {zahl(sbS)}.
            </li>
            <li>
              <strong>Trade Republic:</strong> nur der iShares USD Sukuk.
            </li>
            <li>
              <strong>Smartbroker+:</strong> alle {smS.y}.
            </li>
          </ul>
          <p>
            Alle drei führen die {smG.y} Gold- und Silberprodukte aus unserem Vergleich, du kaufst sie im selben Depot wie deinen ETF.
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum Gold-Vergleich, kein Kasten. K-Korr4 (Prüfung 5, S8): ohne die Schablone „Welche … siehst du unter …“. */}
          <p>
            Mehr Depots mit Gold-ETCs zeigt der Vergleich <Base44Link href="/vergleich/edelmetalle">Edelmetalle kaufen im Depot</Base44Link>.
          </p>
        </Fliesstext>

        <H3 id="sparplan">Sparplan</H3>
        <Fliesstext>
          <ul>
            <li>
              <strong>S Broker:</strong> startet mit {sparrateAb(sb)} € und läuft {rhythmus(sb)}.
            </li>
            <li>
              <strong>Trade Republic:</strong> startet mit {sparrateAb(tr)} € und läuft {rhythmus(tr)}.
            </li>
            <li>
              <strong>Smartbroker+:</strong> startet {DATEN_AUSSAGEN.smTrGleicheSparrate ? "auch " : ""}mit {sparrateAb(sm)} € und läuft{" "}
              {DATEN_AUSSAGEN.sbSmGleicherRhythmus ? "wie S Broker " : ""}
              {rhythmus(sm)}.
            </li>
          </ul>
          <p>
            Jede Woche einen kleinen Betrag in deinen Halal ETF zu legen, geht nur bei Trade Republic. Der ETF-Sparplan kostet bei allen drei 0&nbsp;€.
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum ETF-Sparplan-Vergleich, kein fetter Aufruf-Satz (ENDSYSTEM W11).
              Runde 6 (Prüfung 7, S2): wortgleich wie in ScalableVsTradeRepublic.tsx statt „Die Sparpläne der anderen Depots stehen unter …“. */}
          <p>
            Wie die übrigen Depots beim Sparplan abschneiden, zeigt der <Base44Link href="/vergleich/etf-sparplan">ETF Sparplan Vergleich</Base44Link>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="preise">Was kosten die drei?</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="S Broker, Trade Republic und Smartbroker+ im Vergleich: Depot, ETF-Sparplan, Order und zehn Orders unter 500 Euro im Jahr"
            spalten={["S Broker", "Trade Republic", "Smartbroker+"]}
            zeilen={[
              { schluessel: "depot", merkmal: "Depot im Jahr", werte: [euroWert(sb, "depotgebuehr"), euroWert(tr, "depotgebuehr"), euroWert(sm, "depotgebuehr")] },
              { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: [euroWert(sb, "etfSparplanKosten"), euroWert(tr, "etfSparplanKosten"), euroWert(sm, "etfSparplanKosten")] },
              { schluessel: "order", merkmal: "Order", werte: [orderZelle(sb), orderZelle(tr), orderZelle(sm)] },
              { schluessel: "zehn", merkmal: "Zehn Orders unter 500 € im Jahr", werte: [zehnOrders(sb), zehnOrders(tr), zehnOrders(sm)] },
            ]}
          />
        </div>
        <Fliesstext>
          {DATEN_AUSSAGEN.alleDreiNull && <p>Depot und ETF-Sparplan kosten bei allen drei 0 €. Unterschiede gibt es nur bei der einzelnen Order.</p>}
          {DATEN_AUSSAGEN.sbOrderUnterGrenze && (
            <p>
              Bei S Broker kostet eine Order {orderEuro(sb)}. Das sind {centWort(centUnter(sb, tr))} weniger als bei Trade Republic und, solange die Order unter {smGrenze}&nbsp;€ liegt,{" "}
              {centWort(centUnter(sb, sm))} weniger als bei Smartbroker+.
            </p>
          )}
          {DATEN_AUSSAGEN.smOrderGratisAb && (
            <p>
              Bei Smartbroker+ kostet eine Order unter {smGrenze}&nbsp;€ {orderEuro(sm)}, von {smGrenze}&nbsp;€ an nichts.
              {DATEN_AUSSAGEN.trSmGleicheOrder ? " Trade Republic vs Smartbroker+ ist bei kleinen Orders ein Unentschieden, beide nehmen " + orderEuro(tr) + "." : ""}
            </p>
          )}
        </Fliesstext>
      </section>

      <section>
        <H2 id="was-passt">Welches Depot passt zu dir?</H2>
        <Fliesstext>
          {PASST.map((f) => (
            <Fragment key={f.id}>{f.knoten}</Fragment>
          ))}
        </Fliesstext>
      </section>

      <section>
        <H2 id="fazit">Mein Fazit</H2>
        <Fliesstext>
          <p>{fazitSbVorn}</p>
          <p>
            Smartbroker oder Trade Republic? Smartbroker+ liegt bei uns auf Platz {platz(sm)} von {depotAnzahl} und hat {zahl(smE)} Halal ETFs, Trade Republic liegt auf Platz{" "}
            {platz(tr)} mit {trE.x}.
          </p>
          <p>Trade Republic passt nur, wenn du die App schon hast und dir die {trE.x} Halal ETFs reichen.</p>
          <p>
            Die anderen {ANDERE_DEPOTS} Depots findest du unter <Base44Link href="/vergleich/depot">{ANKER_DEPOT}</Base44Link>. Wie wir bewerten, steht in der{" "}
            <Base44Link href="/vergleiche/methodik">Methodik unserer Vergleiche</Base44Link>.
          </p>
        </Fliesstext>
      </section>

      <PartnerHinweis />

      <section>
        <H2 id="haeufige-fragen">Häufige Fragen</H2>
        <FragenOffen fragen={FRAGEN} />
      </section>
      <Quellen eintraege={QUELLEN_LISTE} />
    </Base44Seite>
  </main>
);

export default SBrokerVsTradeRepublic;
