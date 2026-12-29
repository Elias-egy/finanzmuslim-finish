/**
 * Für wen das Top-Girokonto der norisbank ist und was man zum Antrag bereithält (LGB9, 29.12.2026). Eine Stelle für alle Seiten, die
 * das Konto empfehlen. Anlass: LGC1 und LGT4 (Vault data/conversion/lgc1/BEFUND.md): Der Antrag fragt „selbstständig?“ und endet bei Ja.
 *
 * Belege, am 29.12.2026 auf norisbank.de gelesen:
 * - Häufige Fragen zum Konto, „Welche Voraussetzungen müssen erfüllt sein, um das Top-Girokonto zu eröffnen?“: „Sie sind eine nicht
 *   selbstständige Privatperson.“, „Sie nutzen das Top-Girokonto für den privaten Zahlungsverkehr und führen es auf eigene Rechnung.“,
 *   „Sie haben eine deutsche Meldeanschrift.“ Ebenda „Kann ich als Selbstständiger das Top-Girokonto nutzen?“: „Leider nein. Unser
 *   Produktangebot richtet sich nur an nicht selbstständige Privatkunden für ihren privaten Zahlungsverkehr“.
 * - Seite Top-Girokonto, „Welche Unterlagen benötige ich …?“: „Zum Nachweis Ihrer Identität benötigen Sie lediglich einen gültigen
 *   Lichtbildausweis, also entweder einen Reisepass oder einen nationalen Personalausweis.“
 */
export const NORIS_EIGNUNG_QUELLEN = {
  fragen: "https://www.norisbank.de/service/kontakt-und-wissen/haeufige-fragen/faq-konto.html",
  unterlagen: "https://www.norisbank.de/girokonto/privatkunden/top-girokonto.html",
  stand: "29.12.2026",
} as const;

export const NORIS_EIGNUNG = {
  titel: "Für Privatpersonen, die nicht selbstständig sind",
  unterlagen: "Halte für den Antrag deinen Personalausweis oder Reisepass bereit. Du brauchst eine Meldeadresse in Deutschland.",
  frage: "Bist du selbstständig?",
  link: "Hier sind Geschäftskonten für dich",
  /** Der Vergleich, auf den die Girokonto-Seite Selbstständige schon heute schickt (GiroRatgeber, „Girokonto für Selbstständige“). */
  ziel: "/vergleich/geschaeftskonto",
} as const;

/** Als ein Satz für Fließtext, Fragen und Tarifzeilen. */
export const NORIS_EIGNUNG_SATZ = "Die Norisbank nimmt nur Privatpersonen, die nicht selbstständig sind.";
