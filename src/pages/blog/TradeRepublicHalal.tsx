import { Fragment, type ReactNode } from "react";
import Seo from "@/components/Seo";
import { BIO, ExternLink, INSTAGRAM, LINKEDIN_FIRMA, PROFILE, SITE, TL, YOUTUBE } from "@/components/blog/bausteine";
import { Fliesstext, FragenOffen, H2, H3, MATCH_ZIEL, RuhigeTabelle, TOP3_ZIEL, brotkrumenSchema, faqSchema, topDrei, type Frage, Quellen, quellenZitate } from "@/components/blog/bausteine2";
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
  Base44TitelbildFoto,
  PartnerHinweis,
  SELBSTTEST_TEXT,
  type EintragFoto,
  type InhaltEintrag,
  selbsttestTitel,
} from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { kostenKurz } from "@/data/kostenKurz";
import { TITELBILD } from "@/data/titelbilder";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import { FLATEX_RISIKO, flatexWertHinweis, istFlatexDepot, istFlatexLink } from "@/data/flatexHinweise";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { fotoDa } from "@/lib/blogFotos";
import { beitragName } from "@/data/wissenBeitraege";
import { quellenVon } from "@/data/beitragQuellen";
import { DEPOT_TOP3_AUFRUF, DEPOT_TOP3_RECHTS, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";
import { ANKER_GIRO, GIRO, NR_EINS as GIRO_NR_EINS, artikel, daten as giroDaten, giroAnzahl, platzVon as giroPlatzVon } from "./bankDaten";

const QUELLEN_LISTE = quellenVon("trade-republic-halal");

/**
 * C5 „Ist Trade Republic halal? Erfahrungen 2026 mit Zinsen, Kosten und Halal ETFs“, erstes Muster der Art „Erfahrung und Deep Dive“ (SEO103 Nacht, 04.12.2026).
 *
 * Bauvorschrift: ~/Desktop/0_ABLAGE/AgenticOS/AgenticOS/data/seo/ENDSYSTEM.md, Abschnitt 1 und 2.4:
 *  (a) H1 wortgleich die Karte C5 der Themenliste (THEMEN Z. 559). Der Title-Tag ist kürzer (P3: unter 60), beginnt mit der Frage.
 *  (c) Reihenfolge: Kopf, Einstieg, Aufruf 1 (Platz der Marke und Top 3), H2 „Kurz gesagt“ mit kleiner Tabelle, Aufruf 2 (Selbsttest), H2 „Was ist Trade Republic?“,
 *      H2 „Was du bekommst“, [H2 „Was Nutzer sagen“ fehlt: keine echte Quelle], [H2 „Meine Erfahrung“ fehlt: Elias liefert die eigenen App-Bilder erst],
 *      H2 „Passt Trade Republic zu dir als Muslim?“, H2 „Alternativen aus unserem Vergleich“ mit Aufruf 3, H2 „Fazit“, H2 „Häufige Fragen“, Schluss.
 *  (d) Tabelle „Kurz gesagt“: Kosten, Zinsen aufs Guthaben (abschaltbar), Halal-Auswahl (Platz im Vergleich steht im Text, nicht in der Tabelle).
 *  (f) Titelbild: Startseite von Trade Republic (Elias' Foto SEO99-11, ohne Zinswerbung) im Rahmen der anderen Titelbilder (20 px Rand am Handy, R1.17).
 *
 * Halal: kein eigenes Urteil. Die Antwort auf die Frage im Titel steht nur aus den Daten des Depot-Vergleichs (zinsfreiAbStart „gut“ mit Beleg der Zinsseite
 * von Trade Republic, Zählungen mit Beleg der Wertpapierliste) und den geprüften Sätzen (DEPOT_HALAL_SATZ, halalDepotSaetze.ts, zinsHinweis). Trade Republic wird
 * nicht schlechtgeredet: Es geht ohne Zinsen, der Haken ist die Auswahl.
 *
 * B1 Paket 1 (Top-Level-Plan v2, 05.12.2026, S/umstellen.tsv Z. 2 und 3): /blog/trade-republic-alternative und diese Seite sind eine Seite.
 * Hauptwort „trade republic halal“ (20), Title „Trade Republic halal? Zinsen abschalten, 6 Alternativen“, H1 nach Plan. H2 nach den gemessenen
 * Wörtern: „Trade Republic Zinsen deaktivieren“ (90), „Trade Republic Alternative“ (1.600), „Ist Trade Republic halal?“ (20) und die KI-Frage
 * „Was ist eine gute Trade Republic Alternative für Muslime?“ mit Antwort-Satz. Der erste Absatz beantwortet die Zinsfrage mit dem Beleg der
 * Zinsseite von Trade Republic (quellen.zinsfreiAbStart.url). Die alte Adresse leitet hierher (routen.ts weiterleitungen, seo: true).
 *
 * B3 (Prüfung 8, M2, 05.12.2026; Elias SEO106-21: kaufnahe Seiten zuerst, wer „Trade Republic halal“ sucht, soll von hier in den Depot-Vergleich und zum Anbieter):
 * der Abschnitt „Trade Republic Alternative“ trägt wieder, was die alte Seite /blog/trade-republic-alternative hatte (Stand 9990c283): je Depot ein Eintrag
 * in der Bauart der Bestenlisten (Base44Eintrag) mit Partnerlink aus den Daten, dem Zins-Satz aus `zinsHinweis` (was dort mit Zinsen ist und was du
 * einstellst), dem Kredit-Satz aus `kreditSache` und den flatex-Auflagen (financeAds: kein „am besten für“, Fußnoten, Risikohinweis am Link); dazu
 * „Welche Trade Republic Alternative passt zu dir?“, „Apps wie Trade Republic“, zwei Fragen und die ItemList. Der Depot-Vergleich ist nach der Antwort
 * im Einstieg, in der Mitte der Liste, in der Antwort auf die KI-Frage und im Fazit verlinkt. Kein eigenes Urteil, ob Trade Republic halal ist.
 *
 * SEO116 (08.12.2026, Bauauftrag 1 aus Vault data/seo/seo116/semrush-runde2.md): „trade republic alternative“ (1.600 Suchen, KD 18) bekommt wieder eine eigene Seite,
 * /blog/trade-republic-alternative. Damit sich beide nicht kannibalisieren, sind die Liste der Alternativen, „Welche passt zu dir?“, „Apps wie Trade Republic“,
 * die KI-Frage zur Alternative, die ItemList und die zwei Fragen zur Alternative („Zahlt eine Trade Republic Alternative Zinsen?“, „Kann ich Trade Republic
 * behalten und ein zweites Depot eröffnen?“) dorthin umgezogen. Hier bleiben Hauptwort „trade republic zinsen deaktivieren“ und „Ist Trade Republic halal?“
 * (wer Trade Republic behalten will) und ein Abschnitt „Wo bekommst du mehr Halal ETFs?“ mit dem Link auf die neue Seite.
 */

const PFAD = "/blog/trade-republic-halal";
const URL_VOLL = `${SITE}${PFAD}`;
const DEPOT = "/vergleich/depot";
/** SEO107 Regel 7: Rubrik über die Props an den Kopf, dieselbe Stufe im Schema der Brotkrumen. */
const RUBRIK = { rubrik: "Depot", ziel: DEPOT };
const VEROEFFENTLICHT = { text: "04.12.2026", iso: "2026-12-04T09:00:00+01:00" };
/** SEO118 R10 B1 (09.12.2026): neue Frage „Ist das Trade Republic Girokonto halal?“ mit dem Weg in den Girokonto-Vergleich, darum neues Datum. */
const AKTUALISIERT = { text: "09.12.2026", iso: "2026-12-09T09:00:00+01:00" };
/** Stand der Vergleichsdaten in den Tabellen (Daten zuletzt am 06.12.2026 gesammelt, am 07.12.2026 nicht neu erhoben); AKTUALISIERT ist das Datum der Textänderung. */
const DATEN_STAND = "06.12.2026";
const RECHTSHINWEIS =
  "Zahlen und Reihenfolge stammen aus unserem Depot-Vergleich.";

const TABELLE_KLASSE =
  "[&_tbody_th]:font-medium [&_tbody_th]:text-[hsl(var(--blog-dunkel))] dark:[&_tbody_th]:text-foreground [&_figcaption]:mt-3 [&_figcaption]:text-[16px] [&_figcaption]:leading-6 [&_figcaption]:text-[hsl(var(--blog-text))]";

/* ------------------------------------------------------------------ */
/* Daten                                                               */
/* ------------------------------------------------------------------ */

const must = <T,>(x: T | null | undefined, was: string): T => {
  if (x == null) throw new Error(`Daten fehlen: ${was}`);
  return x;
};
export const tr = must(tradeRepublic as RohAnbieter | undefined, "Trade Republic im Depot-Vergleich");
const platz = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
export const TR_PLATZ = platz(tr);
const trE = must(anzahl(tr, "halalEtfsFonds"), "Halal ETFs Trade Republic");
const trS = must(anzahl(tr, "halalSukuk"), "Sukuk Trade Republic");
const trG = must(anzahl(tr, "halalEdelmetalle"), "ETCs Trade Republic");
const euroWert = (s: unknown) => String(s ?? "").replace(/\s?€/g, " €");
const zinsTr = zinsHinweis("depot", tr) ?? "";
const reihe = (teile: string[], und = "und") => (teile.length > 1 ? `${teile.slice(0, -1).join(", ")} ${und} ${teile[teile.length - 1]}` : (teile[0] ?? ""));

/** „Kaufbar: …“ und „Nicht im Angebot: …“ aus dem Beleg der Wertpapierliste von Trade Republic (quellen.halalEtfsFonds.hinweis). */
const teil = (feld: "halalEtfsFonds" | "halalSukuk", art: "Kaufbar" | "Nicht im Angebot") => {
  const h = String(tr.quellen?.[feld]?.hinweis ?? "");
  const m = art === "Kaufbar" ? /Kaufbar: (.*?)\.(?: Nicht im Angebot:|$)/.exec(h) : /Nicht im Angebot: (.*?)\.?$/.exec(h);
  return m ? m[1].split(", ") : [];
};
export const TR_ETFS = teil("halalEtfsFonds", "Kaufbar");
const TR_FEHLT = teil("halalEtfsFonds", "Nicht im Angebot");
const TR_SUKUK = teil("halalSukuk", "Kaufbar");

const RHYTHMUS: Record<string, string> = { Woche: "jede Woche", Zweiwöchentlich: "alle 2 Wochen", Monat: "jeden Monat", Quartal: "jedes Quartal", Halbjahr: "jedes Halbjahr", Jahr: "einmal im Jahr" };
const rhythmus = reihe(String(tr.werte.intervalle ?? "").split(", ").map((w) => RHYTHMUS[w] ?? w), "oder");
const sparrate = /^([\d.,]+)\s?€ bis ([\d.,]+)\s?€$/.exec(String(tr.werte.sparrate ?? ""));
const sterne = (s: unknown) => String(s ?? "").replace(" / 5", "");

const nr1 = topDrei()[0];
const NR_EINS = nr1.anbieter;
const NR_EINS_LOGO = { id: NR_EINS.id, name: NR_EINS.name, domain: NR_EINS.domain };
const nrEinsE = must(anzahl(NR_EINS, "halalEtfsFonds"), "Halal ETFs der Nr. 1");
const VORAN = depotReihe.slice(0, TR_PLATZ - 1);
/**
 * SEO116 (08.12.2026): Die Liste der Alternativen steht auf der eigenen Seite /blog/trade-republic-alternative (Hauptwort „trade republic alternative“, 1.600 Suchen).
 * Hier bleibt ein Absatz mit dem Weg dorthin; die Namen sind die Top 3 des Depot-Vergleichs (topDrei, nur mit Partnerlink).
 */
const TOP3_NAMEN = topDrei().map((t) => t.anbieter.name);
const platzIm = (a: RohAnbieter) => depotReihe.findIndex((x) => x.id === a.id) + 1;
const etfVon = (a: RohAnbieter) => must(anzahl(a, "halalEtfsFonds"), `Halal ETFs ${a.name}`);
const sukukVon = (a: RohAnbieter) => must(anzahl(a, "halalSukuk"), `Sukuk ${a.name}`);
const etcVon = (a: RohAnbieter) => must(anzahl(a, "halalEdelmetalle"), `ETCs ${a.name}`);
const etfPhrase = (a: RohAnbieter) => (etfVon(a).x === etfVon(a).y ? `alle ${etfVon(a).y}` : `${etfVon(a).x} der ${etfVon(a).y}`);
const sukukPhrase = (a: RohAnbieter) => (sukukVon(a).x === sukukVon(a).y ? `alle ${sukukVon(a).y}` : `${sukukVon(a).x} der ${sukukVon(a).y}`);
/** Sprungmarke je Depot (wie auf der alten Seite): „s-broker“, „smartbroker-plus“, „flatex“ … */
const kurzId = (a: RohAnbieter) => a.id.replace(/-(direkt-)?depot$|-free-broker$/, "");
const ZAHLWORT = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];
const zahlWort = (n: number) => ZAHLWORT[n] ?? String(n);
const gross = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
/** Kosten ohne Kleingedrucktes (Tor S-KLEINGEDRUCKT): „ab 500 €: 0 €“ wird „von 500 € an kostenlos“, der Betrag bleibt. */
const sauber = (s: string) => s.replace(/\bab ([\d.]+) ?€: ?0 ?€/g, "von $1 € an kostenlos").replace(/\bab ([\d.]+) ?€/g, "von $1 € an");
const order = (a: RohAnbieter) => euroWert(sauber(String(kostenKurz(a.id, "orderkosten") ?? a.werte.orderkosten ?? "")));
const orderZahl = (a: RohAnbieter) => Number((order(a).match(/\d+(?:,\d+)?/)?.[0] ?? "NaN").replace(",", "."));
const euroZahl = (n: number) => `${n.toFixed(2).replace(".", ",").replace(",00", "")} €`;
const sparrateMin = (a: RohAnbieter) => /^([\d.,]+)\s?€/.exec(String(a.werte.sparrate ?? ""))?.[1] ?? "";
const istWoechentlich = (a: RohAnbieter) => /Woche/.test(String(a.werte.intervalle ?? ""));
const istTaeglich = (a: RohAnbieter) => /Tag/.test(String(a.werte.intervalle ?? ""));
const iosZahl = (a: RohAnbieter) => Number(String(a.werte.appIos).replace(",", ".").replace(" / 5", ""));
const zahlDe = (n: number) => String(n).replace(".", ",");
/** Beleg der Zinsfrage: Zinsseite von Trade Republic aus dem Depot-Vergleich. */
export const TR_ZINS_QUELLE = String(tr.quellen?.zinsfreiAbStart?.url ?? "");
/** Wertpapierliste von Trade Republic (Instrument Universe), Quelle der Halal-ETF-, Sukuk- und Gold-Zahlen im Depot-Vergleich. */
export const TR_LISTE_QUELLE = String(tr.quellen?.halalEtfsFonds?.url ?? "");

/**
 * SEO118 R10 B1 (Vault data/seo/seo118/bauliste-runde10.md, B1): das Girokonto von Trade Republic aus dem Girokonto-Vergleich (girokontoVergleich.ts mit
 * vergleichKorrekturenDaten.ts): zinsfreiAbStart „gut“ (Zinsseite von Trade Republic: „Aktiviere Zinsen in der App …“, „Ja, du kannst die Zinsen in der App
 * deaktivieren.“), keinDispoAbStart „gut“ (Entgeltinformation zum Zahlungskonto: „Eingeräumte Kontoüberziehung: Dienst nicht verfügbar / Geduldete
 * Kontoüberziehung: Dienst nicht verfügbar“). Platz und Platz 1 aus der Reihenfolge des Vergleichs (giroReihe), nie von Hand.
 */
const TR_GIRO = giroDaten("trade-republic-girokonto");
export const TR_GIRO_PLATZ = giroPlatzVon(TR_GIRO.id);

/** Aussagen, die fest im Text stehen und nur gelten, solange die Daten sie tragen (Test tradeRepublicHalal.test.tsx). */
export const DATEN_AUSSAGEN = {
  /** „Ohne Zinsen nutzbar“: Zins-Ampel grün im Depot-Vergleich */
  ohneZinsen: tr.werte.zinsfreiAbStart === "gut",
  /** „Die Zinsen laufen erst, wenn du sie einschaltest“ (Beleg Zinsseite von Trade Republic) */
  zinsenNurAufWunsch: /Zinsen laufen nicht ohne eigene Aktivierung/.test(String(tr.quellen?.zinsfreiAbStart?.hinweis ?? "")),
  /** Es fehlen die vier HSBC-ETFs, Comgest und Franklin (sechs Namen im Beleg) */
  fehlenVierHsbc: TR_FEHLT.filter((n) => n.startsWith("HSBC")).length === 4 && TR_FEHLT.length === trE.y - trE.x,
  /** Depot und ETF-Sparplan kosten 0 € */
  depotSparplanNull: /^0\s?€$/.test(String(tr.werte.depotgebuehr)) && /^0\s?€$/.test(String(tr.werte.etfSparplanKosten)),
  /** Der Sparplan geht auch jede Woche */
  woechentlich: /Woche/.test(String(tr.werte.intervalle ?? "")),
  /** Die Steuer wird abgeführt */
  steuer: tr.werte.kapest === true,
  /** Die Nr. 1 des Depot-Vergleichs hat mehr Halal ETFs als Trade Republic und einen Partnerlink */
  nrEinsMehrEtfs: nrEinsE.x > trE.x && Boolean(NR_EINS.link),
  /** Trade Republic liegt nicht auf Platz 1 (sonst kein Abschnitt „Alternativen“) */
  nichtPlatzEins: TR_PLATZ > 1,
  /** SEO116: die Top 3 des Depot-Vergleichs haben alle mehr Halal ETFs als Trade Republic */
  topDreiMehrEtfs: topDrei().every((t) => (anzahl(t.anbieter, "halalEtfsFonds")?.x ?? 0) > trE.x),
  /** SEO118 R10 B1: das Girokonto von Trade Republic steht im Girokonto-Vergleich, Zinsen nur nach Einschalten (Beleg Zinsseite), keine Überschreitung (Beleg Entgeltinformation) */
  giroOhneZinsUndDispo: TR_GIRO.werte.zinsfreiAbStart === "gut" && TR_GIRO.werte.keinDispoAbStart === "gut",
  /** SEO118 R10 B1: Trade Republic liegt im Girokonto-Vergleich nicht auf Platz 1, vorn liegt ein anderes Konto ohne Zinsen und ohne Dispo, mit Partnerlink */
  giroNichtPlatzEins: TR_GIRO_PLATZ > 1 && GIRO_NR_EINS.werte.zinsfreiAbStart === "gut" && GIRO_NR_EINS.werte.keinDispoAbStart === "gut" && Boolean(GIRO_NR_EINS.link),
};


/* ------------------------------------------------------------------ */
/* Titel, Meta                                                         */
/* ------------------------------------------------------------------ */

/**
 * SEO107 Z04 (Bauliste, Hauptwort „trade republic zinsen deaktivieren“, Semrush 90, KD 25; titel.tsv, Zeile /blog/trade-republic-zinsen-deaktivieren): Hauptwort wortgleich vorn in
 * Title-Tag, H1 und erstem Satz (05-system Regel 1). Das Jahr steht nur in der H1 (Regel 4: Muslim-Thema). Vorher (B1 Paket 1): Hauptwort „trade republic halal“ (20 Suchen).
 */
/**
 * SEO117 R4 (08.12.2026, Vault data/seo/seo117/funnel-landkarte.md Rang 14 und Abschnitt 4): Title und H1 beginnen mit dem Namen der Adresse
 * „trade republic halal“ (Elias SEO69: „Titel und Link … nicht den gleichen Namen. Großer Fehler.“), „Zinsen deaktivieren“ (90) bleibt wortgleich direkt dahinter.
 * Kein ausdrücklicher Titel-Entscheid von Elias dagegen (SEO107 Z04 war eine Bauliste). „Erfahrungen“ (9.900) steht bewusst nicht im Titel und nicht als Abschnitt:
 * ob die Seite einen Abschnitt „Trade Republic Erfahrungen“ bekommt, entscheidet Elias noch.
 */
export const TITEL = "Trade Republic halal? Zinsen deaktivieren und Halal ETFs 2026";
/** Title-Tag unter 60 Zeichen, Hauptwort vorn, nicht gleich der H1 (SEO117 R2 P6, Semrush „Title gleich H1“). */
export const TITLE_TAG = "Trade Republic halal? Zinsen deaktivieren in der App 2026";
export const META = `Trade Republic halal? Die Zinsen deaktivierst du in der App, dann bekommst du keine. Dazu siehst du, welche ${trE.x} von ${trE.y} Halal ETFs du bei Trade Republic kaufst.`;

const H = {
  kurz: { id: "kurz-gesagt", text: "Kurz gesagt: Trade Republic für Muslime" },
  was: { id: "was-ist-trade-republic", text: "Was ist Trade Republic?" },
  bekommst: { id: "was-du-bekommst", text: "Was bekommst du bei Trade Republic?" },
  etfs: { id: "halal-etfs-bei-trade-republic", text: "Halal ETFs bei Trade Republic" },
  sukukGold: { id: "islamische-anleihen-und-gold", text: "Islamische Anleihen und Gold" },
  sparplan: { id: "sparplan", text: "Sparplan" },
  kosten: { id: "trade-republic-kosten", text: "Trade Republic Kosten" },
  zinsen: { id: "trade-republic-zinsen-deaktivieren", text: "Wie kannst du bei Trade Republic die Zinsen deaktivieren?" },
  passt: { id: "ist-trade-republic-halal", text: "Ist Trade Republic halal?" },
  kredit: { id: "kredit-und-derivate", text: "Kredit und Derivate" },
  auswahl: { id: "halal-auswahl", text: "Die Halal-Auswahl" },
  mehr: { id: "mehr-halal-etfs", text: "Wo bekommst du mehr Halal ETFs?" },
  fazit: { id: "fazit", text: "Fazit" },
  fragen: { id: "haeufige-fragen", text: "Häufige Fragen zu Trade Republic und halal" },
};

const INHALT: InhaltEintrag[] = [
  { id: H.kurz.id, titel: H.kurz.text },
  { id: H.was.id, titel: H.was.text },
  { id: H.bekommst.id, titel: H.bekommst.text },
  { id: H.etfs.id, titel: H.etfs.text, tief: true },
  { id: H.sukukGold.id, titel: H.sukukGold.text, tief: true },
  { id: H.sparplan.id, titel: H.sparplan.text, tief: true },
  { id: H.kosten.id, titel: H.kosten.text, tief: true },
  { id: H.zinsen.id, titel: H.zinsen.text },
  { id: H.passt.id, titel: H.passt.text },
  { id: H.kredit.id, titel: H.kredit.text, tief: true },
  { id: H.auswahl.id, titel: H.auswahl.text, tief: true },
  ...(DATEN_AUSSAGEN.nichtPlatzEins ? [{ id: H.mehr.id, titel: H.mehr.text }] : []),
  { id: H.fazit.id, titel: H.fazit.text },
  { id: H.fragen.id, titel: H.fragen.text },
];

/* ------------------------------------------------------------------ */
/* Fragen                                                              */
/* ------------------------------------------------------------------ */

const ZINS_AUS_SCHRITTE = "Öffne in der App den Tab „Cash“, tippe auf die Kachel „Zinsen“, dann auf „Verwalten“ und „Deaktivieren“.";

const FRAGEN: Frage[] = [
  {
    frage: "Ist Trade Republic halal?",
    antwort: [
      DEPOT_HALAL_SATZ,
      `${DATEN_AUSSAGEN.ohneZinsen ? "Du bekommst keine Zinsen, wenn die Zinsfunktion in der App aus ist. " : ""}Dort kaufst du ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich.`,
    ],
  },
  {
    // SEO107 (ki_fragen der Zeile Z04): die Frage wörtlich, die Antwort im ersten Satz; „Ja“ nur, wo der Beleg der Zinsseite es trägt.
    frage: "Kann ich bei Trade Republic die Zinsen ausschalten?",
    antwort: [`${DATEN_AUSSAGEN.zinsenNurAufWunsch ? "Ja, du kannst die Zinsen in der App abschalten. " : ""}${ZINS_AUS_SCHRITTE} Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.`],
  },
  {
    frage: "Welche Halal ETFs gibt es bei Trade Republic?",
    antwort: [
      `Du kaufst dort ${trE.x} der ${trE.y} Halal ETFs und Fonds aus unserem Vergleich.`,
      `Es sind ${reihe(TR_ETFS)}.`,
      <>
        Was sie kosten, steht unter <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
      </>,
    ],
  },
  {
    frage: "Ist Trade Republic kostenlos?",
    antwort: [
      DATEN_AUSSAGEN.depotSparplanNull
        ? `Fast. Das Depot und der ETF-Sparplan kosten 0 €, eine einzelne Order ${euroWert(tr.werte.orderkosten)}.`
        : `Das Depot kostet ${euroWert(tr.werte.depotgebuehr)}, eine Order ${euroWert(tr.werte.orderkosten)}.`,
    ],
  },
  /*
   * SEO118 R10 B1: Frage nach dem Konto, nicht nach dem Depot (Elias SEO117-19: MOFU „ob Bankkonten halal sind“; Linkzählung: bisher kein Link von hier in den
   * Girokonto-Vergleich). Erster Satz aus den Daten der Zeile Trade Republic Girokonto, kein eigenes Halal-Urteil; dann Platz und Platz 1 aus dem Vergleich.
   */
  ...(DATEN_AUSSAGEN.giroOhneZinsUndDispo && DATEN_AUSSAGEN.giroNichtPlatzEins
    ? [
        {
          frage: "Ist das Trade Republic Girokonto halal?",
          antwort: [
            "Beim Trade Republic Girokonto bekommst du keine Zinsen, solange die Zinsfunktion in der App aus ist, und ins Minus gehen kannst du dort nicht.",
            `Im Girokonto-Vergleich liegt es auf Platz ${TR_GIRO_PLATZ} von ${giroAnzahl}, vorn liegt ${artikel(GIRO_NR_EINS.name)}, ebenfalls ohne Zinsen und ohne Dispo.`,
            <>
              Alle Girokonten nebeneinander: <TL to={GIRO}>{ANKER_GIRO}</TL>.
            </>,
          ],
        } satisfies Frage,
      ]
    : []),
  {
    frage: "Reicht es, die Zinsen von Trade Republic zu spenden?",
    antwort: [`${ZINS_SPENDEN} Lass die Zinsfunktion aus.`],
  },
];

/* ------------------------------------------------------------------ */
/* Schema                                                              */
/* ------------------------------------------------------------------ */

const TITELBILD_DATEI = TITELBILD.erfahrungTradeRepublic;

const graph = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": `${URL_VOLL}#beitrag`,
      headline: TITEL,
      description: META,
      image: `${SITE}${TITELBILD_DATEI.src}`,
      mainEntityOfPage: URL_VOLL,
      url: URL_VOLL,
      author: { "@id": `${SITE}/ueber-mich#elias` },
      publisher: { "@id": `${SITE}/#organization` },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "finanzmuslim Blog", url: `${SITE}/blog` },
      about: { "@type": "Organization", name: "Trade Republic", url: "https://traderepublic.com" },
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
/* Titelbild, Schluss                                                  */
/* ------------------------------------------------------------------ */

const SCHLUSS = {
  titel: `${nrEinsE.x} von ${nrEinsE.y} Halal ETFs, ohne Zinsen aufs Guthaben`,
  knopfText: "Ich möchte starten",
  ziel: NR_EINS.link!,
  partner: true,
  // SEO118-09: der Schluss erklärt, warum Platz 1 Platz 1 ist, bevor der Knopf zu ihm führt.
  grund: PLATZ_EINS_GRUND_DEPOT,
};
const SCHLUSS_BILD =
  NR_EINS.id === "s-broker-direkt-depot" && fotoDa("/blog/versus/s-broker-startseite.jpg")
    ? { src: "/blog/versus/s-broker-startseite.jpg", alt: "Bildschirmfoto der Startseite von S Broker", breite: 1600, hoehe: 816 }
    : undefined;

/* ------------------------------------------------------------------ */
/* Seite                                                               */
/* ------------------------------------------------------------------ */

const TradeRepublicHalal = () => (
  <main className="bg-background">
    <Seo title={TITLE_TAG} description={META} path={PFAD} image={`${SITE}${TITELBILD_DATEI.src}`} jsonLd={graph()} />
    <Base44Seite
      kopf={
        <Base44Kopf
          titel={TITEL}
          // SEO104 (Elias SEO103-01/-05/-06/-10): Erfahrung bekommt das Erfahrungsbild, EIN Querformat-Bild wie bei Base44 (Marke in der Mitte, vier Gesichter, Körper im Vordergrund, leichtes Muster).
          // Hinweis: Die Gesichter sind Fotos von Trade Republics Startseite (fremde Gesichter), bis Elias' eigene App-Bilder da sind (ENDSYSTEM B8).
          bild={<Base44TitelbildFoto {...TITELBILD_DATEI} />}
          veroeffentlicht={VEROEFFENTLICHT}
          aktualisiert={AKTUALISIERT}
          url={URL_VOLL}
          rubrik={RUBRIK.rubrik}
          rubrikZiel={RUBRIK.ziel}
        />
      }
      inhalt={<Base44Inhalt eintraege={INHALT} immerKleben />}
      rechts={<Base44AufrufRechts {...DEPOT_TOP3_RECHTS} />}
      schluss={<Base44Schluss {...SCHLUSS} anbieter={NR_EINS.name} bild={SCHLUSS_BILD} logo={SCHLUSS_BILD ? undefined : NR_EINS_LOGO} />}
      fuss={<p className="max-w-[760px] text-[13px] leading-relaxed text-muted-foreground">{RECHTSHINWEIS}</p>}
    >
      <Fliesstext>
        {/* Hook (Elias SEO118-09): der Pain Point der Leser, kein Link, danach „Hier siehst du …“. Der Satz stand vorher als zweiter Absatz. */}
        <p data-hook="">
          Du hast Trade Republic auf dem Handy und fragst dich, ob du das als Muslim nutzen darfst. Hier siehst du, was du bei den Zinsen einstellst und wie viele Halal ETFs du dort kaufst.
        </p>
        {/* B1 (Hebel 3, Antwort zuerst): der zweite Absatz beantwortet die Zinsfrage mit Hauptwort, Zahl und dem Beleg von Trade Republic. */}
        <p data-antwort-zuerst="">
          {/* SEO117 R4: erster Satz beginnt wortgleich mit dem Hauptwort „Trade Republic halal“, ohne eigenes Halal-Urteil (M15); das Abschalten nur, wo die Zinsseite von Trade Republic es trägt. */}
          {/* SEO117 R4 Prüfung A: kein „Auf der Zinsseite steht, dass …“ (memory kein-laut-anbieter); die Tatsache steht als Satz, die Zinsseite in Klammern als Quelle. */}
          {DATEN_AUSSAGEN.zinsenNurAufWunsch
            ? "Ob Trade Republic halal ist, hängt an den Zinsen. Die Zinsen deaktivierst du in der App, sie laufen erst, wenn du sie selbst einschaltest ("
            : "Ob Trade Republic halal ist, hängt an den Zinsen. Wie Trade Republic Zinsen auf dein Guthaben zahlt, steht auf der "}
          <a href={TR_ZINS_QUELLE} target="_blank" rel="noopener noreferrer">
            Zinsseite von Trade Republic
          </a>
          {DATEN_AUSSAGEN.zinsenNurAufWunsch ? ")" : ""}. Dort kaufst du {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich.
        </p>
        {/* B3 (Prüfung 8, M2 und H4): gleich nach der Antwort der Weg zum Depot-Vergleich, mit Elias' freigegebenem Satz (Regelbuch seo-und-blog, „CTA-Text“);
            der Satz über den eigenen Text („Hier steht, was das für dich heißt.“) ist gestrichen. */}
        <p>
          Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im <TL to={DEPOT}>Halal Depot Vergleich</TL>.
        </p>
      </Fliesstext>

      {/* Aufruf 1 (ENDSYSTEM 2.4 c Nr. 3): Platz der Marke im Vergleich und die Top 3; Ziel das Top-3-Freebie (R1.43). */}
      <Base44Aufruf
        erster
        form="top3"
        titel={`Meine Top 3 Halal-Depots aus ${depotAnzahl}`}
        knopfText="Zu meiner Top 3"
        ziel={TOP3_ZIEL}
        stelle="text-vorn"
      />

      <section>
        <H2 id={H.kurz.id}>{H.kurz.text}</H2>
        <div className={TABELLE_KLASSE}>
          <RuhigeTabelle
            merkmalTitel=""
            beschriftung="Trade Republic für Muslime: Kosten, Zinsen aufs Guthaben und Halal-Auswahl laut Depot-Vergleich"
            spalten={["Trade Republic"]}
            zeilen={[
              {
                schluessel: "kosten",
                merkmal: "Kosten",
                werte: [`Depot ${euroWert(tr.werte.depotgebuehr)}, ETF-Sparplan ${euroWert(tr.werte.etfSparplanKosten)}, Order ${euroWert(tr.werte.orderkosten)}`],
              },
              {
                schluessel: "zinsen",
                merkmal: "Zinsen aufs Guthaben",
                werte: [DATEN_AUSSAGEN.zinsenNurAufWunsch ? "nur, wenn du sie einschaltest: abschaltbar" : "offen"],
              },
              { schluessel: "etf", merkmal: "Halal ETFs und Fonds", werte: [`${trE.x} von ${trE.y}`] },
              { schluessel: "sukuk-gold", merkmal: "Islamische Anleihen, Gold und Silber", werte: [`${trS.x} von ${trS.y}, ${trG.x} von ${trG.y}`] },
            ]}
            quelle={
              <>
                Angaben der Anbieter laut Depot-Vergleich, Stand {DATEN_STAND}. Zinsen: <ExternLink href={TR_ZINS_QUELLE}>Zinsseite von Trade Republic</ExternLink>. Halal ETFs und Fonds, Sukuk und Gold:{" "}
                <ExternLink href={TR_LISTE_QUELLE}>Wertpapierliste von Trade Republic</ExternLink>.
              </>
            }
          />
        </div>
      </section>

      {/* Aufruf 2 (2.4 c Nr. 5): Selbsttest. */}
      <Base44Aufruf form="match" titel={selbsttestTitel("depot", depotAnzahl)} knopfText={SELBSTTEST_TEXT} ziel={MATCH_ZIEL} stelle="text-kurz" />

      <section>
        <H2 id={H.was.id}>{H.was.text}</H2>
        <Fliesstext>
          <p>
            Trade Republic ist eine Depot-App. Hinter ihr steht die {String(tr.werte.bank)}. Allgemein bewertet hat die App bei iOS {sterne(tr.werte.appIos)} von 5 Sternen, bei Android{" "}
            {sterne(tr.werte.appAndroid)}.
          </p>
          <p>
            In unserem Depot-Vergleich liegt Trade Republic auf Platz {TR_PLATZ} von {depotAnzahl}.
            {DATEN_AUSSAGEN.steuer ? " Die Steuer auf deine Gewinne führt Trade Republic für dich ab." : ""}
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.bekommst.id}>{H.bekommst.text}</H2>
        <H3 id={H.etfs.id}>{H.etfs.text}</H3>
        <Fliesstext>
          <p>
            Du kaufst dort {trE.x} der {trE.y} Halal ETFs und Fonds aus unserem Vergleich:
          </p>
          <ul data-liste="tr-etfs">
            {TR_ETFS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          {DATEN_AUSSAGEN.fehlenVierHsbc && <p>Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund.</p>}
        </Fliesstext>
        <H3 id={H.sukukGold.id}>{H.sukukGold.text}</H3>
        <Fliesstext>
          <p>
            Sukuk sind islamische Anleihen. Von den {trS.y} aus unserem Vergleich gibt es {trS.x === 1 ? `nur den ${TR_SUKUK[0]}` : `${trS.x}`}. Gold und Silber bekommst du mit{" "}
            {trG.x === trG.y ? `allen ${trG.y}` : `${trG.x} von ${trG.y}`} ETCs aus unserem Vergleich.
          </p>
          {/* SEO118 R13 Prüfer B: „dieser ETCs“, weil der Vergleich nur physisch hinterlegte ETCs zählt (edelmetallVergleich.ts: „Hinter jedem liegen Barren im Tresor.“); nicht jeder ETC am Markt ist so gedeckt. */}
          <p>Ein ETC ist ein Wertpapier. Hinter jedem dieser ETCs liegen echte Barren im Tresor.</p>
          {/* SEO106 (Linkplan): der Abschnitt nennt Gold, schlichter Textlink zum Gold-Vergleich. K-Korr4 (Prüfung 5, S8): ohne die Schablone „Welche … siehst du unter …“. */}
          <p>
            Gold-ETCs führen auch andere Depots: <TL to="/vergleich/edelmetalle">Depots für Gold-ETCs im Vergleich</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.sparplan.id}>{H.sparplan.text}</H3>
        <Fliesstext>
          <p>
            {sparrate ? `Der Sparplan geht von ${sparrate[1]} € bis ${sparrate[2]} € und läuft ${rhythmus}.` : `Der Sparplan läuft ${rhythmus}.`}
            {DATEN_AUSSAGEN.woechentlich ? " So legst du auch jede Woche einen kleinen Betrag in deinen Halal ETF." : ""}
          </p>
          {/* SEO106 (Linkplan): schlichter Textlink zum ETF-Sparplan-Vergleich. */}
          <p>
            Die Sparpläne anderer Depots stehen unter <TL to="/vergleich/etf-sparplan">{ANKER_VERGLEICH["/vergleich/etf-sparplan"]}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.kosten.id}>{H.kosten.text}</H3>
        <Fliesstext>
          <p>
            Das Depot kostet {euroWert(tr.werte.depotgebuehr)}, der ETF-Sparplan {euroWert(tr.werte.etfSparplanKosten)}. Eine einzelne Order kostet {euroWert(tr.werte.orderkosten)}.
          </p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.zinsen.id}>{H.zinsen.text}</H2>
        <Fliesstext>
          <p>{ZINS_AUS_SCHRITTE} Danach bekommst du auf Geld, das nicht angelegt ist, keine Zinsen mehr.</p>
          <p>{ZINS_RIBA}</p>
          <p>{zinsTr}</p>
          <p>Wie viel Zinsen Trade Republic gerade zahlt, ist für dich egal: Du lässt sie aus.</p>
          <p>{ZINS_SPENDEN}</p>
        </Fliesstext>
      </section>

      <section>
        <H2 id={H.passt.id}>{H.passt.text}</H2>
        <Fliesstext>
          {DATEN_AUSSAGEN.ohneZinsen && <p>Du bekommst keine Zinsen, wenn die Zinsfunktion in der App aus ist.</p>}
          <p>{DEPOT_HALAL_SATZ}</p>
        </Fliesstext>
        <H3 id={H.kredit.id}>{H.kredit.text}</H3>
        <Fliesstext>
          <p>{KREDIT_MARGIN}</p>
          <p>{DERIVATE}</p>
          {/* SEO106 (Linkplan): der Abschnitt behandelt Derivate, Zubringer für den Trading-Beitrag. */}
          <p>
            Warum Hebel und Wetten auf Kurse wegfallen, steht in <TL to="/blog/ist-trading-haram">{beitragName("/blog/ist-trading-haram")}</TL>.
          </p>
        </Fliesstext>
        <H3 id={H.auswahl.id}>{H.auswahl.text}</H3>
        <Fliesstext>
          <p>
            Reichen dir {trE.x} Halal ETFs, passt Trade Republic.{TR_ETFS.includes("iShares MSCI World Islamic") ? " Darunter ist der iShares MSCI World Islamic." : ""} Welcher ETF wofür passt, steht unter{" "}
            <TL to="/blog/halal-etf">{beitragName("/blog/halal-etf")}</TL>.
          </p>
          {/* SEO107 Regel 25: zweites Geschwister im Bündel Depot, der Guide. */}
          <p>
            Wie du als Anfänger startest, steht in <TL to="/blog/halal-investieren">{beitragName("/blog/halal-investieren")}</TL>.
          </p>
        </Fliesstext>
      </section>

      {/* SEO116: die Liste der Alternativen steht auf /blog/trade-republic-alternative (eigenes Hauptwort); hier nur der Weg dorthin, Namen aus den Daten. */}
      {DATEN_AUSSAGEN.nichtPlatzEins && (
        <section>
          <H2 id={H.mehr.id}>{H.mehr.text}</H2>
          <Fliesstext>
            <p>
              Vor Trade Republic liegen in unserem Vergleich {VORAN.length} Depots. Meine Top 3 im <TL to={DEPOT}>Halal Depot Vergleich</TL> sind {reihe(TOP3_NAMEN)}
              {DATEN_AUSSAGEN.topDreiMehrEtfs ? ", bei allen kaufst du mehr Halal ETFs als bei Trade Republic" : ""}.
            </p>
            <p>
              Welche Depots mehr Halal ETFs haben, was eine Order dort kostet und was du bei den Zinsen einstellst:{" "}
              <TL to="/blog/trade-republic-alternative">{beitragName("/blog/trade-republic-alternative")}</TL>.
            </p>
          </Fliesstext>
        </section>
      )}

      {/* Aufruf 3 (SEO118-09, Elias: der Aufruf direkt zu Platz 1 in der Mitte ist „kein guter Call to Action“): Top-3-Block statt Platz 1. Der Grund für Platz 1 steht im Schluss. Danach bis zum Schluss kein Aufruf (P25). */}
      <Base44Aufruf {...DEPOT_TOP3_AUFRUF} />

      <section>
        <H2 id={H.fazit.id}>{H.fazit.text}</H2>
        <Fliesstext>
          <p>
            Bei Trade Republic hängt es an dir: Zinsfunktion aus, kein Kredit des Brokers, nur Halal-Anlagen kaufen. Der Haken ist die Auswahl mit {trE.x} der {trE.y} Halal ETFs
            und Fonds.
          </p>
          <p>
            Ohne Zinsen nutzen kannst du {depotOhneZinsen} der {depotAnzahl} Depots aus unserem Vergleich. Alle nebeneinander: <TL to={DEPOT}>{ANKER_VERGLEICH[DEPOT]}</TL>.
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

export default TradeRepublicHalal;
