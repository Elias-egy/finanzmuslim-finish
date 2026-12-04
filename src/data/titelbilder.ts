/**
 * Titelbilder der Beiträge (SEO104, Helfer bilder; Elias SEO103-01 „F-Bild überall außer Zweier, Dreier, Alternativen, Erfahrung“, SEO103-04 „immer ein Querformat-Bild“,
 * SEO103-10 Dreier und Muster). Je Beitrag EIN Bild, 1434 x 858 (5:3, wie das Bild im Kopf bei Base44), Datei unter public/bilder/blog/<beitrag>/titelbild.jpg, gebaut mit
 * titelbilder_v5.py (Vorbilder-Ordner der Sitzung SEO103 Nacht). Das Teilen-Bild (og:image und twitter:image) ist dieselbe Datei.
 * Das F-Bild im Kopf ist die Vektor-Illustration (Base44Titelbild); als Teilen-Bild liegt es einmal als JPG vor.
 * Hinweis Erfahrung Trade Republic: Die Gesichter sind Fotos von der Startseite von Trade Republic (fremde Gesichter), bis Elias' eigene App-Bilder da sind (ENDSYSTEM B8).
 */
export const TITELBILD_BREITE = 1434;
export const TITELBILD_HOEHE = 858;

export type TitelbildDatei = { src: string; alt: string; breite: number; hoehe: number };

const bild = (src: string, alt: string): TitelbildDatei => ({ src, alt, breite: TITELBILD_BREITE, hoehe: TITELBILD_HOEHE });

/** Teilen-Bild der Beiträge mit F-Bild im Kopf (Bestenlisten, Guide, Erklärer, Depotübertrag). */
export const TITELBILD_F_JPG = "/bilder/blog/titelbild-f-bild.jpg";

export const TITELBILD = {
  erfahrungTradeRepublic: bild(
    "/bilder/blog/trade-republic-halal/titelbild.jpg",
    "Trade Republic: das Logo in der Mitte, rundherum vier Fotos von der Startseite des Anbieters",
  ),
  dreierScalable: bild(
    "/bilder/blog/scalable-capital-vs-trade-republic/titelbild.jpg",
    "Die Startseiten von S Broker (Nr. 1), Scalable Capital (Nr. 6) und Trade Republic (Nr. 11) nebeneinander in einem Bild",
  ),
  alternativeTradeRepublic: bild(
    "/bilder/blog/trade-republic-alternative/titelbild.jpg",
    "Trade Republic groß, darunter Alternativen mit den Logos von S Broker, Smartbroker+, flatex und Traders Place",
  ),
  alternativeN26: bild(
    "/bilder/blog/n26-alternative/titelbild.jpg",
    "N26 groß, darunter Alternativen mit den Logos von KT Bank, Norisbank, BBBank und Consorsbank",
  ),
  alternativeRevolut: bild(
    "/bilder/blog/revolut-alternative/titelbild.jpg",
    "Revolut groß, darunter Alternativen mit den Logos von KT Bank, Norisbank, BBBank und Consorsbank",
  ),
  alternativeSparkasse: bild(
    "/bilder/blog/sparkasse-alternative/titelbild.jpg",
    "Sparkasse groß, darunter Alternativen mit den Logos von KT Bank, Norisbank, BBBank und Consorsbank",
  ),
  alternativeKtBank: bild(
    "/bilder/blog/kt-bank-alternative/titelbild.jpg",
    "KT Bank groß, darunter Alternativen mit den Logos von Norisbank, BBBank, Consorsbank und Trade Republic",
  ),
  /** Für den Beitrag KT Bank vs Norisbank (entsteht in einem anderen Arbeitsbaum, die Hauptsitzung verbindet ihn). */
  versusKtNorisbank: bild("/bilder/blog/kt-bank-vs-norisbank/titelbild.jpg", "KT Bank und Norisbank nebeneinander mit ihren Startseiten, in der Mitte vs"),
} as const;
