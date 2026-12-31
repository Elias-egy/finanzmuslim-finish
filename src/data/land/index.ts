/**
 * Länderlisten samt Daten (DACH1, 23.11.2026), für Skripte, Tests und Seiten, die Österreich oder die Schweiz immer brauchen.
 * Seiten, die auch Deutschland zeigen, importieren aus `./kern` und lassen die Daten über die Route laden (`components/vergleich/landPaket.ts`).
 */
import { setzeLandDaten } from "./kern";
import { OESTERREICH } from "./oesterreich";
import { SCHWEIZ } from "./schweiz";

setzeLandDaten("at", OESTERREICH);
setzeLandDaten("ch", SCHWEIZ);

export * from "./kern";
