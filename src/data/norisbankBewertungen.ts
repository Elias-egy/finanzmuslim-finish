/**
 * Bewertungen der Norisbank, gelesen am 09.12.2026 (SEO118 Runde 14, Vault data/seo/seo118/r14a/belege.md). Eigene Datei, damit der Platz-1-Grund im Schluss
 * jedes Beitrags (`aufrufEnde.ts`) dieselben Zahlen zeigt wie /blog/norisbank-erfahrungen. App Store über die Apple-Schnittstelle (lookup id 425156857:
 * averageUserRating 4,647, userRatingCount 35.945), Google Play wie auf der Seite angezeigt („4,4 star 30.600 Rezensionen“), Bankingcheck („Gesamtbewertung 4.7“,
 * „Bewertungsanzahl 880“, „Weiterempfehlung: 96 %“), Finanzfluss („Bestes Girokonto 1 norisbank Top-Girokonto Sehr gut (4,8)“, „58 Überprüfte Produkte“,
 * „Aktualisiert am: 1. Dezember 2026“), Finanztip („32% Positiv (101) 3% Neutral (11) 65% Negativ (207) Erfahrungsberichte (319)“).
 */
export const NORIS_BEWERTUNGEN = {
  appStore: { note: "4,6", anzahl: "35.945" },
  googlePlay: { note: "4,4", anzahl: "30.600" },
  bankingcheck: { note: "4,7", anzahl: "880", empfehlung: "96" },
  finanzfluss: { note: "4,8", wort: "sehr gut", platz: "1", produkte: "58", stand: "01.12.2026" },
  finanztip: { berichte: "319", positiv: "32", negativ: "65" },
} as const;

/** Stand der Bewertungen. */
export const NORIS_BEWERTUNGEN_STAND = "09.12.2026";

/**
 * Seite Top-Girokonto der Norisbank, gelesen 09.12.2026 in Elias' Chrome: „Mit dem Personalausweis bequem online in rund 5 Minuten per Video legitimieren.“
 * Belegt ist damit die Legitimation, nicht die ganze Eröffnung; „beliebtestes Girokonto bei finanzmuslim-Lesern“ ist nicht belegt und steht nirgends (SEO118-09).
 */
export const NORIS_LEGITIMATION = { minuten: "5", quelle: "https://www.norisbank.de/girokonto/privatkunden/top-girokonto.html" } as const;
