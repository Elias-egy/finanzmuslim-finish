/**
 * Schalter für den Aufbau der Konto-Seite (31.12.2026, Entwürfe a1 bis a4 im Vault data/conversion/website-aufbau/; Elias 31.12.2026:
 * „Alle 17 Entwürfe bauen.“). Live ist a2 (31.12.2026, Prüftag 14.01.2027), der Rest steht auf aus. Je Seite geht nur eine Änderung zur Zeit live, sonst weiß
 * niemand, welche gewirkt hat: Von den ersten drei ist darum höchstens einer an (Test aufbauKonto.test.ts).
 *
 * Bewusst feste Werte statt `import.meta.env`: `src/data/routen.ts` liest diese Datei auch in Node (Sitemap, Prerender), dort gibt es kein
 * `import.meta.env`. Zum Ansehen am Localhost den Wert hier auf `true` setzen.
 *
 * - kontoOben (a1): neuer Vorspann, Bankname in der Tabelle springt zur Karte der Bank. /vorlagen/girokonto-bonus
 * - eigeneBank (a2): „Bei welcher Bank bist du gerade?“ unter der Nummer 1. /vorlagen/girokonto-bonus
 * - rueckkehr (a3, seit 31.12.2026 abends als r1): Der angetippte Knopf der norisbank fragt nach der Rückkehr an seiner Stelle nach. /vorlagen/girokonto-bonus
 * - kontoFertig (a4): eigene Seite „Girokonto fertig eröffnen“ (KONTO_FERTIG_PFAD), aus = keine Route, keine Datei, kein Link.
 */
export const AUFBAU_KONTO: { kontoOben: boolean; eigeneBank: boolean; rueckkehr: boolean; kontoFertig: boolean } = {
  kontoOben: false,
  eigeneBank: true,
  rueckkehr: false,
  kontoFertig: false,
};

export const KONTO_FERTIG_PFAD = "/vorlagen/girokonto-fertig";

/** Hängt an den Ereignissen der Konto-Seite, solange ein Entwurf an ist (`aufbau: "a1"`). Sind alle aus, bleiben die Ereignisse, wie sie sind. */
export const aufbauKennung = (): { aufbau?: string } => {
  const an = [AUFBAU_KONTO.kontoOben && "a1", AUFBAU_KONTO.eigeneBank && "a2", AUFBAU_KONTO.rueckkehr && "a3"].filter(Boolean);
  return an.length ? { aufbau: an.join("-") } : {};
};
