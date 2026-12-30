import { useLocation } from "react-router-dom";
import { besucherLandJetzt } from "@/lib/besucherLand";
import { landAusPfad, type Land } from "@/lib/land";

/** Das Land der aktuellen Seite, aus der Adresse: `/at/…` Österreich, `/ch/…` Schweiz, sonst Deutschland. */
export const useLand = (): Land => landAusPfad(useLocation().pathname);

/**
 * Das Land, das dieser Besucher sieht (VG21): `?land=`, gemerkte Wahl, Zeichen des Browsers, sonst Deutschland (siehe
 * `besucherLand` in `land.ts`). Rechnet bei jedem Aufruf neu, ohne Sitzungs-Merkzettel. Nicht dasselbe wie `useLand`: Das
 * sagt, welche Fassung die Adresse zeigt, dieses, welche der Besucher bekommt.
 */
export const useBesucherLand = (): Land => {
  const { search, pathname } = useLocation();
  return besucherLandJetzt(search, pathname);
};
