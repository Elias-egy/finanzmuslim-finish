/**
 * Schlanke Freigabe der Länderversionen (VG21, 01.12.2026). Sagt nur, welches Land welchen Vergleich fertig und öffentlich
 * hat, ohne `oesterreich.ts` (299 KB) und `schweiz.ts` (187 KB) zu laden. Alles, was auf jeder Seite läuft (Erkennung,
 * Weiche, Kopf), liest hier statt in `@/data/land`, damit das Hauptpaket klein bleibt.
 *
 * Die Tabelle muss mit den Listen übereinstimmen: `freigabe.test.ts` rechnet sie gegen `landFreigegeben` nach und schlägt an,
 * sobald eine Liste fertig wird oder zurück in den Entwurf geht. Die Schweiz hat seit VW6 (16.12.2026) Girokonto und Depot.
 */
import { LAND_LISTE, ohneLandPraefix, type Land } from "@/lib/land";

/** Deutsche Grundadressen der Vergleiche, die es als Länderversion gibt (gleich `LAND_VERGLEICHE` in `typen.ts`). */
export const LAND_VERGLEICH_PFADE: readonly string[] = [
  "/vergleich/depot",
  "/vergleich/girokonto",
  "/vergleich/krypto",
  "/vergleich/edelmetalle",
  "/vergleich/etf-sparplan",
];

/** Fertige, öffentliche Vergleiche je Land (deutsche Grundadressen). */
export const FREIGEGEBEN: Record<Exclude<Land, "de">, readonly string[]> = {
  at: LAND_VERGLEICH_PFADE,
  /* VW6 (16.12.2026, Elias: „Schweiz online: Girokonto, Depot, ETF-Sparplan mit den vorhandenen Belegen aus schweiz.ts“): Girokonto und Depot
     sind fertig. Der ETF-Sparplan der Schweiz hat in `schweiz.ts` keine Liste (leer), Krypto und Edelmetalle bleiben Entwurf. */
  ch: ["/vergleich/depot", "/vergleich/girokonto"],
};

/**
 * Freebies mit eigener Länderfassung (VG26/VG27, Elias VG26-01: „wenn du auf Österreich klickst, ein neues Freebie erscheint“; VG19-05
 * „Österreicher sofort erkennen“). Deutsche Grundadressen; die Länderfassung liegt unter `/<land>` davor.
 */
export const FREEBIE_LAND: Record<Exclude<Land, "de">, readonly string[]> = {
  at: ["/vorlagen/girokonto-bonus", "/vorlagen/broker-vergleich"],
  ch: [],
};

/** Hat der Vergleich dieser Adresse im Land eine fertige Liste? Deutschland immer. */
export const landFreigegebenSchlank = (land: Land, pfad: string): boolean =>
  land === "de" || FREIGEGEBEN[land].includes(ohneLandPraefix(pfad));

/** Hat das Land mindestens einen fertigen Vergleich? Deutschland immer. */
export const landHatFreigegebenesSchlank = (land: Land): boolean => land === "de" || FREIGEGEBEN[land].length > 0;

/** Alle Länder, in denen diese Seite fertig vorliegt, für `hreflang` (gleich `freigegebeneLaender`). Deutschland immer. */
export const freigegebeneLaenderSchlank = (pfad: string): Land[] => LAND_LISTE.filter((l) => landFreigegebenSchlank(l, pfad));

/** Ist die Adresse ein Vergleich mit Länderversion? */
export const hatLandVersionSchlank = (pfad: string): boolean => LAND_VERGLEICH_PFADE.includes(ohneLandPraefix(pfad));
