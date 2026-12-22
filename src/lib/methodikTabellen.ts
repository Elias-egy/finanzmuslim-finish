import type { RohAnbieter, RohWert } from "@/data/vergleichHelfer";
import { halalExtraFuer } from "@/data/halalExtra";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { ROYAL_MINT } from "@/data/royalMint";
import { vlAngebotFuer } from "@/data/vlAngebot";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { etfSparplanDepots } from "@/data/abgeleiteteVergleiche";
import {
  DEPOT_FINANZ_MAX,
  EDELMETALL_FINANZ_MAX,
  GESCHAEFT_FINANZ_MAX,
  GIRO_FINANZ_MAX,
  KRYPTO_FINANZ_MAX,
} from "@/data/finanzMax";
import { depotRechenweg, type QuelleRef, type Zeile } from "@/lib/depotMethodik";
import { GESCHAEFT_TEILER } from "@/data/geschaeftskontoKosten";
import {
  AMPEL_GEWICHTE,
  ANTEIL_N,
  FAKTOR_ABSCHALTBAR,
  FAKTOR_DISPO,
  FAKTOR_KREDIT,
  FAKTOR_ZINS_OFFEN,
  depotHalal,
  edelmetallKosten,
  halalPunkte,
  kostenPunkteDepot,
  nurKosten,
  rangfolge,
  geschaeftAbzuege,
  type RangKategorie,
} from "@/lib/rangfolge";

/**
 * Die Punkte-Tabellen der Methodik-Seite (Elias, 08.12.2026, SEO115-16: „ganze Methodik sichtbar, jeder Wert belegt, alles nachrechenbar“): je Vergleich und je
 * Anbieter jede Zeile der Note mit Wert, Punkten und Quelle, dazu der Rechenweg bis zur Note. Alles wird aus denselben Daten und Funktionen gerechnet wie die
 * Rangfolge; `methodikTabellen.test.ts` hält die Note jeder Tabelle gegen `rangfolge()`.
 */

export type Quelle = QuelleRef;
export type TabellenZeile = Zeile;

export type AnbieterTabelle = {
  id: string;
  name: string;
  produkt: string;
  platz: number;
  /** Angezeigte Note, höchstens 5, zwei Nachkommastellen. */
  note: number;
  halal: number;
  kosten: number;
  zeilen: TabellenZeile[];
  /** Der Rechenweg in Schritten, vom Halal-Teil über den Kosten-Teil zur Note. */
  schritte: string[];
  /** Eigene Summenzeilen statt „Halal-Teil, Kosten-Teil, Note“ (Geschäftskonto: Punkte und Note). */
  summen?: Array<{ label: string; wert: string }>;
  /** Eigene Überschriften der beiden Gruppen. */
  gruppenTitel?: { halal: string; kosten: string };
};

export type VergleichTabelle = {
  id: string;
  titel: string;
  /** Adresse des Vergleichs. */
  to: string;
  anbieter: AnbieterTabelle[];
};

const de = (x: number, n = 2): string => (Math.round(x * 10 ** n) / 10 ** n).toFixed(n).replace(".", ",");

const text = (w: RohWert | undefined, leer = "nicht belegt"): string =>
  w === true ? "ja" : w === false ? "nein" : typeof w === "string" && w.trim() ? w : leer;

const AMPEL_TEXT: Record<string, string> = { gut: "erfüllt", teils: "abschaltbar", schlecht: "nicht erfüllt", unbekannt: "nicht belegt" };
const ampelText = (w: RohWert | undefined) => (typeof w === "string" && AMPEL_TEXT[w] ? AMPEL_TEXT[w] : "nicht belegt");

/** Quelle je Merkmal: der Beleg des Anbieters, sonst die Punktetabelle von Finanzfluss. */
const FINANZFLUSS: Record<string, string> = {
  depot: "https://www.finanzfluss.de/vergleich/depot/",
  girokonto: "https://www.finanzfluss.de/vergleich/girokonto/",
  geschaeftskonto: "https://www.finanzfluss.de/vergleich/geschaeftskonto/",
  krypto: "https://www.finanzfluss.de/vergleich/krypto-boersen/",
};

const quelleAus = (a: RohAnbieter, keys: string[], kategorie: string, stand: string): QuelleRef => {
  for (const k of keys) {
    const q = a.quellen?.[k];
    if (q && (q.url || q.hinweis)) return { url: q.url, stand: q.stand, text: q.hinweis };
  }
  return { text: "Punktetabelle von Finanzfluss", url: FINANZFLUSS[kategorie], stand };
};

/* ------------------------------------------------------------------------- Depot (Methodik Dezember 2026) */

const depotTabelle = (a: RohAnbieter, platz: number): AnbieterTabelle => {
  const w = depotRechenweg(a);
  const halal = w.halal;
  const zins = a.werte.zinsfreiAbStart;
  const schritte = [
    `Halal-Teil = 5 × ${de(halal.punkte)} ÷ ${de(halal.max)}${halal.zinsFaktor !== 1 ? ` × ${de(halal.zinsFaktor)} (Zins-Check: ${zins === "teils" ? "Zinsen abschaltbar" : zins === "schlecht" ? "Zinsen nicht abschaltbar" : "nicht belegt"})` : ""}${halal.kreditFaktor !== 1 ? ` × ${de(halal.kreditFaktor)} (Kredit ab Start)` : ""} = ${de(halal.teil)}`,
    `Kosten-Teil = 5 × ${de(w.kosten.punkte)} ÷ ${de(w.kosten.max)} = ${de(w.kosten.teil)}`,
    `Note = (${de(halal.teil)} + ${de(w.kosten.teil)}) ÷ 2 = ${de(w.note)}`,
    ...(w.vl > 0 ? [`Vermögenswirksame Leistungen: + ${de(w.vl, 1)}, Note ${de(w.noteExakt)}, angezeigt höchstens 5,00`] : []),
  ];
  // Royal Mint Gold-ETC: der Kaufbeleg liegt im Halal-Anlagen-Vergleich, je Haus mit Adresse und Stand.
  const rm = (ANLAGEN_KAUFBAR[ROYAL_MINT]?.kaufbar ?? []).find((k) => k.haus === a.haus);
  const zeilen = w.zeilen.map((z) =>
    z.kriterium === "Royal Mint Gold-ETC" && z.punkte > 0 && rm?.beleg?.url ? { ...z, quelle: { url: rm.beleg.url, stand: rm.beleg.stand, text: "Kaufbeleg beim Anbieter" } } : z,
  );
  return {
    id: a.id,
    name: a.name,
    produkt: a.produkt,
    platz,
    note: w.noteAngezeigt,
    halal: halal.teil,
    kosten: w.kosten.teil,
    zeilen,
    schritte,
  };
};

/* ------------------------------------------------------------------------- Edelmetall (Kern wie bisher) */

const EDEL_HALAL = [
  { key: "halalEtfsFonds", label: "Halal-ETF oder Halal-Fonds", n: 12 },
  { key: "halalSukuk", label: "Sukuk-ETF", n: 3 },
  { key: "halalEdelmetalle", label: "Gold- oder Silber-ETC", n: 7 },
] as const;

const KOSTEN_LABEL: Record<string, string> = {
  depotgebuehr: "Depotgebühr",
  orderPauschal: "Order, feste Gebühr",
  orderProzent: "Order, Prozent vom Betrag",
  etfSparplanPauschal: "Sparplan, feste Gebühr",
  etfSparplanProzent: "Sparplan, Prozent der Rate",
  kapest: "Steuer wird abgeführt",
};
const DEPOT_KOSTEN_WERT: Record<string, [string, string[]]> = {
  depotgebuehr: ["depotgebuehr", ["depotgebuehr"]],
  orderPauschal: ["orderkosten", ["orderkosten"]],
  orderProzent: ["orderkosten", ["orderkosten"]],
  etfSparplanPauschal: ["etfSparplanKosten", ["etfSparplanKosten"]],
  etfSparplanProzent: ["etfSparplanKosten", ["etfSparplanKosten"]],
  kapest: ["kapest", ["kapest"]],
};

const zinsFaktorAlt = (a: RohAnbieter) => {
  const t = a.werte.zinsfreiAbStart;
  return t === "gut" ? 1 : t === "teils" ? FAKTOR_ABSCHALTBAR : t === "schlecht" ? 0 : FAKTOR_ZINS_OFFEN;
};

const edelmetallTabelle = (a: RohAnbieter, platz: number, stand: string, note: number, halalTeil: number, kostenTeil: number): AnbieterTabelle => {
  const zeilen: TabellenZeile[] = [];
  const faktor = zinsFaktorAlt(a) * (a.werte.kreditAbStart === "teils" ? FAKTOR_KREDIT : 1);
  const metalle = depotHalal(a, { halalEdelmetalle: ANTEIL_N.halalEdelmetalle }, false, true);
  const alle = depotHalal(a, ANTEIL_N);
  const mp = halalPunkte(a, { halalEdelmetalle: ANTEIL_N.halalEdelmetalle }, true);
  const ap = halalPunkte(a, ANTEIL_N);
  zeilen.push({
    gruppe: "halal",
    kriterium: "Gold- und Silber-ETC, zählt zur Hälfte",
    wert: `${text(a.werte.halalEdelmetalle)}, Royal Mint ${String(a.werte.royalMint ?? "").startsWith("ja") ? "kaufbar" : "nicht belegt"}`,
    punkte: metalle.halal,
    max: 5,
    quelle: quelleAus(a, ["halalEdelmetalle", "royalMint"], "depot", stand),
  });
  zeilen.push({
    gruppe: "halal",
    kriterium: "Alle Halal-Anlagen im selben Depot, zählt zur Hälfte",
    wert: EDEL_HALAL.map((h) => `${h.label} ${text(a.werte[h.key])}`).join(", "),
    punkte: alle.halal,
    max: 5,
    quelle: quelleAus(a, ["halalEtfsFonds", "halalSukuk", "halalEdelmetalle"], "depot", stand),
  });
  const kp = kostenPunkteDepot(a) ?? {};
  const max = nurKosten(EDELMETALL_FINANZ_MAX);
  const ek = edelmetallKosten(a, EDELMETALL_FINANZ_MAX);
  let summe = 0;
  let hoechst = 0;
  for (const [k, m] of Object.entries(max)) {
    const p = kp[k] ?? 0;
    summe += p;
    hoechst += m;
    const [wk, qk] = DEPOT_KOSTEN_WERT[k] ?? [k, [k]];
    zeilen.push({ gruppe: "kosten", kriterium: KOSTEN_LABEL[k] ?? k, wert: text(a.werte[wk]), punkte: p, max: m, quelle: quelleAus(a, qk, "depot", stand) });
  }
  const abzug = Math.min(0, a.finanzPunkte?.abzug ?? 0);
  summe += abzug;
  zeilen.push({ gruppe: "kosten", kriterium: "Abzug für versteckte Gebühren", wert: abzug < 0 ? `minus ${String(-abzug).replace(".", ",")} Punkte` : "keiner", punkte: abzug, max: 0, quelle: quelleAus(a, [], "depot", stand) });
  // Regel 24: Handelsplätze, Kundenservice-Wege und Sitz zählen wie im Depot-Vergleich, nur mit Beleg vom Anbieter, sonst 0 Punkte.
  const zusatz = ek?.zusatz ?? { zeilen: [], punkte: 0, max: 0 };
  zeilen.push(...zusatz.zeilen);
  summe += zusatz.punkte;
  hoechst += zusatz.max;
  const schritte = [
    `Halal-Teil = (${de(metalle.halal)} + ${de(alle.halal)}) ÷ 2 = ${de(halalTeil)}; Gold und Silber: 5 × ${de(mp.punkte)} ÷ ${de(mp.max)}, alle Anlagen: 5 × ${de(ap.punkte)} ÷ ${de(ap.max)}${faktor !== 1 ? `, jeweils × ${de(faktor)} (Zins-Check und Kredit)` : ""}`,
    `Kosten-Teil = 5 × ${de(summe)} ÷ ${de(hoechst)} = ${de(kostenTeil)}`,
    `Note = (${de(halalTeil)} + ${de(kostenTeil)}) ÷ 2 = ${de(note)}`,
  ];
  return { id: a.id, name: a.name, produkt: a.produkt, platz, note, halal: halalTeil, kosten: kostenTeil, zeilen, schritte };
};

/* ------------------------------------------------------------------------- Girokonto, Geschäftskonto, Krypto */

type Merkmal = { label: string; wert: (a: RohAnbieter) => string; quellen: string[] };
const roh = (...keys: string[]) => (a: RohAnbieter) => {
  for (const k of keys) {
    const w = a.werte[k];
    if (w !== null && w !== undefined && w !== "") return text(w);
  }
  return "Punkte nach Finanzfluss";
};

const GIRO_MERKMAL: Record<string, Merkmal> = {
  kontofuehrung: { label: "Kontoführung", wert: roh("kontofuehrung"), quellen: ["kontofuehrung"] },
  bankkarte: { label: "Kostenlose Bankkarte", wert: roh("girocard", "debitkarte"), quellen: ["girocard", "debitkarte"] },
  girocard: { label: "Girocard", wert: roh("girocard"), quellen: ["girocard"] },
  debitkarte: { label: "Debitkarte", wert: roh("debitkarte"), quellen: ["debitkarte"] },
  abheben: { label: "Abheben", wert: roh("abhebungen"), quellen: ["abhebungen"] },
  einzahlen: { label: "Einzahlen", wert: roh("bargeldEinzahlen"), quellen: ["bargeldEinzahlen"] },
  mobilesBezahlen: { label: "Apple Pay und Google Pay", wert: roh("applePay"), quellen: ["applePay"] },
  sepa: { label: "Überweisung", wert: roh("sepaKostenlos"), quellen: ["sepaKostenlos"] },
  support: { label: "Support", wert: roh("kundenservice"), quellen: ["kundenservice"] },
  kontowechsel: { label: "Kontowechsel", wert: roh("kontowechsel"), quellen: ["kontowechsel"] },
  app: { label: "App-Bewertung", wert: (a) => [a.werte.appIos, a.werte.appAndroid].filter((x) => typeof x === "string").join(", ") || "Punkte nach Finanzfluss", quellen: ["appIos"] },
  ident: { label: "Ident-Verfahren", wert: roh("ident"), quellen: ["ident"] },
  ohneBedingung: { label: "Extrapunkte ohne Bedingung", wert: roh("kontofuehrung"), quellen: ["kontofuehrung"] },
  ausland: { label: "Ausland", wert: roh("auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"), quellen: ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"] },
};
const GESCHAEFT_MERKMAL: Record<string, Merkmal> = {
  kontofuehrung: { label: "Kontoführung", wert: roh("kontofuehrung"), quellen: ["kontofuehrung"] },
  kostenBuchung: { label: "Kosten je Buchung", wert: roh("buchungen"), quellen: ["buchungen"] },
  freieBuchungen: { label: "Freie Buchungen", wert: roh("buchungen"), quellen: ["buchungen"] },
  abheben: { label: "Bargeld abheben", wert: roh("abheben"), quellen: ["abheben"] },
  einzahlen: { label: "Bargeld einzahlen", wert: roh("einzahlen"), quellen: ["einzahlen"] },
  debitkarte: { label: "Debitkarte", wert: roh("debitkarte"), quellen: ["debitkarte"] },
  unterkonten: { label: "Unterkonten", wert: roh("unterkonten"), quellen: ["unterkonten"] },
  buchhaltung: { label: "Buchhaltung", wert: roh("buchhaltung"), quellen: ["buchhaltung"] },
  einlagensicherung: { label: "Einlagensicherung", wert: roh("einlagensicherung"), quellen: ["einlagensicherung"] },
};
const KRYPTO_MERKMAL: Record<string, Merkmal> = {
  gebuehren: { label: "Kosten pro 500 €", wert: roh("gesamtkosten"), quellen: ["gesamtkosten"] },
  transparenz: { label: "Kostentransparenz", wert: roh("transparenteKosten"), quellen: ["transparenteKosten"] },
  transferkosten: { label: "Kosten der Auszahlung", wert: roh("auszahlungBitcoin"), quellen: ["auszahlungBitcoin"] },
  sicherheit: { label: "Sicherheit", wert: roh("sicherheit"), quellen: ["sicherheit"] },
  verifizierung: { label: "Verifizierung", wert: roh("ident"), quellen: ["ident"] },
  bezahlmethoden: { label: "Einzahlungswege", wert: roh("einzahlung"), quellen: ["einzahlung"] },
  mica: { label: "Regulierung", wert: roh("regulierung"), quellen: ["regulierung"] },
  sparplan: { label: "Sparplan", wert: roh("sparplan"), quellen: ["sparplan"] },
  mindestbetrag: { label: "Mindestbetrag", wert: roh("mindestbetrag"), quellen: ["mindestbetrag"] },
};

const HALAL_LABEL: Record<string, string> = {
  keinDispoAbStart: "Kein Dispo ab Start",
  karteOhneKredit: "Karte ohne Kredit",
  echteCoins: "Echte Coins",
  eigeneWallet: "Eigene Wallet",
  zinsfreiesModell: "Zinsfreies Modell",
};

const kontoTabelle = (
  a: RohAnbieter,
  platz: number,
  kategorie: "girokonto" | "geschaeftskonto" | "krypto",
  max: Record<string, number>,
  merkmale: Record<string, Merkmal>,
  stand: string,
  note: number,
  halalTeil: number,
  kostenTeil: number,
): AnbieterTabelle => {
  const zeilen: TabellenZeile[] = [];
  const zins = a.werte.zinsfreiAbStart;
  const dispoAbschaltbar = (kategorie === "girokonto" || kategorie === "geschaeftskonto") && a.werte.keinDispoAbStart === "teils";
  let anteil = 0;
  for (const [key, gewicht] of AMPEL_GEWICHTE[kategorie]) {
    const w = a.werte[key];
    const offen = w === "unbekannt" || ((kategorie === "girokonto" || kategorie === "geschaeftskonto") && (w === null || w === undefined));
    const p = offen ? 0 : key === "keinDispoAbStart" && dispoAbschaltbar ? 1 : w === "gut" ? 1 : w === "teils" ? 0.5 : 0;
    anteil += gewicht * p;
    zeilen.push({
      gruppe: "halal",
      kriterium: HALAL_LABEL[key] ?? key,
      wert: ampelText(w),
      punkte: gewicht * p,
      max: gewicht,
      quelle: quelleAus(a, [key], kategorie, stand),
    });
  }
  const alleRein = kategorie !== "krypto";
  const zinsFaktor = zins === "teils" ? FAKTOR_ABSCHALTBAR : alleRein && zins === "schlecht" ? 0 : alleRein && zins !== "gut" ? FAKTOR_ZINS_OFFEN : 1;
  const dispoFaktor = dispoAbschaltbar ? FAKTOR_DISPO : 1;
  let summe = 0;
  let hoechst = 0;
  for (const [k, m] of Object.entries(max)) {
    const p = a.finanzPunkte?.[k] ?? 0;
    const mm = merkmale[k];
    summe += p;
    hoechst += m;
    zeilen.push({
      gruppe: "kosten",
      kriterium: mm?.label ?? k,
      wert: mm ? mm.wert(a) : "Punkte nach Finanzfluss",
      punkte: p,
      max: m,
      quelle: quelleAus(a, mm?.quellen ?? [k], kategorie, stand),
    });
  }
  const abzug = Math.min(0, a.finanzPunkte?.abzug ?? 0);
  summe += abzug;
  if (abzug < 0) zeilen.push({ gruppe: "kosten", kriterium: "Abzug", wert: `minus ${String(-abzug).replace(".", ",")} Punkte`, punkte: abzug, max: 0, quelle: quelleAus(a, [], kategorie, stand) });
  const extra = halalExtraFuer(kategorie, a.id);
  const vorExtra = 0.5 * halalTeil + 0.5 * kostenTeil;
  const schritte = [
    `Halal-Teil = 5 × ${de(anteil, 2)} (Anteil der Halal-Merkmale)${zinsFaktor !== 1 ? ` × ${de(zinsFaktor)} (Zins-Check)` : ""}${dispoFaktor !== 1 ? ` × ${de(dispoFaktor)} (Dispo ab Start)` : ""} = ${de(halalTeil)}`,
    `Kosten-Teil = 5 × ${de(summe)} ÷ ${de(hoechst)} = ${de(kostenTeil)}`,
    `Note = (${de(halalTeil)} + ${de(kostenTeil)}) ÷ 2 = ${de(vorExtra)}`,
    ...(extra > 0 ? [`Halal-Extra: + ${de(extra, 1)}, Note ${de(Math.min(5, vorExtra + extra))}`] : []),
  ];
  return { id: a.id, name: a.name, produkt: a.produkt, platz, note, halal: halalTeil, kosten: kostenTeil, zeilen, schritte };
};

const GESCHAEFT_LABEL: Record<string, string> = {
  fremdwaehrung: "Kartenzahlung in Fremdwährung",
  freieAbhebung: "Freie Abhebung",
  debitkarteKosten: "Kosten der Debitkarte",
  mobilesBezahlen: "Apple Pay und Google Pay",
  rechte: "Zugriffsrechte",
  nutzer: "Weitere Nutzer",
  buchhaltungstool: "Eigenes Buchhaltungstool",
  ident: "Ident-Verfahren",
  kontowechsel: "Kontowechselservice",
  kundenservice: "Kundenservice",
  app: "App-Bewertung",
};

/**
 * Geschäftskonto (Regel 25, `geschaeftUrteil` in rangfolge.ts): Punkte für Kosten und Leistungen, Note = 5 × Punkte ÷ Teiler + 0,5 − Kontoführung ÷ 1000
 * − Abzüge der Halal-Merkmale, dazu das Halal-Extra, angezeigt höchstens 5. Die Tabelle zeigt genau diesen Weg, ohne Halal- und Kosten-Teil zur Hälfte.
 */
const geschaeftTabelle = (a: RohAnbieter, platz: number, stand: string, note: number, halal: number, kosten: number): AnbieterTabelle => {
  const zeilen: TabellenZeile[] = [];
  const abzuege = geschaeftAbzuege(a);
  const abzugJe: Record<string, number> = {
    zinsfreiAbStart: abzuege.filter((x) => x.grund === "laut Anbieter verzinst").reduce((s, x) => s + x.abzug, 0),
    keinDispoAbStart: abzuege.filter((x) => x.grund === "Dispo auf Antrag").reduce((s, x) => s + x.abzug, 0),
    karteOhneKredit: abzuege.filter((x) => x.grund === "nur Kreditkarte").reduce((s, x) => s + x.abzug, 0),
  };
  const halalLabel: Record<string, string> = { zinsfreiAbStart: "Ohne Zinsen nutzbar", ...HALAL_LABEL };
  for (const key of ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit"]) {
    zeilen.push({
      gruppe: "halal",
      kriterium: halalLabel[key] ?? key,
      wert: ampelText(a.werte[key]),
      punkte: abzugJe[key] > 0 ? -abzugJe[key] : 0,
      max: 0,
      quelle: quelleAus(a, [key], "geschaeftskonto", stand),
    });
  }
  let summe = 0;
  let hoechst = 0;
  for (const [k, m] of Object.entries(GESCHAEFT_FINANZ_MAX)) {
    const p = a.finanzPunkte?.[k] ?? 0;
    const mm = GESCHAEFT_MERKMAL[k];
    summe += p;
    hoechst += m;
    zeilen.push({
      gruppe: "kosten",
      kriterium: mm?.label ?? GESCHAEFT_LABEL[k] ?? k,
      wert: mm ? mm.wert(a) : "Punkte nach Finanzfluss",
      punkte: p,
      max: m,
      quelle: quelleAus(a, mm?.quellen ?? [k], "geschaeftskonto", stand),
    });
  }
  const preis = a.monatspreis ?? 0;
  const abzug = abzuege.reduce((s, x) => s + x.abzug, 0);
  const extra = halalExtraFuer("geschaeftskonto", a.id);
  const grund = (summe / GESCHAEFT_TEILER) * 5 + 0.5;
  const schritte = [
    `Punkte für Kosten und Leistungen: ${de(summe, 0)} (höchstens ${de(hoechst, 0)})`,
    `Grundnote = 5 × ${de(summe, 0)} ÷ ${GESCHAEFT_TEILER} + 0,5 = ${de(grund)}`,
    ...(preis > 0 ? [`Kontoführung ${de(preis)} € im Monat: − ${de(preis / 1000, 3)}`] : []),
    ...abzuege.map((x) => `${x.grund === "laut Anbieter verzinst" ? "Zinsen auf das Guthaben" : x.grund}: − ${de(x.abzug)}`),
    ...(extra > 0 ? [`Halal-Extra: + ${de(extra, 1)}`] : []),
    `Note = ${de(note)}${grund - preis / 1000 - abzug + extra > 5 ? " (höchstens 5)" : ""}`,
  ];
  return {
    id: a.id,
    name: a.name,
    produkt: a.produkt,
    platz,
    note,
    halal,
    kosten,
    zeilen,
    schritte,
    gruppenTitel: { halal: "Halal-Merkmale", kosten: "Kosten und Leistungen" },
    summen: [
      { label: "Punkte", wert: `${de(summe, 0)} von ${de(hoechst, 0)}` },
      { label: "Note", wert: `${de(note)} von 5` },
    ],
  };
};


/* ------------------------------------------------------------------------- Zusammenbau */

export type VergleichQuelle = { id: string; titel: string; to: string; kategorie: RangKategorie; liste: readonly RohAnbieter[]; max: Record<string, number> };

export const VERGLEICHE_DE: readonly VergleichQuelle[] = [
  { id: "depot", titel: "Depot", to: "/vergleich/depot", kategorie: "depot", liste: depotAnzeige, max: DEPOT_FINANZ_MAX },
  { id: "etf-sparplan", titel: "ETF-Sparplan", to: "/vergleich/etf-sparplan", kategorie: "depot", liste: etfSparplanDepots, max: DEPOT_FINANZ_MAX },
  { id: "edelmetalle", titel: "Edelmetalle", to: "/vergleich/edelmetalle", kategorie: "edelmetall", liste: edelmetallAnzeige, max: EDELMETALL_FINANZ_MAX },
  { id: "girokonto", titel: "Girokonto", to: "/vergleich/girokonto", kategorie: "girokonto", liste: girokontoAnzeige, max: GIRO_FINANZ_MAX },
  { id: "geschaeftskonto", titel: "Geschäftskonto", to: "/vergleich/geschaeftskonto", kategorie: "geschaeftskonto", liste: geschaeftskontoAnzeige, max: GESCHAEFT_FINANZ_MAX },
  { id: "krypto", titel: "Krypto", to: "/vergleich/krypto", kategorie: "krypto", liste: kryptoAnzeige, max: KRYPTO_FINANZ_MAX },
];

/** Die Tabelle eines Vergleichs: jeder Anbieter in der Reihenfolge der Liste, mit dem Rechenweg seiner Note. */
export const vergleichTabelle = (v: VergleichQuelle, stand: string): VergleichTabelle => {
  const r = rangfolge(v.liste, v.kategorie, { finanzMax: v.max, liste: v.id === "etf-sparplan" ? "etf-sparplan" : undefined });
  const anbieter = r.gerankt.map((b): AnbieterTabelle => {
    const a = b.anbieter;
    if (v.kategorie === "depot") return depotTabelle(a, b.platz);
    if (v.kategorie === "edelmetall") return edelmetallTabelle(a, b.platz, stand, b.note, b.halal, b.kosten ?? 0);
    if (v.kategorie === "girokonto") return kontoTabelle(a, b.platz, "girokonto", v.max, GIRO_MERKMAL, stand, b.note, b.halal, b.kosten ?? 0);
    if (v.kategorie === "geschaeftskonto") return geschaeftTabelle(a, b.platz, stand, b.note, b.halal, b.kosten ?? 0);
    return kontoTabelle(a, b.platz, "krypto", v.max, KRYPTO_MERKMAL, stand, b.note, b.halal, b.kosten ?? 0);
  });
  return { id: v.id, titel: v.titel, to: v.to, anbieter };
};

/** Vermögenswirksame Leistungen: id der Depots, deren Note das Extra enthält (Regel 22). */
export const mitVl = (id: string): boolean => Boolean(vlAngebotFuer(id));

/* ------------------------------------------------------------------------- CSV */

const feld = (x: string | number): string => {
  const s = typeof x === "number" ? String(x).replace(".", ",") : x;
  return /[";\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const quelleText = (q: QuelleRef | null): string => (q ? [q.url ?? q.text ?? "", q.stand ? `Stand ${q.stand}` : ""].filter(Boolean).join(", ") : "");

/**
 * CSV zum Herunterladen, Semikolon getrennt, deutsche Zahlen, mit BOM für Excel: je Zeile Vergleich, Platz, Anbieter, Gruppe, Kriterium, Wert, Punkte,
 * mögliche Punkte, Quelle. Am Ende jeder Anbieter-Gruppe die Teile und die Note.
 */
export const csvText = (t: VergleichTabelle): string => {
  const kopf = ["Vergleich", "Platz", "Anbieter", "Gruppe", "Kriterium", "Wert", "Punkte", "Mögliche Punkte", "Quelle"];
  const zeilen: string[] = [kopf.join(";")];
  for (const a of t.anbieter) {
    const name = `${a.name} ${a.produkt}`.trim();
    for (const z of a.zeilen)
      zeilen.push([t.titel, a.platz, name, z.gruppe === "halal" ? "Halal" : "Kosten", z.kriterium, z.wert, de(z.punkte), z.max > 0 ? de(z.max) : "", quelleText(z.quelle)].map(feld).join(";"));
    zeilen.push([t.titel, a.platz, name, "Ergebnis", "Halal-Teil", "", de(a.halal), "5", ""].map(feld).join(";"));
    zeilen.push([t.titel, a.platz, name, "Ergebnis", "Kosten-Teil", "", de(a.kosten), "5", ""].map(feld).join(";"));
    zeilen.push([t.titel, a.platz, name, "Ergebnis", "Note", a.schritte[a.schritte.length - 1] ?? "", de(a.note), "5", ""].map(feld).join(";"));
  }
  return `﻿${zeilen.join("\r\n")}\r\n`;
};

export const zahlDe = de;
