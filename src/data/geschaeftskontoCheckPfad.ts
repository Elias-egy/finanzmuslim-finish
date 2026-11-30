/**
 * Adresse des Geschäftskonto-Checks (SEO89). Eigene kleine Datei, damit Kopf der Seite, Vergleichsseite und routen.ts nicht die ganzen
 * Geschäftskonto-Daten mitziehen (Ladezeit, wie portfolioQuizPfad.ts).
 */
export const GESCHAEFT_CHECK_PFAD = "/check/geschaeftskonto";
/**
 * Einstiege mit eigener Kennung: Knopf „Match finden“ oben rechts (Laptop) und im Handy-Menü. Keinen Kasten „Ein paar Fragen …“ auf dem
 * Vergleich: den nahm Elias bei Girokonto und Depot heraus (PH1, 15.11.: „kann raus. Dann haben wir es ein bisschen kompakter“).
 */
export type GEinstieg = "kopf" | "menue";
export const geschaeftCheckLink = (quelle: GEinstieg) => `${GESCHAEFT_CHECK_PFAD}?quelle=${quelle}`;
/** Seiten, deren Leser ein Geschäftskonto suchen: dort führt „Match finden“ in den Geschäftskonto-Check statt in den allgemeinen Check. */
export const istGeschaeftskontoSeite = (pfad: string) => /^\/vergleich\/geschaeftskonto\/?$/.test(pfad);
