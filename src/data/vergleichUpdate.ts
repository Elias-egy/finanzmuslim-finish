/**
 * Monat und Tag des Updates aller Vergleichsseiten, eine Stelle für alle (SEO93-04, 01.12.2026).
 *
 * Elias, 01.12.2026: „Erstmal, warum November? … Lass uns das für das Dezember-Update, heute der 1. Dezember“ (Vault
 * raw/2026-12-01-elias-seo93-04-vergleich-wie-finanzfluss-kein-blog-dezember-update.md). Vorbild Finanzfluss: die Unterzeile unter der
 * H1 trägt den Monat als „12/2026“ („Das beste Girokonto 12/2026“, „Die besten Aktiendepots & Online-Broker 12/2026“, beide am 01.12.2026
 * in Chrome gelesen). Kein „Veröffentlicht am“, kein „Aktualisiert am“ auf Vergleichsseiten: Vergleiche sind kein Blog.
 *
 * Release 03.12.2026 (Elias VG21-04: „mach alles auch den 3. Dezember, aktualisiert am“): UPDATE_TAG steht auf dem Release-Tag, alle Vergleiche DE und AT zeigen ihn.
 * Beim nächsten Monats-Update nur hier ändern. Die Datenstände der Anbieter (Fußnote „Stand“) bleiben bei den Daten.
 */
export const UPDATE_TAG = "03.12.2026";
/** „12/2026“ wie bei Finanzfluss. */
export const UPDATE_MONAT = UPDATE_TAG.slice(3).replace(".", "/");
