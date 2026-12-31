/**
 * Kern ohne Daten (LGB9, 31.12.2026): Die Listen von Österreich und der Schweiz (rund 126 KB übertragen) lädt nur, wer eine
 * Länderseite öffnet (`components/vergleich/landPaket.ts`, Route in App.tsx). Seiten im Browser lesen hier; Skripte und Tests lesen `@/data/land`,
 * das beide Listen fest einträgt.
 *
 * Zugang zu den Länderlisten (DACH1, 23.11.2026). Eine Stelle, die Seite, Routen, Sitemap und automatische Umstellung
 * fragen: Gibt es für dieses Land und diesen Vergleich eine fertige Liste?
 */
import { LAND_LISTE, ohneLandPraefix, type Land } from "@/lib/land";
import { LAND_VERGLEICHE, type LandDaten, type LandSchluessel, type LandVergleich } from "./typen";
import { idZurueckgestellt } from "./zurueckgestellt";

export { LAND_VERGLEICHE } from "./typen";
export type { LandSchluessel, LandVergleich } from "./typen";

const DATEN: Partial<Record<"at" | "ch", LandDaten>> = {};

/** Trägt die Listen eines Landes ein. Ruft nur `landPaket.ts` (Browser) und `index.ts` (Skripte, Tests) auf. */
export const setzeLandDaten = (land: "at" | "ch", daten: LandDaten): void => {
  DATEN[land] = daten;
};

/** Schlüssel des Länderlisten-Vergleichs zu einer (auch länderspezifischen) Adresse, sonst null. */
export const landSchluessel = (pfad: string): LandSchluessel | null => LAND_VERGLEICHE[ohneLandPraefix(pfad)] ?? null;

/** Gibt es für diese Seite überhaupt Länderversionen? Davon hängt ab, ob die Länderwahl erscheint. */
export const hatLandVersion = (pfad: string): boolean => landSchluessel(pfad) !== null;

/**
 * Die Liste eines Landes zu einem Vergleich. Deutschland hat keine (es liest seine Datendateien). Zurückgestellte Anbieter
 * (`zurueckgestellt.ts`, Beleg fehlt) fallen hier heraus, für Seite, Zählung, Sitemap und Beschreibung zugleich.
 */
export const landVergleich = (land: Land, pfad: string): LandVergleich | null => {
  if (land === "de") return null;
  const schluessel = landSchluessel(pfad);
  if (!schluessel) return null;
  const daten = DATEN[land];
  /* Laut statt still: Ohne diesen Fehler stünde auf einer Länderseite „in Vorbereitung“, nur weil die Daten nicht geladen sind. */
  if (!daten) throw new Error(`Länderdaten „${land}“ sind nicht geladen (src/components/vergleich/landPaket.ts)`);
  const liste = daten[schluessel];
  return { ...liste, anbieter: liste.anbieter.filter((a) => !idZurueckgestellt(a.id)) };
};

/** Fertig und öffentlich: kein Entwurf, mindestens ein Anbieter. Nur dann gibt es Sitemap, hreflang und Umstellung. */
export const landFreigegeben = (land: Land, pfad: string): boolean => {
  if (land === "de") return true;
  const liste = landVergleich(land, pfad);
  return Boolean(liste && !liste.entwurf && liste.anbieter.length > 0);
};

/** Hat dieses Land mindestens einen fertigen Vergleich? Für die Übersichtsseite `/at/vergleiche`. */
export const landHatFreigegebenes = (land: Land): boolean =>
  land === "de" || Object.keys(LAND_VERGLEICHE).some((p) => landFreigegeben(land, p));

/** Alle Länder, in denen diese Seite fertig vorliegt, für `hreflang`. Deutschland immer. */
export const freigegebeneLaender = (pfad: string): Land[] => LAND_LISTE.filter((l) => landFreigegeben(l, pfad));
