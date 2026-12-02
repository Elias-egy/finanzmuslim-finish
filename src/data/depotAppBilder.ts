/**
 * App-Bilder je Broker im Blogteil des Depot-Vergleichs, wie Finanzfluss zwei Bilder unter jedem Broker zeigt.
 * Seit SEO78 (08.11.2026): offizielle App-Bilder der Anbieter aus dem App Store (Apple-Schnittstelle
 * itunes.apple.com/lookup, screenshotUrls), weil Elias bei Smartbroker+ und flatex kein Konto hat (CV23S, Vault
 * raw/2026-11-08-elias-cv23s-*.md). Keine Bilder zu Krypto, Zinsen oder Kredit. Kommen Elias' eigene Bilder (Beträge
 * geschwärzt), ersetzen sie diese hier. Dateien in public/vergleich/depot-app/, Herkunft in docs/LOGOS.md.
 * Fehlt ein Eintrag, steht live nichts, in der Vorschau ein markierter Platz.
 */
/** `breite` und `hoehe` sind die Pixelmaße der Datei (SEO92), nur als Seitenverhältnis für width und height am Bild. */
export type AppBild = { src: string; alt: string; text: string; breite: number; hoehe: number };

/** Quelle unter den Bildern (Zitat braucht die Quelle). */
export const APP_BILD_QUELLE = "App Store";

/** Seit SEO79: In-App-Bilder von Elias (Vault raw/2026-11-08-elias-seo79-ordner-apps-zeigen-tabs-schliessen.md), Statusleiste ab, Kontostand unkenntlich. */
export const EIGENE_APP_BILDER = new Set(["traders-place", "scalable"]);

export const DEPOT_APP_BILDER: Record<string, AppBild[]> = {
  /** VG22-04 (Elias 02.12.2026: „Bei S Broker auf jeden Fall ein paar Screenshots“): App-Store-Bilder 3 und 4 der S Broker App (Id 6448530718),
      Bilder mit Personen bewusst nicht. */
  sbroker: [
    { src: "/vergleich/depot-app/sbroker-1.webp", alt: "S Broker App: Kaufen eines Fonds mit Stückzahl und Betrag", text: "Kaufen in drei Klicks", breite: 1080, hoehe: 2347 },
    { src: "/vergleich/depot-app/sbroker-2.webp", alt: "S Broker App: Startseite mit Watchlist aus ETFs und Fonds", text: "Startseite mit Watchlist", breite: 1080, hoehe: 2347 },
  ],
  smartbroker: [
    { src: "/vergleich/depot-app/smartbroker-1.webp", alt: "Smartbroker+ App: Depot-Übersicht", text: "Depot-Übersicht in der App", breite: 1080, hoehe: 2346 },
    { src: "/vergleich/depot-app/smartbroker-2.webp", alt: "Smartbroker+ App: ETF-Seite mit Sparplan und Kaufen", text: "ETF-Seite mit Sparplan und Kaufen", breite: 1080, hoehe: 2346 },
  ],
  flatex: [
    { src: "/vergleich/depot-app/flatex-1.webp", alt: "flatex App: Wertpapier mit Kaufen und Sparplan anlegen", text: "Wertpapier mit Kaufen und Sparplan", breite: 1080, hoehe: 2341 },
    { src: "/vergleich/depot-app/flatex-2.webp", alt: "flatex App: Depot-Übersicht", text: "Depot-Übersicht in der App", breite: 1080, hoehe: 2341 },
  ],
  "traders-place": [
    { src: "/vergleich/depot-app/traders-place-1.webp", alt: "Traders Place App: Portfolio-Übersicht", text: "Portfolio-Übersicht in der App", breite: 1080, hoehe: 2207 },
    { src: "/vergleich/depot-app/traders-place-2.webp", alt: "Traders Place App: Suche nach einem Halal-ETF", text: "Suche nach einem Halal-ETF", breite: 1080, hoehe: 2207 },
  ],
  /** Seit SEO83: App-Store-Bilder 1 und 2 (Id 566325832); Bild 3 (Hebel und Short) und 4 (Karte) bewusst nicht. */
  trading212: [
    { src: "/vergleich/depot-app/trading212-1.webp", alt: "Trading 212 App: Depot-Übersicht mit Watchlist", text: "Depot-Übersicht in der App", breite: 1080, hoehe: 2341 },
    { src: "/vergleich/depot-app/trading212-2.webp", alt: "Trading 212 App: Aktienseite mit Kursverlauf", text: "Aktienseite mit Kursverlauf", breite: 1080, hoehe: 2341 },
  ],
  scalable: [
    { src: "/vergleich/depot-app/scalable-1.webp", alt: "Scalable Capital App: Sukuk-ETF mit Kaufen und Sparplan", text: "ETF-Seite mit Kaufen und Sparplan", breite: 1080, hoehe: 2207 },
    { src: "/vergleich/depot-app/scalable-2.webp", alt: "Scalable Capital App: Broker-Übersicht", text: "Broker-Übersicht in der App", breite: 1080, hoehe: 2207 },
  ],
};

/** Für diese Häuser kommen Bilder von Elias; nur dort zeigt die Vorschau einen Platz. */
export const APP_BILDER_ERWARTET = new Set(["traders-place", "smartbroker", "scalable", "flatex"]);
