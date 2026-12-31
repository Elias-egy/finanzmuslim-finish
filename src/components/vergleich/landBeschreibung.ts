import type { ReactNode } from "react";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import type { Land } from "@/lib/land";

/**
 * Zugang zum Beschreibungsblock der Länderseiten ohne seinen Text (LGB9, 31.12.2026): `BeschreibungLand.tsx` lädt nur mit einer
 * Länderseite (`landPaket.ts`), die deutsche Seite trägt ihn nicht mehr mit.
 */
export type LandBeschreibung = {
  fragen: (land: Land, pfad: string) => { frage: string; antwort: string }[];
  block: (land: Land, pfad: string, nummerEins?: RohAnbieter | null, auszeichnung?: string) => ReactNode | undefined;
};

let geladen: LandBeschreibung | null = null;

export const setzeLandBeschreibung = (b: LandBeschreibung): void => {
  geladen = b;
};

export const landBeschreibung = (): LandBeschreibung => {
  if (!geladen) throw new Error("Länderbeschreibung ist nicht geladen (src/components/vergleich/landPaket.ts)");
  return geladen;
};
