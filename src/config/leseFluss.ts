/**
 * Wege im Lesefluss (Entwürfe l1 und l2, 31.12.2026; Elias: Aufrufe sollen kommen, wo man gerade liest, „sodass man nicht daran vorbeikommt“;
 * Vault data/conversion/profis-2026-12-31/vorschlaege.md Nr. 4). Beide aus, bis Elias Ja sagt; je Seite nur eine Änderung zur gleichen Zeit.
 *
 * - testNachPlatz3: Vergleich Girokonto und Depot, am Handy nach dem dritten Platz eine Zeile zum Selbsttest.
 * - vertragZumKonto: Seite der 12 Verträge, am Vertrag „Girokonto ohne Zinsen“ der Weg zum Vergleich. Am 17.11.2026 (RN16-42) wollte Elias dort
 *   nur den einen Aufruf zum Test, darum seine Entscheidung.
 */
export const LESE_FLUSS: { testNachPlatz3: boolean; vertragZumKonto: boolean } = { testNachPlatz3: false, vertragZumKonto: false };

/**
 * „Gut, wenn du …“ an den ersten fünf Karten des Girokonto-Vergleichs (Entwurf v1, 01.01.2027; Vorbild fünf von acht großen Vergleichsseiten,
 * Vault data/conversion/profis-2026-12-31/a-vergleichsseiten.md). Der Satz kommt aus denselben Daten wie die Spalte „Passt zu“ im Ratgeber
 * darunter (`giroPasstZuReihe`). Nur auf dem Vorschau-Zweig an, auf main aus, bis Elias Ja sagt.
 */
export const KARTE_PASST_ZU = true;
