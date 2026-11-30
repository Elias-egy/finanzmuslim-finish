import { depotAnzeige } from "@/data/anzeige/depot";
import { DEPOT_ZEILEN, DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { rangfolge } from "@/lib/rangfolge";
import { baueSpalten } from "@/data/vergleichHelfer";
import type { VergleichsSpalte } from "@/components/vergleich/vergleichTypen";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import type { AnlageKaufbar } from "@/data/anlagenKaufbar";
import type { Anlage } from "@/data/halalAnlagen";
import { kennungFuer } from "@/data/anlageKennungen";

/**
 * Kauf- und Sparplan-Tabelle je Anbieter auf der Anlage-Seite (SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md
 * Abschnitt 3.3 Punkt 2, Vorbild: Finanzfluss, Reiter „Sparplan“ mit Broker-Tabelle und „Depot eröffnen“).
 *
 * Alles kommt aus vorhandenen Daten, nichts ist neu erhoben:
 * - Welche Anbieter: `ANLAGEN_KAUFBAR` (Einzelbeleg je Anbieter, bauen.py), dieselbe Liste wie bisher im Abschnitt „Wo du sie kaufen kannst“.
 * - Kosten pro Order, Kosten ETF-Sparplan, „Ohne Zinsen nutzbar“, Partnerlink: die angezeigten Werte des Depot-Vergleichs
 *   (`depotAnzeige`, also mit allen Korrekturen aus vergleichKorrekturenDaten.ts), in der Kurzform wie dort (`kostenKurz.ts`).
 *   Das sind die Preise des Anbieters für ETFs, nicht je Fonds. Je Anlage gibt es keine eigene Kostenangabe.
 * - Ob eine Anlage bei einem Anbieter als Sparplan läuft, steht nur dort, wo ein Portal sie nennt (`beleg.belegart === "portal"`, siehe `sparplanBei`).
 *
 * Zeile eines Hauses mit mehreren Tarifen (Scalable, comdirect, Bux, Targobank): Haben alle Tarife denselben Stand bei „Ohne Zinsen nutzbar“,
 * zeigt die Zeile den ersten Tarif mit Partnerlink. Unterscheiden sich die Tarife, zeigt sie den schlechtesten (rot vor offen vor
 * abschaltbar vor grün), damit nie ein grünes Häkchen steht, das nur für einen Tarif gilt. Dieselbe Vorsicht wie `kaufbarOhneZinsenRot` in anlageSeo.ts
 * (Halal-Prüfer RN19, A17: wer nur zum Teil grün ist, steht nicht grün da).
 */
export type ZinsStand = "gut" | "teils" | "schlecht" | "offen";

export type KaufZeile = {
  anbieter: string;
  /** Tarif, nur wo das Haus mehrere führt. */
  produkt?: string;
  domain?: string;
  /** Kosten pro Order (Kurzform), nur wo der Depot-Vergleich einen Wert hat. */
  kauf?: string;
  /** Kosten je Ausführung eines ETF-Sparplans, nur wo der Depot-Vergleich einen Wert hat. */
  sparplan?: string;
  zinsen: ZinsStand;
  /** Partnerlink (/out/…), nie bei „abgeraten“. */
  link?: string;
  /** Platz im Depot-Vergleich (1 = unsere Nummer 1), nur zum Sortieren. */
  platz?: number;
  /** Zusatz aus der Kaufbar-Liste, etwa „ohne Ausgabeaufschlag“. */
  hinweis?: string;
  /** Ein Portal (Finanzfluss, justETF, finanzen.net, Finanztip) nennt den Sparplan auf diese Anlage bei diesem Anbieter. */
  sparplanBelegt: boolean;
};

export type KaufTabelle = {
  zeilen: KaufZeile[];
  /** Kosten pro Order zeigen: nicht bei Fonds, die nur über die Fondsgesellschaft laufen (Comgest, Franklin, BNP). */
  mitKauf: boolean;
  /** Spalte Sparplan zeigen: nur bei passiven Aktien-ETFs und Sukuk-ETFs, den Preisen für ETF-Sparpläne. */
  mitSparplan: boolean;
  stand: string;
  nichtImAngebot: string[];
};

let spaltenCache: VergleichsSpalte[] | undefined;
/** Die Spalten des Depot-Vergleichs, einmal gebaut. */
let platzCache: Map<string, number> | undefined;
/** Platz je Anbieter-Kennung im Depot-Vergleich, gleiche Rechnung wie depotRatgeber.ts (SEO92: Nummer 1 steht oben). */
const depotPlatz = (): Map<string, number> =>
  (platzCache ??= new Map(rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt.map((b) => [b.anbieter.id, b.platz])));

const depotSpalten = (): VergleichsSpalte[] => (spaltenCache ??= baueSpalten(depotAnzeige, DEPOT_ZEILEN, "depot"));

const stufe: Record<ZinsStand, number> = { gut: 0, teils: 1, offen: 2, schlecht: 3 };

const zinsStandVon = (s: VergleichsSpalte): ZinsStand => {
  if (s.abgeraten) return "schlecht";
  const st = s.werte.zinsfreiAbStart?.status;
  return st === "gut" || st === "teils" || st === "schlecht" ? st : "offen";
};

/** Die Zeilen des Depot-Vergleichs, die zu einem Eintrag der Kaufbar-Liste gehören (Haus oder Finanzfluss-Produkt, wie in `kaufbarOhneZinsenRot`). */
const zeilenFuer = (k: AnlageKaufbar["kaufbar"][number]): { roh: RohAnbieter; spalte: VergleichsSpalte }[] => {
  const schluessel = [k.haus, ...(k.haeuser ?? [])];
  const spalten = depotSpalten();
  return depotAnzeige
    .filter((d) => schluessel.includes(d.haus ?? "") || schluessel.includes(d.finanzfluss?.produkt ?? "\u0000"))
    .map((roh) => ({ roh, spalte: spalten.find((s) => s.id === roh.id)! }))
    .filter((z) => z.spalte);
};

const zelle = (s: VergleichsSpalte, key: string): string | undefined => {
  const w = s.werte[key];
  const text = w?.kurz ?? w?.text ?? undefined;
  return text && text.replace(/[\s–—-]/g, "") !== "" ? text : undefined;
};

/** Portale nennen den Sparplan auf diese Anlage bei diesen Anbietern (Kaufbar-Liste, belegart „portal“). */
export const sparplanBei = (kaufbar: AnlageKaufbar | undefined): string[] =>
  kaufbar?.kaufbar.filter((k) => k.beleg.belegart === "portal").map((k) => k.anbieter) ?? [];

export const kaufTabelleFuer = (a: Anlage, kaufbar: AnlageKaufbar): KaufTabelle => {
  const zeilen: KaufZeile[] = kaufbar.kaufbar.map((k) => {
    const treffer = zeilenFuer(k);
    const basis = {
      anbieter: k.anbieter,
      domain: k.beleg.domains[0],
      hinweis: k.hinweis,
      sparplanBelegt: k.beleg.belegart === "portal",
    };
    if (treffer.length === 0) return { ...basis, zinsen: "offen" as const };
    const stande = treffer.map((t) => zinsStandVon(t.spalte));
    const gleich = stande.every((s) => s === stande[0]);
    const gewaehlt = gleich
      ? (treffer.find((t) => t.spalte.link && !t.spalte.abgeraten) ?? treffer[0])
      : treffer[stande.indexOf(stande.reduce((x, y) => (stufe[y] > stufe[x] ? y : x)))];
    const s = gewaehlt.spalte;
    const zinsen = zinsStandVon(s);
    return {
      ...basis,
      produkt: treffer.length > 1 ? s.produkt : undefined,
      kauf: zelle(s, "orderkosten"),
      sparplan: zelle(s, "etfSparplanKosten"),
      zinsen,
      link: s.link && !s.abgeraten && zinsen !== "schlecht" ? s.link : undefined,
      platz: depotPlatz().get(s.id),
    };
  });
  // Reihenfolge: grün mit Partnerlink zuerst (der Knopf ist der Star), dann grün ohne Link, abschaltbar, offen, zuletzt rot.
  // Innerhalb gleich nach Platz im Depot-Vergleich (SEO92: unsere Nummer 1 oben), sonst Reihenfolge der Kaufbar-Liste.
  const rang = (z: KaufZeile) => stufe[z.zinsen] * 2 + (z.link ? 0 : 1);
  const platzVon = (z: KaufZeile) => z.platz ?? Number.MAX_SAFE_INTEGER;
  const sortiert = zeilen
    .map((z, i) => ({ z, i }))
    .sort((x, y) => rang(x.z) - rang(y.z) || platzVon(x.z) - platzVon(y.z) || x.i - y.i)
    .map((x) => x.z);
  const boerse = kennungFuer(a.isin)?.boersengehandelt !== false;
  return {
    zeilen: sortiert,
    mitKauf: boerse,
    mitSparplan: boerse && (a.kategorie === "aktien" || a.kategorie === "sukuk") && a.bauart === "passiv",
    stand: kaufbar.stand,
    nichtImAngebot: kaufbar.nichtImAngebot,
  };
};

/** Wort zur Ampel „Ohne Zinsen nutzbar“, dieselben Wörter wie im Depot-Vergleich (`ampelText` in vergleichHelfer.ts, „Offen“ für nicht geprüft). */
export const zinsWort: Record<ZinsStand, string> = {
  gut: "erfüllt",
  teils: "abschaltbar",
  schlecht: "nicht erfüllt",
  offen: "Offen",
};
