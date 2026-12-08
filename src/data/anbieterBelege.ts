import type { AnbieterBelegeJeDepot } from "./depotMethodikDaten";

/**
 * Handelsplätze, Kundenservice und Sitz je Depot mit Beleg von der Seite des Anbieters (Elias, 08.12.2026, SEO116-05: „Anbieter-Seiten“). ERZEUGT mit
 * `node scripts/anbieter-belege-uebernehmen.mjs <Beleg-Tabelle>`, nicht von Hand ändern. Jeder Eintrag: Wert, Anteil der möglichen Punkte, Adresse, Stand, Zitat.
 * Was hier fehlt, rechnet mit dem Wert aus `depotMethodikDaten.ts` weiter und hat in der Quelle-Spalte keinen Eintrag (offen).
 */
export const ANBIETER_BELEGE: Readonly<Record<string, AnbieterBelegeJeDepot>> = {};
