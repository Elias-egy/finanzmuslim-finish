/**
 * Die Vergleichskarten der Startseite und der Übersicht /vergleiche (SN2, Elias 22.12.2026,
 * raw/2026-12-22-elias-sn2-01-startseite-urteil-too-much-titel-top3-beige.md im Vault).
 *
 * - Titel kurz, darunter ein Satz in Elias' Worten („Investiere in islamkonforme Anlagen“, „ein Konto ohne Zinsen und Dispo“,
 *   „Der Halal Start für Selbstständige“).
 * - Logos ohne Namen („Dass die Logos da sind, aber ohne diese ganzen Namen“), immer die ersten drei der Rangfolge
 *   („Außerdem die Logos von immer von den Top 3“). `vergleichKarten.test.ts` prüft sie gegen `rangfolge()`.
 * - Reihenfolge wie auf der Startseite (Regelbuch startseite-und-navigation, 25.11.: Depot, Girokonto, Edelmetalle, Geschäft,
 *   ETF-Sparplan, Krypto).
 * - `ankerZusatz` hält das Zielwort der Zielseite im Linktext für Suchmaschinen (Linkplan SEO106), sichtbar bleibt der kurze Titel.
 */
export type KartenLogo = { name: string; domain: string };

export type VergleichKarteDaten = {
  id: "depot" | "girokonto" | "edelmetalle" | "geschaeftskonto" | "etf-sparplan" | "krypto";
  titel: string;
  zeile: string;
  to: string;
  ankerZusatz?: string;
  /** Die ersten drei der deutschen Rangfolge. Länderübersichten zeigen die Karte ohne Logos. */
  logos: readonly KartenLogo[];
};

export const VERGLEICH_KARTEN: readonly VergleichKarteDaten[] = [
  {
    id: "depot",
    titel: "Halal Depot",
    zeile: "Investiere in islamkonforme Anlagen.",
    to: "/vergleich/depot",
    ankerZusatz: "Vergleich",
    logos: [
      { name: "S Broker", domain: "sbroker.de" },
      { name: "flatex", domain: "flatex.de" },
      { name: "Smartbroker+", domain: "smartbrokerplus.de" },
    ],
  },
  {
    id: "girokonto",
    titel: "Halal Girokonto",
    zeile: "Ein Konto ohne Zinsen und Dispo.",
    to: "/vergleich/girokonto",
    ankerZusatz: "Vergleich",
    logos: [
      { name: "norisbank", domain: "norisbank.de" },
      { name: "BBBank", domain: "bbbank.de" },
      { name: "Consorsbank", domain: "consorsbank.de" },
    ],
  },
  {
    id: "edelmetalle",
    titel: "Edelmetalle kaufen",
    zeile: "Gold und Silber online, physisch hinterlegt.",
    to: "/vergleich/edelmetalle",
    ankerZusatz: "im Depot",
    logos: [
      { name: "S Broker", domain: "sbroker.de" },
      { name: "Smartbroker+", domain: "smartbrokerplus.de" },
      { name: "Scalable Capital", domain: "scalable.capital" },
    ],
  },
  {
    id: "geschaeftskonto",
    titel: "Geschäfts\u00ADkonto",
    zeile: "Der Halal-Start für Selbstständige.",
    to: "/vergleich/geschaeftskonto",
    ankerZusatz: "Vergleich",
    logos: [
      { name: "Vivid", domain: "vivid.money" },
      { name: "N26", domain: "n26.com" },
      { name: "FYRST", domain: "fyrst.de" },
    ],
  },
  {
    id: "etf-sparplan",
    titel: "ETF Sparplan",
    zeile: "Jeden Monat automatisch in Halal-ETFs.",
    to: "/vergleich/etf-sparplan",
    ankerZusatz: "Vergleich",
    logos: [
      { name: "S Broker", domain: "sbroker.de" },
      { name: "flatex", domain: "flatex.de" },
      { name: "Smartbroker+", domain: "smartbrokerplus.de" },
    ],
  },
  {
    id: "krypto",
    titel: "Krypto-Börsen",
    zeile: "Echte Coins kaufen, ohne Zinsen.",
    to: "/vergleich/krypto",
    ankerZusatz: "im Vergleich",
    logos: [
      { name: "Finst", domain: "finst.com" },
      { name: "Bitvavo", domain: "bitvavo.com" },
      { name: "Kraken", domain: "kraken.com" },
    ],
  },
];

/** Die vier Karten im ersten Schirm der Startseite (Elias SN1: „mindestens Depot, Girokonto, Edelmetalle, Geschäftskonto“). */
export const START_KARTEN = VERGLEICH_KARTEN.slice(0, 4);
