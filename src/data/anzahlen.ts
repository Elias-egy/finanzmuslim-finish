/**
 * Zahlen, die in Kacheltexten auf Übersichtsseiten stehen. Sie stehen hier fest, damit die
 * Startseite nicht die ganzen Datendateien lädt. Ein Test in vergleiche.test.ts prüft, dass
 * sie zu den Daten passen.
 *
 * Die Zahlen der Vergleiche zählen, was der Vergleich zeigt (`src/data/vergleichAnzeige.ts`),
 * nicht was in den Datendateien steht. Kommt ein Angebot dazu, meldet der Test die neue Zahl.
 */
export const ANZAHL_HALAL_ANLAGEN = 30;
export const ANZAHL_DEPOTS = 69;
export const ANZAHL_KONTEN = 57;
export const ANZAHL_KRYPTO = 26;
export const ANZAHL_APPS = 4;
export const ANZAHL_STEUERPROGRAMME = 10;
/**
 * Einzelne Anbieter (nach Domain) über alle sieben Vergleiche: Depot, Girokonto, Geschäftskonto, Krypto, Edelmetalle, Apps, Steuer.
 * Steht im ersten Schirm der Startseite abgerundet als „über 90“ (SN4-01, Elias 23.12.2026: „über 120 anbieter“, gezählt 93).
 */
export const ANZAHL_ANBIETER = 93;

/** Abgerundet auf volle Zehner für „über …“: 93 wird 90. */
export const ueberZehner = (n: number): number => Math.floor(n / 10) * 10;

const WOERTER = ["null", "ein", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf"];

/** Zahl als Wort bis zwölf, darüber als Ziffern. Mit `gross` für den Satzanfang. */
export const zahlwort = (n: number, gross = false): string => {
  const wort = WOERTER[n] ?? String(n);
  return gross ? wort.charAt(0).toUpperCase() + wort.slice(1) : wort;
};
