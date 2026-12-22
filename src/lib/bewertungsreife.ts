import type { RohAnbieter } from "@/data/vergleichHelfer";
import type { RangKategorie } from "@/lib/rangfolge";

/**
 * Bewertungsreife der Länderlisten (LG3e, Elias 22.12.2026, raw/2026-12-22-elias-lg3-06-methodik-kein-stern-ohne-infos-gruener-haken.md Z. 8 und
 * raw/2026-12-22-elias-lg3-07-oesterreich-zweifel-grau-statt-note.md Z. 9 im Vault):
 * „Du kannst die nicht mit einem Stern drinnen lassen nur weil sie nicht genug Infos haben“ und „Anbieter, die … zu viel offen haben … die müssen grau
 * an der Seite sein und sagen … noch keine endgültige Bewertung“; „wenn eine Kleinigkeit offen ist bei einem bekannten Anbieter, den man aber trotzdem
 * komplett bewerten kann … dann ist okay“; „die die da sind, die auch alle Daten haben, die kann man bewerten“.
 *
 * Daraus zwei Regeln, für jede Länderliste gleich:
 * 1. Fehlt ein großer Punkt, bekommt der Anbieter keine Note und keinen Platz. Er steht grau am Ende mit „Noch keine endgültige Bewertung“, nie mit 0 Punkten.
 *    Groß sind die Punkte, ohne die sich der Anbieter nicht mit den anderen vergleichen lässt (`GROSS`).
 * 2. Fehlen nur Kleinigkeiten, bleibt er bewertet. Was offen ist, zählt nicht als 0 Punkte, es fällt aus Punkten und Höchstwert heraus (wie ein Kriterium,
 *    das es für ihn nicht gibt). Sind die offenen Kleinigkeiten zusammen mehr als ein Fünftel der Kostenpunkte (etwa zwei kleine Kriterien wie Apple Pay und Kundenservice) (`GRENZE_KLEIN`), ist das „zu viel offen“:
 *    dann ebenfalls grau.
 *
 * Offen heißt: Das Feld steht in den Daten und ist `null`, „unbekannt“, „offen“ oder leer. Ein Feld, das eine Liste gar nicht führt (undefined), ist kein
 * offener Punkt, sondern ein Merkmal, das es in diesem Land nicht gibt (Beispiel Girocard in Österreich).
 */

export const NOCH_KEINE_BEWERTUNG = "Noch keine endgültige Bewertung";

/** Ab diesem Anteil offener Kleinigkeiten an den Kostenpunkten ist „zu viel offen“. */
export const GRENZE_KLEIN = 0.2;

const TEXT_OFFEN = /^(unbekannt|offen|nicht angegeben)$/i;

/** Wahr, wenn das Feld in den Daten steht und keinen Wert hat. */
export const istOffen = (a: RohAnbieter, key: string): boolean => {
  if (!(key in a.werte)) return false;
  const w = a.werte[key];
  return w === null || w === undefined || (typeof w === "string" && (w.trim() === "" || TEXT_OFFEN.test(w.trim())));
};

/** Ein belegter Zählwert wie „4 von 6“ oder „mind. 3 von 6 bestätigt“; alles andere (offen, leer, „unbekannt“) ist offen. */
const ZAEHLWERT = /^\s*(?:mind\.\s+)?\d+\s+von\s+\d+(?:\s+bestätigt)?\s*$/;
const halalZeileOffen = (a: RohAnbieter, key: string): boolean => {
  const w = a.werte[key];
  return !(typeof w === "string" && ZAEHLWERT.test(w));
};

/** Große Punkte je Vergleich. Girokonto: Zins, Überziehung, Karte ohne Kredit, Kontoführung. Depot und Gold: Zins und die Halal-Anlagen. */
const GROSS: Partial<Record<RangKategorie, (a: RohAnbieter, zeilen: string[]) => string[]>> = {
  girokonto: (a) => ["zinsfreiAbStart", "keinDispoAbStart", "karteOhneKredit", "kontofuehrung"].filter((k) => istOffen(a, k) || !(k in a.werte)),
  depot: (a, zeilen) => {
    const fehlt: string[] = [];
    if (!["gut", "teils", "schlecht"].includes(String(a.werte.zinsfreiAbStart))) fehlt.push("zinsfreiAbStart");
    const offen = zeilen.filter((k) => halalZeileOffen(a, k));
    // Die ETF-Zeile trägt den Halal-Teil; ohne sie oder mit zwei von drei offenen Zeilen ist das Depot nicht vergleichbar.
    if (offen.includes("halalEtfsFonds") || offen.length >= 2) fehlt.push(...offen);
    if (!a.finanzPunkte || Object.keys(a.finanzPunkte).length === 0) fehlt.push("finanzPunkte");
    return fehlt;
  },
  edelmetall: (a) => {
    const fehlt: string[] = [];
    if (!["gut", "teils", "schlecht"].includes(String(a.werte.zinsfreiAbStart))) fehlt.push("zinsfreiAbStart");
    if (halalZeileOffen(a, "halalEdelmetalle")) fehlt.push("halalEdelmetalle");
    return fehlt;
  },
};

/** Kleine Punkte im Girokonto: Kostenkriterium und die Felder, aus denen es kommt (wie `GIRO_MERKMAL` in `src/lib/methodikTabellen.ts`). */
const KLEIN_GIRO: Array<[string, string[]]> = [
  ["bankkarte", ["girocard", "debitkarte"]],
  ["debitkarte", ["debitkarte"]],
  ["abheben", ["abhebungen"]],
  ["einzahlen", ["bargeldEinzahlen"]],
  ["mobilesBezahlen", ["applePay"]],
  ["sepa", ["sepaKostenlos"]],
  ["support", ["kundenservice"]],
  ["app", ["appIos"]],
  ["ausland", ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"]],
];

export type Reife = {
  /** Grau, keine Note, kein Platz. */
  grau: boolean;
  /** Was fehlt: große Punkte, oder bei „zu viel offen“ die offenen Kleinigkeiten. */
  fehlt: string[];
  /** Kostenkriterien, die offen sind und darum aus Punkten und Höchstwert fallen (nur wenn nicht grau). */
  ohne: string[];
};

/**
 * Die Reife eines Anbieters in einer Länderliste. `zeilen` sind die Halal-Zeilen des Landes (Depot), `finanzMax` die Höchstpunkte der Kosten.
 */
export const bewertungsreife = (
  a: RohAnbieter,
  kategorie: RangKategorie,
  finanzMax: Record<string, number>,
  zeilen: string[] = ["halalEtfsFonds", "halalSukuk", "halalEdelmetalle"],
): Reife => {
  const gross = GROSS[kategorie]?.(a, zeilen) ?? [];
  if (gross.length > 0) return { grau: true, fehlt: gross, ohne: [] };
  if (kategorie !== "girokonto") return { grau: false, fehlt: [], ohne: [] };
  // Ein Kriterium ist offen, wenn jedes seiner Felder in den Daten steht und offen ist.
  const ohne = KLEIN_GIRO.filter(([krit, felder]) => krit in finanzMax && felder.every((f) => f in a.werte) && felder.every((f) => istOffen(a, f))).map(
    ([krit]) => krit,
  );
  const summe = Object.values(finanzMax).reduce((s, x) => s + x, 0);
  const offen = ohne.reduce((s, k) => s + (finanzMax[k] ?? 0), 0);
  if (summe > 0 && offen / summe > GRENZE_KLEIN) return { grau: true, fehlt: ohne, ohne: [] };
  return { grau: false, fehlt: [], ohne };
};

/** Die Höchstpunkte ohne die offenen Kleinigkeiten: Was offen ist, fällt aus Punkten und Höchstwert. */
export const finanzMaxOhne = (finanzMax: Record<string, number>, ohne: readonly string[]): Record<string, number> =>
  ohne.length === 0 ? finanzMax : Object.fromEntries(Object.entries(finanzMax).filter(([k]) => !ohne.includes(k)));
