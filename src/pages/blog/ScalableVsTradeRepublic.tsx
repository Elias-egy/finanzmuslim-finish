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
  brotkrumenSchema,
  faqSchema,
  topDrei,
  type Frage,
  Quellen,
  quellenZitate,
} from "@/components/blog/bausteine2";
import { quellenVon } from "@/data/beitragQuellen";

/** SEO118 Runde 14: Quellen am Ende (SEO115-11), Liste in beitragQuellen.ts. */
const QUELLEN_LISTE = quellenVon("scalable-capital-vs-trade-republic");
import {
  Base44Aufruf,
  Base44AufrufRechts,
  Base44Foto,
  Base44Inhalt,
  Base44Kopf,
  Base44Link,
  Base44Schluss,
  Base44Seite,
  Base44TitelbildFoto,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { TITELBILD } from "@/data/titelbilder";
import { depotAnzeige } from "@/data/anzeige/depot";
import { kostenKurz } from "@/data/kostenKurz";
import { zinsHinweis } from "@/data/zinsHinweise";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, depotSiegerId, tradeRepublic } from "@/data/depotRatgeber";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import { beitragName } from "@/data/wissenBeitraege";

/**
 * Muster 1 „Versus mit drei“, eins zu eins nach zite.com/blog/lovable-vs-base44 (SEO100, 02.12.2026). Umbau nach der Prüfliste
 * ~/.claude/handoffs/seo100-setup/pruefliste-versus-zite.md (V8 bis V16, nur die Abschnittsfolge).
 * Runde 2 (Elias SEO100-06, 03.12.2026: „Ein Style fahren“, „alles in dem Beispiel von Base44“): Kopf, Raster, Inhalt, Aufrufe, Tabelle und Fotos
 * stehen jetzt auf den Base44-Bausteinen (bestenlisteBase44.tsx), von zite bleibt nur das Raster am Laptop; versusZite.tsx ist weg. Das Titelbild
 * sind die drei Startseiten nebeneinander (TitelbildStartseiten, ohne Band und ohne Satz). Text rund ein Drittel kürzer (R9), kein Halal-Satz verloren.
 * Elias SEO99-18: „Entweder machst du die da nach dem Beispiel oder gar nicht. Mach keine eigenen Sachen.“ Darum hat der Beitrag nur, was
 * zite an der Stelle auch hat: Pille „Blog › Titel“, Titel, Unterzeile, Autor und Datum; links Inhalt und Teilen, in der Mitte der Text in
 * einer weißen Karte, rechts der Aufruf. Kein Kasten „Das Wichtigste“, kein Autorkasten, keine Lesezeit, kein Ring (Titelbild, Google-Kasten und
 * Aufruf-Blöcke kamen in Runde 2 und 3 dazu, siehe unten). Reihenfolge wie zite: Hook, „auf einen Blick“ mit Tabelle und drei Zeilen „Nimm …, wenn“,
 * „Die drei im Überblick“ mit je einem Foto der Startseite, die Merkmale je Anbieter mit „Vorn“-Zeile, Preise, „Welches Depot passt zu
 * dir?“, Fazit, ein Aufruf im Text, Fragen. Nutzerstimmen (V12) fehlen, weil es keine echten Stimmen mit Quelle gibt.
 * Runde 3 (Elias SEO100-09, SEO101-01, 03.12.2026): Titelbild als Podest mit S Broker (Platz 1 aus den Daten) in der Mitte, Rangfolge und
 * Ziel der Depot-Aufrufe aus dem Depot-Vergleich (topDrei(), Ziel /vergleich/depot), S Broker in der Tabelle als „Unsere Nr. 1“ markiert und
 * in „Am besten für“ ehrlich eingeordnet, kein Etikett „Werbung“ mehr (ein Hinweis unten über den Fragen), Google-Kasten oben, Aufrufe
 * mit wechselnden Titeln und Knöpfen. Kein Halal-Urteil, jede Zahl aus den Daten.
 *
 * Karte: fundament/research/quellen/SEO-GUIDE-Z2aCQ5YKaTU/beitraege/scalable-capital-vs-trade-republic.seo.json. Hauptwort „scalable capital vs
 * trade republic“ (Ahrefs 26.11.2026: 1.500 Suchen). Titel wörtlich nach Elias (SEO100): „Scalable Capital vs Trade Republic vs S Broker:
 * Vergleich für Muslime (2026)“; seit Runde 4 steht die H1 ohne Jahr (drei Zeilen am Laptop), der Title-Tag ist „… für Muslime“. Runde 4 Nacharbeit (S1, S2, M1, M7): kein Satz stellt Scalable beim Sparplan über S Broker, Karte und Schluss nennen die Nr. 1 beim Namen, keine „Vorn“-Zeile für Scalable oder Trade Republic, Tabelle am Handy nicht breiter als der Rahmen.
 *
 * Muslim-Bezug als roter Faden: jede solche Aussage kommt aus den Daten des Depot-Vergleichs (zinsfreiAbStart → „Ohne Zinsen nutzbar“,
 * zinsHinweise.ts, Zählungen halalEtfsFonds/halalSukuk/halalEdelmetalle mit den Namen aus quellen.*.hinweis, depotOhneZinsen, depotSiegerId)
 * oder ist ein geprüfter Satz aus halalDepotSaetze.ts beziehungsweise DEPOT_HALAL_SATZ (Belege dort). Kein eigenes Halal-Urteil über ein
 * Depot. Zu Wertpapierleihe und Kredit ab Start haben die Daten für diese drei keinen Wert; darum steht dazu nur die allgemeine Regel.
 *
 * Kein Doppel (Kannibalisierung): „trade republic alternative“ gehört /blog/trade-republic-halal (B1 Paket 1), „depot vergleich“ gehört
 * /vergleich/depot, „ist scalable capital halal“ steht in den Fragen des Depot-Vergleichs; „s broker vs trade republic“ steht nur im
 * Fließtext, nie als Überschrift. Partnerlinks: Scalable Capital und S Broker über ihren /out-Link aus den Daten, als unterstrichener
 * Name im Text mit Sternchen (wie zite den Namen verlinkt), der eine Hinweis zu Partnerlinks steht unten über den Fragen (Runde 3, kein Etikett
 * „Werbung“ mehr); Trade Republic hat kein Partnerprogramm und steht ohne Link. Textlinks sind überall schwarz unterstrichen (wie bei zite).
 * Nacharbeit zu Runde 3 (03.12.2026, nach den Prüfern, N1 bis N7): Absätze am Handy höchstens sechs Zeilen (Test: höchstens 240 Zeichen), S Broker in
 * „Welches Depot passt zu dir?“ und im Fazit zuerst, Zelle „Am besten für“ kurz, feste Zahlen und Sätze aus den Daten oder gestrichen.
 * Runde 4 (Elias SEO102-02, 03.12.2026, V1 bis V7): Platz im Depot-Vergleich hinter jedem Namen (aus depotReihe), Einstieg und „Auf einen Blick“ mit dem
 * Muslim-Blick statt des Kosten-Blicks („Jeder vergleicht Kosten, aber als Muslime haben wir andere“), „Nimm …, wenn“ ehrlich mit S Broker vorn (kein Satz,
 * der einen anderen besser als S Broker wirken lässt), Fachwörter erklärt (islamische Anleihen (Sukuk), Halal ETFs von HSBC), Scalable mit dem Minus „nur deutsche
 * Börsen“ (aus werte.handelsplaetze), Kosten schon oben, alle persönlichen Sätze („Ich habe ein Konto bei …“) raus. Titel kürzer (A1), Aufrufe und Schluss wie
 * in vorgabe-runde4.md (A2 bis A5): der Schluss und die Karte rechts führen zur Nr. 1 (Partnerlink aus den Daten), Wünsche des Lesers statt „Starte jetzt“.
 * SEO118 Runde 14 (09.12.2026), Elias SEO118-07: „Ich würde unsere Nummer eins S Broker auf eins packen. Also als Erstes, dann Scalable, dann Trade Republic, weil sonst
 * muss man scrollen.“ Darum stehen alle Tabellen, Listen, die drei im Überblick und das Inhaltsverzeichnis in der Reihenfolge der Plätze im Depot-Vergleich (REIHE, aus
 * depotReihe): heute S Broker (1), Scalable Capital (4), Trade Republic (9). Die Bilder (Startseiten) bleiben, sie gefallen ihm. Freigegeben am selben Tag.
 */

const PFAD = "/blog/scalable-capital-vs-trade-republic";
const URL_VOLL = `${SITE}${PFAD}`;
const VEROEFFENTLICHT = { text: "26.11.2026", iso: "2026-11-26T09:00:00+01:00" };
// VG24-08 (Elias: „Aktualisiert am 2.12.“): am 03.12. inhaltlich geändert (Plätze, Aufrufe).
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
const sc = finde("scalable-capital-free-broker");
const tr = (tradeRepublic as RohAnbieter | undefined) ?? finde("trade-republic-depot");
const sb = finde("s-broker-direkt-depot");
/** Die Nr. 1 des Depot-Vergleichs mit ihrem Partnerlink (/out/…), für die Aufrufe „Entdecke unsere Nr. 1“ (A4); der Name kommt aus den Daten, nie von Hand. */
const NR_EINS = topDrei()[0].anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
/** Schluss (A3, A4): Knopf mit dem Namen der Nr. 1 aus den Daten. Die Karte rechts wiederholt ihn wie bei Base44 (Runde 5). */
const SCHLUSS = {
  titel: "Das Depot, mit dem du als Muslim dein Halal-Portfolio aufbaust",
  // Runde 5 (Elias SEO102-14: „Bei Base44 ist der Startknopf … der ist kurz. Ich möchte starten oder so“).
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
};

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
/** Wie `zahl`, aber mit geschützten Leerzeichen: in einer Tabellenzelle bricht „11 von 12“ nie mitten in der Angabe (N5). */
const zahlZelle = (n: { x: number; y: number }) => `${n.x}\u00a0von\u00a0${n.y}`;
/** Wert einer Kostenzeile aus den Daten als „0 €“ (N6: nicht von Hand). */
const euroWert = (a: RohAnbieter, feld: "depotgebuehr" | "etfSparplanKosten") => String(a.werte[feld] ?? "").replace(/\s?€$/, "\u00a0€");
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
/** Die drei in der Reihenfolge ihrer Plätze im Depot-Vergleich (Elias SEO118-07: S Broker als Erstes). Jede Tabelle, Liste und Übersicht folgt ihr. */
const reiheNachPlatz = () => [sc, tr, sb].sort((x, y) => platz(x) - platz(y));
/** „6 von 70“: der Platz im Depot-Vergleich, aus `depotReihe` (V1, Runde 4). */
const platzVon70 = (a: RohAnbieter) => `${platz(a)}\u00a0von\u00a0${depotAnzahl}`;
/** Handelsplätze aus den Daten (`werte.handelsplaetze`): „DE“ allein heißt nur deutsche Börsen (V5, Runde 4), sonst die genannten Länder. In der Tabelle steht „DE“ statt „Deutschland“ (M7 Nacharbeit: das lange Wort machte die Tabelle am Handy 11 px zu breit). */
const nurDeutscheBoersen = (a: RohAnbieter) => String(a.werte.handelsplaetze ?? "").trim() === "DE";
const boersenKurz = (a: RohAnbieter) => {
  if (nurDeutscheBoersen(a)) return "nur DE";
  const t = String(a.werte.handelsplaetze ?? "").split(", ");
  const namen = [t.includes("DE") ? "DE" : "", t.some((x) => x.startsWith("Europa")) ? "Europa" : "", t.includes("USA") ? "USA" : ""].filter(Boolean);
  return namen.length > 0 ? `${namen.join(", ")} u.\u00a0a.` : "";
};
/** „Ja“ nur, wenn die Zins-Ampel des Depot-Vergleichs grün ist (dort „Ohne Zinsen nutzbar“). */
const ohneZinsen = (a: RohAnbieter) => a.werte.zinsfreiAbStart === "gut";

/** Abstand der Ordergebühr von `a` zu `b` in Cent, aus orderEuro() gerechnet (Prüfbericht Muster 1, Fund 3). */
const centUnter = (a: RohAnbieter, b: RohAnbieter) => Math.round((euroZahl(orderEuro(b)) - euroZahl(orderEuro(a))) * 100);
const centWort = (n: number, fall: "nom" | "akk" = "nom") => (n === 1 ? (fall === "nom" ? "ein Cent" : "einen Cent") : `${n} Cent`);
const sbFehlt = sbE.y - sbE.x;
/**
 * Zeile „Am besten für“ bei S Broker (D5, Nacharbeit N5): kurz, höchstens zwei Zeilen am Handy. Die Zahl der Halal ETFs und der Platz im Depot-Vergleich
 * kommen aus den Daten; „unsere Nr. 1“ steht nur, wenn S Broker dort wirklich auf Platz 1 liegt, sonst der Platz.
 */
const sbRangKurz = platz(sb) === 1 ? "unsere Nr.\u00a01" : `Platz\u00a0${platz(sb)}`;
const sbAmBestenFuer = (
  <>
    {zahlZelle(sbE)}
    {/* Am Handy (Spalte nur rund 90 px breit) fällt „Halal ETFs“ weg, die Zeile darunter heißt „Halal ETFs und Fonds“: so bleibt die Zelle bei zwei Zeilen. */}
    <span className="hidden md:inline"> Halal ETFs</span>, {sbRangKurz}
  </>
);
const sbSieger = depotSiegerId === sb.id;

/** Der Gewinner steht im Text nur, wenn die Daten ihn tragen (Test scalableVsTradeRepublic.test.tsx). */
export const scalableVorn = scE.x > trE.x && scS.x >= trS.x;

/** Teil „Kaufbar: …“ bzw. „Nicht im Angebot: …“ aus dem Beleg der Halal-ETF-Zeile (quellen.halalEtfsFonds.hinweis). */
const hinweisTeil = (a: RohAnbieter, teil: "Kaufbar" | "Nicht im Angebot") => {
  const hinweis = String(a.quellen?.halalEtfsFonds?.hinweis ?? "");
  const m = teil === "Kaufbar" ? /Kaufbar: (.*?)(?: Nicht im Angebot:|$)/.exec(hinweis) : /Nicht im Angebot: (.*)$/.exec(hinweis);
  return m ? m[1] : "";
};
const hsbcKaufbar = (a: RohAnbieter) => (hinweisTeil(a, "Kaufbar").match(/HSBC/g) ?? []).length;
const hsbcNichtImAngebot = (a: RohAnbieter) => (hinweisTeil(a, "Nicht im Angebot").match(/HSBC/g) ?? []).length;

/**
 * Ordergebühren bei Scalable Capital (N6): „ETF-Kauf ab 250€ bei iShares, Amundi, Vanguard und Xtrackers: 0€“ steht in `werte.orderkosten`, der Verkauf
 * „kostet 0,99 € Ordergebühr“ im Beleg `quellen.orderkosten.hinweis`. Fehlt eine der Stellen, steht der Satz nicht im Text.
 */
const scGratisEtf = /ETF-Kauf ab ([\d.]+)\s?€ bei (.+?): 0\s?€/.exec(String(sc.werte.orderkosten));
/**
 * Grenze für „die günstigste Order“ (Prüfer SEO103-8 MUSS 1): Bei Scalable Capital kostet der ETF-Kauf von dieser Summe an nichts (iShares, Amundi, Vanguard,
 * Xtrackers), darum gilt S Brokers 0,95 € nur darunter als die günstigste Order der drei. Fehlt die Zahl in den Daten, steht „bei einer normalen Order“.
 */
const kurzGrenze = scGratisEtf ? `unter ${scGratisEtf[1]}\u00a0€` : "bei einer normalen Order";
const unterGrenze = scGratisEtf ? `bei Orders ${kurzGrenze}` : kurzGrenze;
const scVerkauf = /Verkauf kostet ([\d,]+) € Ordergebühr/.exec(String(sc.quellen?.orderkosten?.hinweis ?? ""));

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
  /** „Depot und ETF-Sparplan kosten bei allen drei 0 €“ (N6: aus werte.depotgebuehr und werte.etfSparplanKosten) */
  alleDreiNull: [sc, tr, sb].every((a) => /^0\s?€$/.test(String(a.werte.depotgebuehr)) && /^0\s?€$/.test(String(a.werte.etfSparplanKosten))),
  /** „auch die vier HSBC Islamic ETFs“ bei S Broker, „Es fehlen die vier HSBC Islamic ETFs, Comgest …“ bei Trade Republic (N6: nach quellen.halalEtfsFonds.hinweis) */
  hsbcVier: hsbcKaufbar(sb) === 4 && hsbcNichtImAngebot(tr) === 4,
  /** Verkauf bei Scalable Capital „kostet wieder 0,99 €“ (N6: so steht es im Beleg der Ordergebühr) */
  scVerkaufKostet: scVerkauf !== null,
  /** V5: „Minus: nur deutsche Börsen“ bei Scalable Capital, die anderen beiden handeln auch im Ausland (werte.handelsplaetze) */
  scNurDeutscheBoersen: nurDeutscheBoersen(sc) && !nurDeutscheBoersen(tr) && !nurDeutscheBoersen(sb),
  /** V5, V3: „8 von 12 Halal ETFs“ bei Scalable Capital liegt über Trade Republic und unter S Broker */
  scEtfZwischen: scE.x > trE.x && scE.x < sbE.x,
  /** Die Nr. 1 des Depot-Vergleichs ist S Broker und hat einen Partnerlink (Knopf „Entdecke unsere Nr. 1“) */
  nrEinsIstSbMitLink: NR_EINS.id === sb.id && Boolean(NR_EINS.link),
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
/**
 * Sichtbare Überschrift (H1) und Title-Tag, beide gleich. Runde 4 (Elias SEO102-02 A1: „diese 4 Zeiler … Immer diese 3 Zeiler. Eine längere Zeile“): kürzer gefasst.
 * Änderung 03.12.2026 (SEO103-8, Tor S-JAHR): Das Jahr gehört in Title und H1, beide bleiben unter 60 Zeichen (51), beginnen mit der Adresse „Scalable Capital vs Trade Republic“
 * und stehen am Handy in zwei Zeilen (R2). „Vergleich für Muslime“ fiel dafür weg und steht in Meta, Einstieg und Fazit; vorher: H1 „…: Vergleich für Muslime“ (69 Zeichen), Title „… für Muslime“.
 */
export const H1_TITEL = `${NAMEN}: Welches Depot ist das beste für Muslime in 2026?`;
/** Title-Tag (SEO103 Nacht Schritt 2, titel-korrektur.tsv, B1): kürzer als die H1, unter 60 Zeichen (58). Die H1 ist die Karte B1 der Themenliste, wörtlich. */
/* SEO106 K-Titel (Vault data/seo/quellen/semrush-2026-12/beitragsplan/titel/titel.tsv): Title nach Spalte empfehlung und h1_empfehlung. */
/* S Broker fällt aus dem Title (die dritte Wahl wird nicht mitgesucht, D2), dafür steht das Jahr drin; die H1 bleibt Elias' Muster. */
export const TITLE_TAG = "Scalable Capital vs Trade Republic für Muslime 2026";
export const TITEL = H1_TITEL;
/** Regel 7: Rubrik über die Props am Kopf und im Schema (vorher nur über RUBRIK_JE_BEITRAG). */
const RUBRIK = { rubrik: "Depot", ziel: "/vergleich/depot" };
export const META = `Scalable Capital, Trade Republic oder S Broker? Der Vergleich für Muslime: Zinsen, Halal ETFs, Order und Sparplan, dazu S Broker mit ${zahl(sbE)} Halal ETFs.`;

/**
 * Ein Satz für die Spitze (Runde 3, D5): S Broker liegt in unserem Vergleich vorn, und warum es sich für Halal ETFs lohnt. Er steht nur, wenn die
 * Daten ihn tragen (Platz 1 im Depot-Vergleich und die meisten Halal ETFs der drei); sonst bleibt der alte Satz über die meisten Halal ETFs.
 */
const hookSbVorn =
  platz(sb) === 1 && sbE.x > scE.x && sbE.x > trE.x
    ? `S Broker liegt in unserem Vergleich von ${depotAnzahl} Depots auf Platz 1 und hat mit ${zahl(sbE)} die meisten Halal ETFs, unter den zwei Apps liegt Scalable Capital vorn.`
    : `Die meisten Halal ETFs hat S Broker mit ${zahl(sbE)}, unter den zwei Apps liegt Scalable Capital vorn.`;

/**
 * Worin sich die drei unterscheiden (V2, Elias SEO102-02: „Most lovable vs. Comparison Focused … Und dann halt sagen, hey, das fokussiert darauf, aber für
 * [Muslime] …“): je Anbieter ein Schwerpunkt, nur aus den Daten. Sagen die Daten es nicht, steht der Teil nicht da.
 */
const unterschiedSatz = (() => {
  const teile = [
    DATEN_AUSSAGEN.sbMeisteEtfs && DATEN_AUSSAGEN.sbOrderAmGuenstigsten ? `S Broker hat die größte Halal-Auswahl und ${kurzGrenze} die günstigste Order` : "",
    DATEN_AUSSAGEN.scNurDeutscheBoersen ? "Scalable Capital nur deutsche Börsen" : "",
    DATEN_AUSSAGEN.nurTrWoechentlich ? "Trade Republic als einzige einen Sparplan jede Woche" : "",
  ].filter(Boolean);
  return teile.length === 3 ? `Die drei unterscheiden sich hier: ${teile[0]}, ${teile[1]}, ${teile[2]}.` : "";
})();

/**
 * Einstieg (V2, V4, Runde 4): erst der Widerspruch („Jeder vergleicht Kosten, aber als Muslime haben wir andere“) mit „Halal ETFs“ in einem Halbsatz erklärt,
 * dann worin sich die drei unterscheiden und was für Muslime zuerst zählt, dann die Antwort aus den Daten (keine Zinsen bei allen drei, S Broker vorn).
 * Am Handy je höchstens sechs Zeilen (N3).
 */
/**
 * SEO107 Z05 (05-system Regel 5, 3.2): Der erste Absatz beantwortet die gesuchte Frage mit dem Hauptwort vorn („Scalable Capital vs Trade Republic“, 1.600 Suchen,
 * Bauliste Z05), Name und Zahl, unter 300 Zeichen: für mehr Halal ETFs passt eher Scalable Capital, für den Sparplan jede Woche Trade Republic, vor beiden liegt S Broker.
 * Er steht nur, wenn die Daten es tragen (scEtfZwischen, nurTrWoechentlich, S Broker Platz 1); sonst steht das Hauptwort vor dem alten Satz über S Broker.
 */
export const ANTWORT_ZUERST =
  DATEN_AUSSAGEN.scEtfZwischen && DATEN_AUSSAGEN.nurTrWoechentlich && platz(sb) === 1 && sbE.x > scE.x
    ? `Im Vergleich Scalable Capital vs Trade Republic passt für mehr Halal ETFs eher Scalable Capital (${zahl(scE)}), für einen Sparplan jede Woche Trade Republic. Vor beiden liegt S Broker auf Platz 1 von ${depotAnzahl} Depots.`
    : hookSbVorn;

/** SEO118-09 (Elias: „der erste Satz sollte immer eine Hook sein“): die Hook vor der Antwort, ohne „Hauptwort:“. */
export const HOOK_SATZ = "Jeder vergleicht Kosten. Als Muslim brauchst du eine andere Frage: Liegt dein Geld ohne Zinsen, und kannst du dort deine Halal ETFs kaufen?";
const HOOK = [
  ANTWORT_ZUERST,
  "Halal ETFs sind islamisch geprüfte Fonds, die du an der Börse kaufst.",
  ...(unterschiedSatz ? [`${unterschiedSatz} Ohne Zinsen geht es bei allen drei.`] : []),
];

/** Sprungziel je Anbieter (H3 in „Die drei im Überblick“). */
const ANKER: Record<string, string> = { [sc.id]: "scalable", [tr.id]: "trade-republic", [sb.id]: "s-broker" };

/** Inhaltsverzeichnis wie bei Base44 (R5): alle H2 und die H3, so lang wie die Seite sie hat. */
const EINTRAEGE: InhaltEintrag[] = [
  { id: "ueberblick", titel: "Auf einen Blick" },
  { id: "die-drei", titel: "Die drei im Überblick" },
  // VG24-08: der Platz aus depotReihe auch im Inhaltsverzeichnis.
  ...reiheNachPlatz().map((a) => ({ id: ANKER[a.id], titel: `${a.name} (Nr.\u00a0${platz(a)})`, tief: true })),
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
    // SEO107 Z05: wörtlich die ki_frage der Bauliste („Scalable Capital oder Trade Republic, was ist besser für einen Muslim?“); Regel 33: kein „der Beste“, sondern „passt für“.
    frage: "Scalable Capital oder Trade Republic, was ist besser für einen Muslim?",
    antwort: [
      `Für mehr Halal ETFs passt Scalable Capital besser. Dort kaufst du ${scE.x} der ${scE.y} Halal ETFs und Fonds aus unserem Vergleich, bei Trade Republic ${trE.x}.`,
      `Wer jede Woche sparen will, findet das nur bei Trade Republic. Die Kosten sind fast gleich, eine Order kostet ${orderEuro(sc)} gegen ${orderEuro(tr)}. Vor beiden liegt in unserem Vergleich S Broker.`,
    ],
  },
  {
    // 03.12.2026 (SEO103-8, Nebenwort „scalable oder trade republic“ 700): vorher „Trade Republic oder Scalable für Anfänger?“, die Antwort bleibt.
    frage: "Scalable oder Trade Republic für Anfänger?",
    antwort: [
      `Beide passen für Anfänger, denn bei beiden kostet der ETF-Sparplan nichts. Für den Einstieg zählt, was du kaufen willst.`,
      `Zwischen den zwei Apps entscheidet, was du kaufen willst: mehr Halal ETFs bei Scalable Capital, ein Sparplan jede Woche bei Trade Republic. Beide Apps haben bei iOS ${appIos(sc)} von 5 Sternen.`,
    ],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      <>
        Bei Trade Republic kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich, dazu den iShares USD Sukuk. Was die Fonds kosten,
        steht unter <Base44Link href="/blog/halal-etf">{beitragName("/blog/halal-etf")}</Base44Link>.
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
      "Alle drei kannst du ohne Zinsen nutzen. Bei S Broker beantragst du das KontoPlus nicht, bei Scalable Capital aktivierst du das Tagesgeld nicht, bei Trade Republic lässt du die Zinsfunktion aus.",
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
      inLanguage: "de",
      image: `${SITE}${TITELBILD.dreierScalable.src}`,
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
 * Plätze der drei Anbieter im Titelbild (D4, Elias SEO100-09: „das mit den Podest, wo S Broker auf eins war“): in der Reihenfolge der Plätze im Depot-Vergleich (platz()), Platz 1 in der Mitte.
 * Seit SEO104 steht das Titelbild als EIN Bild in einer Datei (TITELBILD.dreierScalable, Elias SEO103-04); diese Liste hält die Plätze fest, die im Bild stehen (titelbildPlaetze.json), und der Test
 * prüft sie gegen die Daten. Ändert sich ein Platz im Vergleich, muss das Bild neu gebaut werden (scripts/titelbild-plaetze.ts, dann titelbilder_v5.py dreier).
 */
const PODEST_FOTO = {
  [sc.id]: { src: STARTSEITE.sc.src, name: sc.name, domain: sc.domain, ausschnitt: "54%", platz: platz(sc) },
  [tr.id]: { src: STARTSEITE.tr.src, name: tr.name, domain: tr.domain, ausschnitt: "48%", platz: platz(tr) },
  [sb.id]: { src: STARTSEITE.sb.src, name: sb.name, domain: sb.domain, ausschnitt: "64%", oben: 0.125, unten: 0.09, platz: platz(sb) },
};
export const TITELBILD_PODEST = [sc, tr, sb].sort((x, y) => platz(x) - platz(y)).map((a) => PODEST_FOTO[a.id]);

/**
 * Die drei Zeilen „Nimm …, wenn“ unter der Tabelle (D5, V3 Runde 4, Elias SEO102-02: „Nimm S-Broker, wenn du komplette Halalauswahl haben willst zu den günstigsten
 * Konditionen. Scalable für eine moderne App oder so … Bei Trade Republic, wenn dir sechs ETFs reichen … Die anderen dürfen nicht den Leuten das Gefühl geben, dass sie
 * besser sind als S-Broker“): in der Reihenfolge der Plätze im Depot-Vergleich, S Broker mit Auswahl und günstigster Order (V6, Kosten schon oben), Scalable und
 * Trade Republic nur für den, der die App schon hat; kein „für Sparpläne“ als Grund, kein „alle Sukuk“ als Grund. Alle Zahlen aus den Daten.
 */
const NIMM_SAETZE: Record<string, ReactNode> = {
  [sb.id]: (
    <>
      <strong>Nimm S Broker (Nr.&nbsp;{platz(sb)} bei uns), wenn</strong> du fast die komplette Halal-Auswahl ({zahl(sbE)} Halal ETFs und Fonds) zu den günstigsten Konditionen willst
      {DATEN_AUSSAGEN.sbOrderAmGuenstigsten ? `: Die Order kostet ${orderEuro(sb)}, ${unterGrenze} die günstigste der drei.` : "."}
    </>
  ),
  [sc.id]: (
    <>
      <strong>Nimm Scalable Capital (Nr.&nbsp;{platz(sc)}), wenn</strong> du die App schon hast und dir {scE.x} Halal ETFs reichen.
    </>
  ),
  [tr.id]: (
    <>
      <strong>Nimm Trade Republic (Nr.&nbsp;{platz(tr)}), wenn</strong> du die App schon hast und dir {trE.x} Halal ETFs reichen.
    </>
  ),
};
const NIMM = reiheNachPlatz().map((a) => ({ id: a.id, satz: NIMM_SAETZE[a.id] }));

/** Erster Satz des Fazits (N4): S Broker zuerst, mit dem Platz im Depot-Vergleich, den Halal ETFs und der Order aus den Daten; ohne Platz 1 steht nur, was die Daten tragen. */
const fazitSbVorn =
  platz(sb) === 1
    ? `S Broker liegt in unserem Vergleich auf Platz 1 von ${depotAnzahl} Depots: Du kaufst dort ${zahl(sbE)} Halal ETFs und Fonds${DATEN_AUSSAGEN.sbOrderAmGuenstigsten ? ` und zahlst mit ${orderEuro(sb)} ${unterGrenze} die günstigste Order der drei` : ""}.`
    : `S Broker steht in unserem Vergleich auf Platz ${platz(sb)} von ${depotAnzahl} Depots und hat mit ${zahl(sbE)} Halal ETFs ${DATEN_AUSSAGEN.sbMeisteEtfs ? "die meisten der drei" : "viele"}.`;

/**
 * „Welches Depot passt zu dir?“ (N4): in der Reihenfolge der Plätze im Depot-Vergleich, S Broker zuerst und klar als unsere Nr. 1 (Platz aus depotReihe),
 * dann Scalable Capital, Trade Republic nur, wenn du die App schon hast.
 */
const PASST_FAELLE: Record<string, { id: string; knoten: ReactNode }> = {
  [sb.id]: {
    id: "sb",
    knoten: (
      <>
        <p>
          <strong>Du willst die komplette Halal-Auswahl zu den günstigsten Konditionen:</strong>
        </p>
        <ul>
          <li>
            Dann nimm S Broker, {platz(sb) === 1 ? `bei uns Platz 1 von ${depotAnzahl}` : `bei uns Platz ${platz(sb)} von ${depotAnzahl}`}. Du kaufst dort {zahl(sbE)} Halal ETFs und
            Fonds, auch die vier Halal ETFs von HSBC{DATEN_AUSSAGEN.sbOrderAmGuenstigsten ? `, und zahlst mit ${orderEuro(sb)} ${unterGrenze} die günstigste Order der drei` : ""}.
          </li>
        </ul>
      </>
    ),
  },
  [sc.id]: {
    id: "sc",
    knoten: (
      <>
        <p>
          <strong>Du hast die App von Scalable Capital schon:</strong>
        </p>
        <ul>
          <li>
            Dann bleib dabei. Du kaufst dort {zahl(scE)} Halal ETFs und Fonds, dazu islamische Anleihen (Sukuk), Gold und Silber
            {DATEN_AUSSAGEN.scNurDeutscheBoersen ? ", aber nur an deutschen Börsen" : ""}.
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
const PASST = reiheNachPlatz().map((a) => PASST_FAELLE[a.id]);

/** SEO118 Runde 14: Reihenfolge der Spalten und Listen (S Broker zuerst, aus den Plätzen). */
const REIHE = reiheNachPlatz(); // auch die Tabellen-Beschriftung folgt ihr (Prüfung SEO118 Runde 14)
const ZAHL: Record<string, { e: { x: number; y: number }; s: { x: number; y: number }; g: { x: number; y: number } }> = {
  [sc.id]: { e: scE, s: scS, g: scG },
  [tr.id]: { e: trE, s: trS, g: trG },
  [sb.id]: { e: sbE, s: sbS, g: sbG },
};
const AM_BESTEN_FUER: Record<string, ReactNode> = { [sc.id]: "die App, wenn du sie hast", [tr.id]: "nur, wenn du die App hast", [sb.id]: sbAmBestenFuer };
const ZINS_ZELLE: Record<string, string> = { [sc.id]: "ja, Tagesgeld nicht aktivieren", [tr.id]: "ja, Zinsfunktion aus lassen", [sb.id]: "ja, KontoPlus nicht beantragen" };

const foto = (k: keyof typeof STARTSEITE) => ({ src: STARTSEITE[k].src, alt: STARTSEITE[k].alt, breite: BILD_BREITE, hoehe: BILD_HOEHE });

const ScalableVsTradeRepublic = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD.dreierScalable.src}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={H1_TITEL}
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
          bild={
            // SEO104 (Elias SEO103-04: „der Dreiervergleich … als ein Bild“, SEO103-05: S Broker in die Mitte, Scalable links; SEO103-10: Gesichter kleiner, Kinn sichtbar): EIN Bild aus einer Datei.
            // Die Plätze im Bild stehen in src/data/titelbildPlaetze.json (aus den Daten, scripts/titelbild-plaetze.ts); der Test prüft sie gegen die Daten.
            <Base44TitelbildFoto {...TITELBILD.dreierScalable} />
          }
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
        />
      }
      inhalt={<Base44Inhalt eintraege={EINTRAEGE} immerKleben />}
      rechts={<Base44AufrufRechts {...SCHLUSS} logo={NR_EINS_LOGO} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={NR_EINS.id === "s-broker-direkt-depot" ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 } : undefined} />}
      fuss={
        <p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>
      }
    >
      {/* VG24-08 (Elias: „nimm dieses bevorzugte Quelle raus. Ist egal jetzt“): kein Google-Kasten mehr. */}
      <Fliesstext>
        <p data-hook="">{HOOK_SATZ}</p>
        {HOOK.map((absatz, i) => (
          <p key={absatz} data-antwort-zuerst={i === 0 ? "" : undefined}>
            {absatz}
          </p>
        ))}
        {/* SEO107 Z05 (Regel 25): die Money Page im ersten Drittel, noch vor dem ersten Aufruf. */}
        <p>
          Alle {depotAnzahl} Depots mit Platz, Kosten und Halal ETFs siehst du unter <Base44Link href="/vergleich/depot">{ANKER_DEPOT}</Base44Link>.
        </p>
      </Fliesstext>

      {/* Block 1 (VG24-08: „Dann kommt der erste Call to Action. For Scalable versus Trade Republic auf einen Blick. Davor kommt der erste“): die Top 3 aus dem Depot-Vergleich. */}
      <Base44Aufruf erster form="top3" titel="Meine Halal-Top 3 aus den Depots" knopfText="Zu meiner Top 3" stelle="text-vorn" />

      <section>
        <H2 id="ueberblick">{NAMEN} auf einen Blick</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung={`${REIHE[0].name}, ${REIHE[1].name} und ${REIHE[2].name} im Vergleich: Zinsen, Halal ETFs, Order, Sparplan, Sukuk und Gold`}
            spalten={REIHE.map((a) => a.name)}
            nrEinsSpalte={platz(sb) === 1 ? REIHE.indexOf(sb) : undefined}
            zeilen={[
              { schluessel: "platz", merkmal: "Platz bei uns", werte: REIHE.map(platzVon70) },
              { schluessel: "fuer", merkmal: "Am besten für", werte: REIHE.map((a) => AM_BESTEN_FUER[a.id]) },
              { schluessel: "zinsen", merkmal: "Ohne Zinsen nutzbar", werte: REIHE.map((a) => (ohneZinsen(a) ? ZINS_ZELLE[a.id] : "offen")) },
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: REIHE.map((a) => zahlZelle(ZAHL[a.id].e)) },
              { schluessel: "boerse", merkmal: "Börsen", werte: REIHE.map(boersenKurz) },
              { schluessel: "order", merkmal: "Order", werte: REIHE.map(orderEuro) },
              { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: REIHE.map((a) => `ab ${sparrateAb(a)} €`) },
              { schluessel: "sukuk-gold", merkmal: "Islamische Anleihen, Gold", werte: REIHE.map((a) => `${zahlZelle(ZAHL[a.id].s)}, ${zahlZelle(ZAHL[a.id].g)}`) },
            ]}
          />
        </div>
        <Fliesstext>
          {NIMM.map((n) => (
            <p key={n.id}>{n.satz}</p>
          ))}
          {/* V6: Kosten schon im oberen Teil, aus den Daten (Depot, ETF-Sparplan und die drei Orders). */}
          {DATEN_AUSSAGEN.alleDreiNull && (
            <p>
              Depot und ETF-Sparplan kosten bei allen drei 0&nbsp;€. Die Order kostet bei S Broker {orderEuro(sb)}, bei Scalable Capital {orderEuro(sc)} und bei Trade
              Republic {orderEuro(tr)}.
            </p>
          )}
        </Fliesstext>
      </section>

      {/* Block 2 (VG24-08: „Welches ist unsicher? Das ist gut“): unter dem Überblick der Selbsttest wie im Release. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id="die-drei">Die drei im Überblick</H2>

        {/* VG24-08 (Elias: „du hast immer noch nicht gezeigt … welcher Platz scalable ist und Trade Republic“): der Platz aus depotReihe steht in jeder Überschrift. */}
        <H3 id="s-broker">{`S Broker, Nr.\u00a0${platz(sb)} bei uns: fast alle Halal ETFs`}</H3>
        <Base44Foto foto={foto("sb")} />
        <Fliesstext>
          <p>
            <Base44Link href={sb.link ?? "/vergleich/depot"} partner={!!sb.link}>S Broker{sb.link ? "*" : ""}</Base44Link> ist der Sparkassen-Broker. In unserem Depot-Vergleich
            steht er auf Platz {platz(sb)} von {depotAnzahl}
            {sbSieger ? ` und trägt dort die Auszeichnung „${AUSZEICHNUNG_PLATZ_EINS}“` : ""}.
          </p>
        </Fliesstext>

        <H3 id="scalable">{`Scalable Capital, Nr.\u00a0${platz(sc)} bei uns: viele Halal ETFs, nur deutsche Börsen`}</H3>
        <Base44Foto foto={foto("sc")} />
        <Fliesstext>
          <p>
            Bei <Base44Link href={sc.link ?? "/vergleich/depot"} partner={!!sc.link}>Scalable Capital{sc.link ? "*" : ""}</Base44Link> kaufst du {zahl(scE)} Halal ETFs und
            Fonds aus unserem Vergleich, dazu {scS.x} islamische Anleihen (Sukuk), Gold und Silber. In unserem Depot-Vergleich liegt es auf Platz {platz(sc)} von {depotAnzahl}.
          </p>
          {DATEN_AUSSAGEN.scNurDeutscheBoersen && (
            <p>Ein Minus hat es: Du handelst nur an deutschen Börsen, darum ist die Auswahl an internationalen Anlagen kleiner.</p>
          )}
        </Fliesstext>

        <H3 id="trade-republic">{`Trade Republic, Nr.\u00a0${platz(tr)} bei uns: der Sparplan jede Woche`}</H3>
        <Base44Foto foto={foto("tr")} />
        <Fliesstext>
          <p>
            Bei {tr.link ? <Base44Link href={tr.link} partner>Trade Republic*</Base44Link> : "Trade Republic"} kaufst du {zahl(trE)} Halal ETFs und Fonds, {zahl(trS)}{" "}
            islamischen Anleihen und alle {trG.y} Gold- und Silberprodukte. In unserem Depot-Vergleich liegt es auf Platz {platz(tr)} von {depotAnzahl}.
          </p>
        </Fliesstext>
      </section>

      {/* Block 3 (VG24-05: „nachdem du die drei zeigst … direkt hier zur Nummer eins“, VG24-08: „Platz 1 von 70. Doch das ist gut“): ein Logo, Platz und Zahl aus den Daten,
          Partnerlink. Danach bis zum Schluss kein Aufruf mehr (VG24-08: „komm für eine Zeit nichts und dann noch einer ganz unten“). */}
      <Base44Aufruf
        form="eins"
        titel={`Platz ${topDrei()[0].platz} von ${depotAnzahl} Depots: ${NR_EINS.name}`}
        satz={NR_EINS.id === sb.id ? `${zahl(sbE)} Halal ETFs und Fonds${DATEN_AUSSAGEN.sbOrderAmGuenstigsten ? `, die Order für ${orderEuro(sb)}` : ""}.` : undefined}
        // Kurz wie im Schluss, aber nicht derselbe Text (D9, Elias SEO100-09: „dass man nicht immer den gleichen Call to Action liest“).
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
            <strong>Scalable Capital:</strong> {zinsSc} Das Tagesgeld ist ein eigenes Konto, das du aktiv wählst und befüllst.
          </p>
          <p>
            <strong>Trade Republic</strong>
            {zinsTr.replace(/^Trade Republic/, "")} Hast du die Zinsfunktion schon an, schaltest du sie unter Cash, Kachel Zinsen, Verwalten und Deaktivieren
            wieder ab.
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
              <strong>S Broker:</strong> {sbE.x} der {sbE.y} Halal ETFs und Fonds, nur der Invesco MSCI ACWI Islamic fehlt.
            </li>
            <li>
              <strong>Scalable Capital:</strong> {scE.x} der {scE.y}. Comgest Growth Europe und den Franklin Shariah Technology Fund gibt es
              von den zwei Apps nur hier.
            </li>
            <li>
              <strong>Trade Republic:</strong> {trE.x}, darunter der iShares MSCI World Islamic. Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe
              und der Franklin Shariah Technology Fund.
            </li>
          </ul>
          <p>
            <strong>Vorn: S Broker.</strong> Zwischen den zwei Apps gewinnt Scalable Capital mit {scE.x - trE.x} Halal ETFs und Fonds mehr. Was die Fonds kosten,
            steht unter <Base44Link href="/blog/halal-etf">{beitragName("/blog/halal-etf")}</Base44Link>.
          </p>
        </Fliesstext>

        <H3 id="sukuk-gold">Islamische Anleihen und Gold</H3>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Den iShares USD Sukuk bekommst du bei allen drei. Für die Wahl des Depots zählen sie wenig, wichtiger sind Kosten,
            Halal ETFs, Börse und Sparplan.
          </p>
          <ul>
            <li>
              <strong>S Broker:</strong> {sbS.x}.
            </li>
            <li>
              <strong>Scalable Capital:</strong> alle {scS.y}.
            </li>
            <li>
              <strong>Trade Republic:</strong> nur der iShares USD Sukuk.
            </li>
          </ul>
          <p>
            Alle drei führen die {scG.y} Gold- und Silberprodukte aus unserem Vergleich, du kaufst sie im selben Depot wie deinen ETF.
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum Gold-Vergleich, kein Kasten. */}
          <p>
            Alle Depots für Gold nebeneinander: <Base44Link href="/vergleich/edelmetalle">Edelmetalle kaufen im Depot</Base44Link>.
          </p>
        </Fliesstext>

        <H3 id="sparplan">Sparplan</H3>
        <Fliesstext>
          <ul>
            <li>
              <strong>S Broker:</strong> startet mit {sparrateAb(sb)} € und läuft {rhythmus(sb)}.
            </li>
            <li>
              <strong>Scalable Capital:</strong> startet mit {sparrateAb(sc)} € und läuft {DATEN_AUSSAGEN.scSbGleicherRhythmus ? "ebenfalls " : ""}
              {rhythmus(sc)}.
            </li>
            <li>
              <strong>Trade Republic:</strong> startet mit {sparrateAb(tr)} € und läuft {rhythmus(tr)}.
            </li>
          </ul>
          <p>
            Jede Woche einen kleinen Betrag in deinen Halal ETF zu legen, geht nur bei Trade Republic. Der ETF-Sparplan kostet bei allen drei 0&nbsp;€.
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum ETF-Sparplan-Vergleich, kein fetter Aufruf-Satz (ENDSYSTEM W11). */}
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
            beschriftung={`${REIHE[0].name}, ${REIHE[1].name} und ${REIHE[2].name} im Vergleich: Depot, ETF-Sparplan, Order und zehn Orders im Jahr`}
            spalten={REIHE.map((a) => a.name)}
            nrEinsSpalte={platz(sb) === 1 ? REIHE.indexOf(sb) : undefined}
            zeilen={[
              { schluessel: "depot", merkmal: "Depot im Jahr", werte: REIHE.map((a) => euroWert(a, "depotgebuehr")) },
              { schluessel: "sparplan", merkmal: "ETF-Sparplan", werte: REIHE.map((a) => euroWert(a, "etfSparplanKosten")) },
              { schluessel: "order", merkmal: "Order", werte: REIHE.map(orderEuro) },
              { schluessel: "zehn", merkmal: "Zehn Orders im Jahr", werte: REIHE.map(zehnOrders) },
            ]}
          />
        </div>
        <Fliesstext>
          {DATEN_AUSSAGEN.alleDreiNull && <p>Depot und ETF-Sparplan kosten bei allen drei 0 €. Unterschiede gibt es nur bei der einzelnen Order.</p>}
          <p>
            Bei der normalen Order ist S Broker am günstigsten. Mit {orderEuro(sb)} zahlst du {centWort(centUnter(sb, sc))} weniger als bei Scalable Capital und{" "}
            {centWort(centUnter(sb, tr))} weniger als bei Trade Republic.
          </p>
          <p>
            Bei Scalable Capital kostet sie {orderEuro(sc)}.
            {scGratisEtf && scVerkauf && (
              <>
                {" "}
                ETFs von {scGratisEtf[2]} kaufst du von {scGratisEtf[1]}&nbsp;€ an ohne Ordergebühr, der Verkauf kostet wieder {scVerkauf[1]}&nbsp;€.
              </>
            )}
          </p>
          <p>
            Bei Trade Republic kostet jede Order {orderEuro(tr)}. Trade Republic vs Scalable Capital ist hier fast ein Unentschieden, dazwischen liegt{" "}
            {centWort(centUnter(sc, tr))} je Order.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="was-passt">Welches Depot passt zu dir?</H2>
        <Fliesstext>
          {PASST.map((f) => (
            <Fragment key={f.id}>{f.knoten}</Fragment>
          ))}
          {/* SEO106 (Linkplan): die beiden Paarseiten verlinken sich gegenseitig. */}
          <p>
            S Broker und Trade Republic im Einzelnen: <Base44Link href="/blog/s-broker-vs-trade-republic">S Broker vs Trade Republic</Base44Link>.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id="fazit">Mein Fazit</H2>
        <Fliesstext>
          <p>{fazitSbVorn}</p>
          <p>
            Zwischen den zwei bekannten Apps liegt Scalable Capital für Muslime vorn, weil du dort mehr Halal ETFs kaufst ({scE.x} statt {trE.x}). Trade Republic passt nur,
            wenn du die App schon hast und dir die {trE.x} Halal ETFs reichen.
          </p>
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

export default ScalableVsTradeRepublic;
