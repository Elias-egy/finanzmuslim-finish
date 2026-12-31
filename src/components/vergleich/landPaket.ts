import { setzeLandDaten } from "@/data/land/kern";
import { setzeLandBeschreibung } from "./landBeschreibung";

/**
 * Lädt, was nur eine Länderseite braucht: die Liste des Landes und den Beschreibungsblock (LGB9, 31.12.2026). Die Routen unter
 * `/at/vergleich/…` und `/ch/vergleich/…` warten darauf (App.tsx, `landSeite`), danach rechnet die Seite wie vorher ohne Warten.
 */
export const ladeLandPaket = async (land: "at" | "ch"): Promise<void> => {
  const beschreibung = import("./BeschreibungLand").then((m) =>
    setzeLandBeschreibung({ fragen: m.beschreibungLandFragen, block: m.beschreibungLand }),
  );
  const daten =
    land === "at"
      ? import("@/data/land/oesterreich").then((m) => setzeLandDaten("at", m.OESTERREICH))
      : import("@/data/land/schweiz").then((m) => setzeLandDaten("ch", m.SCHWEIZ));
  await Promise.all([beschreibung, daten]);
};
