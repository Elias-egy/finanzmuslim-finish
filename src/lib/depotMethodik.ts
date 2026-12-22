import type { RohAnbieter, RohWert } from "@/data/vergleichHelfer";
import { DEPOT_ZUSATZ, ZUSATZ_QUELLE, type AnbieterBelegeJeDepot, type PunktWert } from "@/data/depotMethodikDaten";
import { ANBIETER_BELEGE } from "@/data/anbieterBelege";
import { vlAngebotFuer } from "@/data/vlAngebot";
import { ROYAL_MINT_HAEUSER } from "@/data/royalMint";

/**
 * Methodik Dezember 2026 für den Depot-Vergleich Deutschland und den ETF-Sparplan-Vergleich (Elias, 08.12.2026, SEO115-16, wörtlich: „Die Note genau.
 * Ist dann S-Broker auf der 1. Dann Flatex auf der 2.“, Vault raw/2026-12-08-elias-seo115-16-methodik-entscheidung-sbroker-flatex-vl.md).
 * Die Gewichte sind die Einstellungen, die Elias im Methodik-Rechner gesetzt hat (Vault data/seo/seo115/rechner/elias-einstellungen-2026-12-08.json).
 * Diese Datei rechnet sie nach; `depotMethodik.test.ts` hält jede Note gegen die Tabelle des Rechners.
 *
 * Die Note ist halb Halal-Teil, halb Kosten-Teil, beide von 0 bis 5:
 *
 * Halal-Teil = 5 × belegte Punkte ÷ mögliche Punkte × Zins-Faktor × Kredit-Faktor.
 *   Je kaufbarem Papier 1 Punkt (ETF oder Fonds, Sukuk, Gold- oder Silber-ETC), Fonds mit Ausgabeaufschlag zählen weniger, Royal Mint Gold-ETC 1,75.
 *   Zins-Faktor: belegt aus 1, abschaltbar 0,5, offen 1, belegt verzinst 0. Kredit ab Start: 0,9.
 * Kosten-Teil = 5 × erreichte Punkte ÷ mögliche Punkte. Punkte je Merkmal wie bei Finanzfluss, gewichtet nach `KOSTEN_GEWICHT`. Dazu Handelsplätze, Kundenservice
 * und Sitz der depotführenden Bank. Die feste Orderkostenstufe rechnet aus dem Euro-Betrag (`ORDER_STUFEN`), bei kleinen Orders mit der Gebühr für kleine Orders
 * oder der Mindestgebühr.
 * Gleichstand: Die genaue, ungerundete Note entscheidet. Ein Partnerlink, eine Provision oder der Partnerstatus sind nie Eingabe.
 * Vermögenswirksame Leistungen: +0,5 auf die Note für jedes Depot mit belegtem Angebot (`src/data/vlAngebot.ts`); die Liste ordnet nach der ungekappten Note.
 */

export const METHODIK_DEPOT_STAND = "Dezember 2026";

/** Mögliche Papiere je Zeile des Halal-Anlagen-Vergleichs und ihr Gewicht (Punkte je Papier). */
export const HALAL_ZEILEN: ReadonlyArray<{ key: string; label: string; n: number; gewicht: number }> = [
  { key: "halalEtfsFonds", label: "Halal-ETF oder Halal-Fonds", n: 12, gewicht: 1 },
  { key: "halalSukuk", label: "Sukuk-ETF", n: 3, gewicht: 1 },
  { key: "halalEdelmetalle", label: "Gold- oder Silber-ETC", n: 7, gewicht: 1 },
];
export const GEWICHT_ROYAL_MINT_DEPOT = 1.75;
export const FAKTOR_KREDIT_DEPOT = 0.9;
export const FAKTOR_ABSCHALTBAR_DEPOT = 0.5;

/** Höchstpunkte der sechs Kostenmerkmale nach Finanzfluss (je Merkmal die Skala der Punkte in `finanzPunkte`). */
export const KOSTEN_MAX_FINANZFLUSS: Readonly<Record<string, number>> = {
  depotgebuehr: 16,
  orderPauschal: 6,
  orderProzent: 3,
  etfSparplanPauschal: 4,
  etfSparplanProzent: 6,
  kapest: 9,
};

/** Gewicht je Kostenmerkmal in der Note. Die feste Orderkostenstufe zählt 7,5 statt 6 (Elias, Rechner-Einstellung). */
export const KOSTEN_GEWICHT: Readonly<Record<string, number>> = {
  depotgebuehr: 16,
  orderPauschal: 7.5,
  orderProzent: 3,
  etfSparplanPauschal: 4,
  etfSparplanProzent: 6,
  kapest: 9,
};

/** Gewicht der Zusatzkriterien im Kosten-Teil. Unbekannte Werte zählen 0 Punkte, das Gewicht bleibt im Nenner. */
export const ZUSATZ_GEWICHT = { handelsplaetze: 3, kundenservice: 5, sitz: 1 } as const;

/** Stufen der festen Orderkosten in Euro: bis zur Gebühr gibt es die Punkte (von höchstens 6), darüber `ORDER_UEBER`. */
export const ORDER_STUFEN: ReadonlyArray<readonly [number, number]> = [
  [0, 6],
  [1, 5],
  [4, 4],
  [6, 1],
];
export const ORDER_UEBER = 1;
export const ORDER_MAX = 6;

/**
 * Methodik der Länderlisten (Österreich und Schweiz, Depot, ETF-Sparplan und Gold), Elias 22.12.2026, Sitzung LG3e (Vault
 * raw/2026-12-22-elias-lg3e-02-methodik-nach-elias-prioritaeten-nicht-staendig-wechseln.md: „du passt die Methodik so an, dass dementsprechend auch die Reihenfolge so ist …
 * nicht dass irgendwelche Kleinigkeiten wie Steuer abführen zu viele Punkte zählen“, „bis 6 € natürlich abziehen, aber nicht so extrem“, Anlagen vor Kosten); Zerlegung und
 * Rechnung in data/vergleiche-ausbau/lg3e/methodik-depot-at.md im Vault. Gilt nur, wenn `LandOptionen.laender` gesetzt ist. Deutschland rechnet unverändert mit den
 * Konstanten oben und kennt keinen dieser Werte. Die Methodik wird einmal festgelegt und ändert sich nur, wenn Elias es sagt, nicht bei einzelnen Belegen.
 */
export const LAENDER_METHODIK = {
  /** Anteil des Halal-Teils an der Note (Kosten: der Rest). Deutschland 0,5. */
  halalAnteil: 0.6,
  /** Gewicht eines Halal-ETFs oder Fonds im Halal-Teil (Sukuk und Gold-ETC je 1). Deutschland 1 im Depot, 2 im Gold. */
  etfGewicht: 1.5,
  /** Punkte (von 6) für feste Orderkosten bis 6 €. Deutschland 1. */
  orderBis6: 3,
  /** Gewicht der Steuerabführung in den Kosten: halb so viel wie in Deutschland (9). */
  kapestGewicht: 4.5,
} as const;

/** Halal-Gewichte je Papier in den Länderlisten (Elias 22.12.2026): ETF und Fonds 1,5, Sukuk und Gold- oder Silber-ETC je 1. */
export const LAENDER_HALAL_GEWICHT: Readonly<Record<string, number>> = { halalEtfsFonds: LAENDER_METHODIK.etfGewicht, halalSukuk: 1, halalEdelmetalle: 1 };

/** Abzug für versteckte Gebühren zählt voll (100 %), skaliert auf die Summe der Gewichte gegenüber 44 Punkten. */
export const ABZUG_PROZENT = 100;
export const ABZUG_BASIS = 44;

/** Die Punkte der Sparplan-Stufen bei einer Mindestgebühr, wie in `bauen.py` (`depot_punkte`). */
const stufeSparplan = (euro: number) => (euro === 0 ? 4 : euro <= 1 ? 8 / 3 : euro <= 2 ? 4 / 3 : 0);

export const ordernStufe = (euro: number, laender = false): number => {
  for (const [bis, punkte] of ORDER_STUFEN) if (euro <= bis + 1e-9) return laender && bis === 6 ? LAENDER_METHODIK.orderBis6 : punkte;
  return ORDER_UEBER;
};

/** Mindestgebühr aus dem Kostenwortlaut („min. 9,90€“, „mindestens 19 €“). Die erste Angabe zählt. Sonst null. */
export const mindestGebuehr = (w: RohWert | undefined): number | null => {
  const m = typeof w === "string" ? w.match(/(?:\bmin\.|\bmindestens)\s*(\d+(?:[.,]\d+)?)\s*(?:€|\$|EUR\b|USD\b)/i) : null;
  return m ? Number(m[1].replace(",", ".")) : null;
};

const royalMintBelegt = (a: RohAnbieter): boolean =>
  [a.haus, a.finanzfluss?.produkt].some((k) => typeof k === "string" && ROYAL_MINT_HAEUSER.includes(k));

const runde2 = (x: number) => Math.round(x * 100) / 100;

export type QuelleRef = { text?: string; url?: string; stand?: string };

export type Zeile = {
  gruppe: "halal" | "kosten";
  /** Name des Kriteriums. */
  kriterium: string;
  /** Der belegte Wert in Worten. */
  wert: string;
  /** Erreichte Punkte, gewichtet. */
  punkte: number;
  /** Mögliche Punkte, gewichtet. */
  max: number;
  quelle: QuelleRef | null;
};

export type Rechenweg = {
  zeilen: Zeile[];
  halal: {
    punkte: number;
    max: number;
    /** 5 × Punkte ÷ max, vor Zins- und Kredit-Faktor. */
    vorFaktor: number;
    zinsFaktor: number;
    kreditFaktor: number;
    teil: number;
  };
  kosten: { punkte: number; max: number; teil: number };
  /** (Halal-Teil + Kosten-Teil) ÷ 2, ungerundet, ohne vermögenswirksame Leistungen. */
  note: number;
  /** +0,5 bei belegter vermögenswirksamer Leistung, sonst 0. */
  vl: number;
  /** Note plus VL, ungekappt und ungerundet. Danach ordnet die Liste. */
  noteExakt: number;
  /** Angezeigte Note: höchstens 5, zwei Nachkommastellen. */
  noteAngezeigt: number;
  kredit: boolean;
};

const quelleAus = (a: RohAnbieter, ...keys: string[]): QuelleRef | null => {
  for (const key of keys) {
    const q = a.quellen?.[key];
    if (q && (q.url || q.hinweis)) return { url: q.url, stand: q.stand, text: q.hinweis };
  }
  return null;
};

const finanzfluss = (): QuelleRef => ({ text: ZUSATZ_QUELLE.text, url: ZUSATZ_QUELLE.url, stand: ZUSATZ_QUELLE.stand });

const wertText = (w: RohWert | undefined, leer = "nicht belegt"): string =>
  w === true ? "ja" : w === false ? "nein" : typeof w === "string" && w.trim() ? w : leer;

/** Punkte der sechs Kostenmerkmale nach der festen Orderstufe, kleinen Orders und Mindestgebühr (alles in der Skala von Finanzfluss, 0 bis Höchstpunkte). */
const kostenPunkte = (a: RohAnbieter, z: { order: number | null; orderKlein: number | null } | undefined, laender = false) => {
  const p: Record<string, number> = {};
  for (const k of Object.keys(KOSTEN_MAX_FINANZFLUSS)) p[k] = a.finanzPunkte?.[k] ?? 0;
  if (z && typeof z.order === "number") p.orderPauschal = ordernStufe(z.order, laender);
  if (z && typeof z.orderKlein === "number") p.orderPauschal = ordernStufe(z.orderKlein, laender);
  const order = mindestGebuehr(a.werte.orderkosten);
  const sparplan = mindestGebuehr(a.werte.etfSparplanKosten);
  if (order !== null) p.orderPauschal = Math.min(p.orderPauschal, ordernStufe(order, laender));
  if (sparplan !== null) p.etfSparplanPauschal = Math.min(p.etfSparplanPauschal, stufeSparplan(sparplan));
  return p;
};

const ZEILEN_KOSTEN: ReadonlyArray<{ key: string; label: string; wert: (a: RohAnbieter) => string; quelle: string[] }> = [
  { key: "depotgebuehr", label: "Depotgebühr", wert: (a) => wertText(a.werte.depotgebuehr), quelle: ["depotgebuehr"] },
  { key: "orderPauschal", label: "Order, feste Gebühr", wert: (a) => wertText(a.werte.orderkosten), quelle: ["orderkosten"] },
  { key: "orderProzent", label: "Order, Prozent vom Betrag", wert: (a) => wertText(a.werte.orderkosten), quelle: ["orderkosten"] },
  { key: "etfSparplanPauschal", label: "Sparplan, feste Gebühr", wert: (a) => wertText(a.werte.etfSparplanKosten), quelle: ["etfSparplanKosten"] },
  { key: "etfSparplanProzent", label: "Sparplan, Prozent der Rate", wert: (a) => wertText(a.werte.etfSparplanKosten), quelle: ["etfSparplanKosten"] },
  { key: "kapest", label: "Steuer wird abgeführt", wert: (a) => wertText(a.werte.kapest), quelle: ["kapest"] },
];

const ZUSATZ_ZEILEN: ReadonlyArray<{ key: "handelsplaetze" | "kundenservice" | "sitz"; label: string }> = [
  { key: "handelsplaetze", label: "Handelsplätze" },
  { key: "kundenservice", label: "Kundenservice-Wege" },
  { key: "sitz", label: "Sitz der depotführenden Bank in Deutschland" },
];
/** In den Österreich-Listen zählt für eine depotführende Bank in Deutschland oder Österreich (Elias, 08.12.2026, SEO117, Entscheidung der Hauptsitzung). */
const SITZ_LABEL_AT = "Sitz der depotführenden Bank in Deutschland oder Österreich";

const OHNE_ZUSATZ: PunktWert = { wert: "keine Angabe", anteil: null };
const OHNE_BELEG: PunktWert = { wert: "nicht belegt", anteil: 0 };

/**
 * Rechnet eine Länderliste (Österreich) nach derselben Methodik wie Deutschland (Elias, 08.12.2026, SEO117-02: Österreich nach den vier Kriterien wie Deutschland):
 * `anteilN` ist die Zahl der Papiere je Halal-Zeile im Land (Österreich 6, 1, 8; der Royal Mint Gold-ETC steckt dort in den 8 und zählt wie jeder Gold-ETC einen Punkt),
 * `belegId` das deutsche Depot derselben Bank, dessen Anbieter-Beleg (Handelsplätze, Kundenservice, Sitz) gilt. Ohne Beleg zählt ein Zusatzkriterium 0 Punkte.
 */
export type LandOptionen = {
  anteilN?: Record<string, number>;
  belegId?: string;
  at?: boolean;
  /** Methodik der Länderlisten (`LAENDER_METHODIK`): Österreich und Schweiz. Ohne die Option rechnet alles wie Deutschland. */
  laender?: boolean;
  /** Die Liste führt keine Steuerabführung (Schweiz: keine KESt, `finanzMaxFuerLand`): Die Zeile fehlt in Punkten und Höchstwert. */
  ohneKapest?: boolean;
};

/** Das deutsche Depot derselben Bank zu einer Österreich-ID („flatex-depot-at“, „flatex-depot-gold-at“, „smartbroker-plus-sparplan-at“), sonst die ID selbst. */
const BELEG_ALIAS: Readonly<Record<string, string>> = {
  "scalable-capital-depot": "scalable-capital-free-broker",
  "n26-depot": "n26-standard-depot",
  // Österreichische Banken ohne deutsches Gegenstück: der Beleg steht unter der Österreich-ID des Depots (SEO117, Belege vom 08.12.2026).
  "dadat-depot": "dadat-depot-at",
  "easybank-depot": "easybank-depot-at",
  "bank-direkt-depot": "bank-direkt-depot-at",
  "boerse-live-depot": "boerse-live-depot-at",
};
export const belegIdFuerOesterreich = (id: string): string => {
  const m = id.match(/^(.*?)-(?:depot|sparplan)(?:-gold)?-(?:at|ch)$/);
  const de = m ? `${m[1]}-depot` : id;
  return BELEG_ALIAS[de] ?? de;
};

/**
 * Handelsplätze, Kundenservice und Sitz mit Beleg von der Seite des Anbieters (`ANBIETER_BELEGE`): Wert, Anteil, Adresse und Stand in der Quelle-Spalte. Ohne Beleg
 * zählen Handelsplätze und Kundenservice-Wege 0 Punkte und werden nie geschätzt (Elias, 08.12.2026, SEO116-05: „Anbieter-Seiten“; Methodik-Seite: „Was nicht beim
 * Anbieter geprüft ist, zählt 0 Punkte“). Auch der alte Wert aus der Punktetabelle von Finanzfluss zählt dann nicht. Gilt für Depot, ETF-Sparplan und Edelmetall.
 */
export const zusatzZeilen = (
  beleg: AnbieterBelegeJeDepot | undefined,
  zusatz: (typeof DEPOT_ZUSATZ)[string] | undefined,
  at = false,
): { zeilen: Zeile[]; punkte: number; max: number } => {
  const zeilen: Zeile[] = [];
  let punkte = 0;
  let max = 0;
  for (const z of ZUSATZ_ZEILEN) {
    const b = beleg?.[z.key];
    const zeigt = zusatz?.[z.key];
    const ohneBeleg = !b && !zeigt?.quelle && z.key !== "sitz";
    // Österreich-Liste, Sitz in Österreich: der Beleg trägt Wert und Anteil für Österreich (`wertAt`, `anteilAt`).
    const sitzAt = at && z.key === "sitz" && b?.anteilAt !== undefined;
    const e: PunktWert = b ? { wert: sitzAt ? (b.wertAt ?? b.wert) : b.wert, anteil: sitzAt ? (b.anteilAt as number) : b.anteil } : ohneBeleg ? OHNE_BELEG : (zeigt ?? OHNE_ZUSATZ);
    const gw = ZUSATZ_GEWICHT[z.key];
    max += gw;
    punkte += (e.anteil ?? 0) * gw;
    const quelle: QuelleRef | null = b
      ? { url: b.url.split(/\s*;\s*/)[0], stand: b.stand }
      : e.quelle
        ? { text: e.quelle }
        : z.key === "sitz"
          ? { text: "Rechtsname der depotführenden Bank" }
          : null;
    zeilen.push({ gruppe: "kosten", kriterium: at && z.key === "sitz" ? SITZ_LABEL_AT : z.label, wert: e.wert, punkte: (e.anteil ?? 0) * gw, max: gw, quelle });
  }
  return { zeilen, punkte, max };
};

/** Der volle Rechenweg einer Note: jede Zeile mit Wert, Punkten und Quelle, dann Halal-Teil, Kosten-Teil und Note. */
export const depotRechenweg = (
  a: RohAnbieter,
  anbieterBelege: Readonly<Record<string, AnbieterBelegeJeDepot>> = ANBIETER_BELEGE,
  land: LandOptionen = {},
): Rechenweg => {
  const schluessel = land.belegId ?? a.id;
  // Die Banken, die Kunden in Österreich vom deutschen Depot nehmen (flatex, Smartbroker+, Traders Place, Trade Republic), haben dort dieselben Orderpreise
  // wie in Deutschland; ohne Eintrag in der Tabelle zählen die Punkte der Länderliste.
  const zusatz = DEPOT_ZUSATZ[schluessel];
  const beleg = anbieterBelege[schluessel];
  const zeilen: Zeile[] = [];

  // Halal-Teil
  let hPunkte = 0;
  let hMax = 0;
  for (const h of HALAL_ZEILEN) {
    const n = land.anteilN ? (land.anteilN[h.key] ?? 0) : h.n;
    if (n <= 0) continue;
    const roh = a.werte[h.key];
    const m = typeof roh === "string" ? roh.match(/^\s*(?:mind\.\s+)?(\d+)\s+von\s+(\d+)(?:\s+bestätigt)?\s*$/) : null;
    const gewichtet = a.halalAnlagenPunkte?.[h.key];
    const belegt = m !== null && Number(m[2]) === n && Number(m[1]) <= n && typeof gewichtet === "number" && gewichtet >= 0 && gewichtet <= n;
    const gewichtJe = land.laender ? (LAENDER_HALAL_GEWICHT[h.key] ?? h.gewicht) : h.gewicht;
    const punkte = belegt ? (gewichtet as number) * gewichtJe : 0;
    hPunkte += punkte;
    hMax += n * gewichtJe;
    zeilen.push({ gruppe: "halal", kriterium: h.label, wert: wertText(roh), punkte, max: n * gewichtJe, quelle: quelleAus(a, h.key) });
  }
  // In Österreich steckt der Royal Mint Gold-ETC in den acht Gold- und Silber-ETCs; eine eigene Zeile gibt es dort nicht.
  if (!land.anteilN) {
    const rm = royalMintBelegt(a);
    hPunkte += rm ? GEWICHT_ROYAL_MINT_DEPOT : 0;
    hMax += GEWICHT_ROYAL_MINT_DEPOT;
    zeilen.push({
      gruppe: "halal",
      kriterium: "Royal Mint Gold-ETC",
      wert: rm ? "kaufbar" : "nicht belegt",
      punkte: rm ? GEWICHT_ROYAL_MINT_DEPOT : 0,
      max: GEWICHT_ROYAL_MINT_DEPOT,
      quelle: quelleAus(a, "royalMint", "halalEdelmetalle"),
    });
  }

  const tuer = a.werte.zinsfreiAbStart;
  const zinsFaktor = tuer === "gut" ? 1 : tuer === "teils" ? FAKTOR_ABSCHALTBAR_DEPOT : tuer === "schlecht" ? 0 : 1;
  const kredit = a.werte.kreditAbStart === "teils";
  const kreditFaktor = kredit ? FAKTOR_KREDIT_DEPOT : 1;
  const vorFaktor = hMax > 0 ? (5 * hPunkte) / hMax : 0;
  const halalTeil = vorFaktor * zinsFaktor * kreditFaktor;

  // Kosten-Teil
  const p = kostenPunkte(a, zusatz, land.laender);
  let kSumme = 0;
  let kMax = 0;
  for (const z of ZEILEN_KOSTEN) {
    if (land.ohneKapest && z.key === "kapest") continue;
    const w = land.laender && z.key === "kapest" ? LAENDER_METHODIK.kapestGewicht : KOSTEN_GEWICHT[z.key];
    const f = w / KOSTEN_MAX_FINANZFLUSS[z.key];
    kMax += w;
    kSumme += p[z.key] * f;
    zeilen.push({
      gruppe: "kosten",
      kriterium: z.label,
      wert: z.wert(a),
      punkte: p[z.key] * f,
      max: w,
      quelle: quelleAus(a, ...z.quelle) ?? finanzfluss(),
    });
  }
  const abzugRoh = Math.min(0, a.finanzPunkte?.abzug ?? 0);
  const abzugFaktor = (ABZUG_PROZENT / 100) * (kMax / ABZUG_BASIS);
  kSumme += abzugRoh * abzugFaktor;
  zeilen.push({
    gruppe: "kosten",
    kriterium: "Abzug für versteckte Gebühren",
    wert: abzugRoh < 0 ? `minus ${String(-abzugRoh).replace(".", ",")} Punkte` : "keiner",
    punkte: abzugRoh * abzugFaktor,
    max: 0,
    quelle: finanzfluss(),
  });
  const zus = zusatzZeilen(beleg, zusatz, land.at);
  zeilen.push(...zus.zeilen);
  kMax += zus.max;
  kSumme += zus.punkte;
  const kostenTeil = kMax === 0 ? 0 : 5 * Math.min(1, Math.max(0, kSumme / kMax));

  const halalAnteil = land.laender ? LAENDER_METHODIK.halalAnteil : 0.5;
  const note = halalAnteil * halalTeil + (1 - halalAnteil) * kostenTeil;
  const vl = vlAngebotFuer(a.id) ? 0.5 : 0;
  const noteExakt = note + vl;
  return {
    zeilen,
    halal: { punkte: hPunkte, max: hMax, vorFaktor, zinsFaktor, kreditFaktor, teil: halalTeil },
    kosten: { punkte: kSumme, max: kMax, teil: kostenTeil },
    note,
    vl,
    noteExakt,
    noteAngezeigt: runde2(Math.min(5, noteExakt)),
    kredit,
  };
};
