/**
 * Für Tests, die eine Länderseite direkt zeichnen statt über die Route in App.tsx: trägt Listen und Beschreibungen beider Länder ein,
 * die sonst `src/components/vergleich/landPaket.ts` nachlädt.
 */
import "@/data/land";
import { beschreibungLand, beschreibungLandFragen } from "@/components/vergleich/BeschreibungLand";
import { setzeLandBeschreibung } from "@/components/vergleich/landBeschreibung";

setzeLandBeschreibung({ fragen: beschreibungLandFragen, block: beschreibungLand });
