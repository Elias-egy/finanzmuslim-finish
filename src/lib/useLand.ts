import { useLocation } from "react-router-dom";
import { besucherLandJetzt, besucherLandJetztMitQuelle } from "@/lib/besucherLand";
import { landAusPfad, landAusZeitzone, type Land } from "@/lib/land";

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

/**
 * Das Land für eine Hinweiszeile (LGB11): das erkannte Land, sonst die Zeitzone. Nur wenn sonst nichts spricht (`standard`): Wer Deutschland
 * gewählt hat (`?land=de`, Cookie), Roboter und das Prerendering sehen weiter Deutschland. Stellt nie um.
 */
export const useHinweisLand = (): Land => {
  const { search, pathname } = useLocation();
  const { land, quelle } = besucherLandJetztMitQuelle(search, pathname);
  if (land !== "de" || quelle !== "standard") return land;
  try {
    return landAusZeitzone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return "de";
  }
};
