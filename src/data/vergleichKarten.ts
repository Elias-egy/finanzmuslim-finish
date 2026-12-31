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
  /** Die ersten drei der deutschen Rangfolge. */
  logos: readonly KartenLogo[];
  /**
   * SN3 (Prüfer SN2, /at/vergleiche ohne Logos): die ersten drei der Länderliste, gerechnet wie auf der Länderseite (`rangfolge` mit `land`,
   * `partnerAktiv` und `reife`, siehe `VergleichsSeite.tsx`). Fehlt ein Land, zeigt die Karte dort keine Logos. Geprüft in `vergleichKarten.test.ts`.
   */
  logosLand?: Partial<Record<"at" | "ch", readonly KartenLogo[]>>;
  /** Satz im Land, wo er anders lautet (Österreich: Suchwort aus SEO117 Runde 8 vorn; Schweiz: ohne „Dispo“). Seit SN4c-01 nicht mehr sichtbar, nur im Linktext der Karte auf der Länderübersicht. */
  zeileLand?: Partial<Record<"at" | "ch", string>>;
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
    logosLand: {
      at: [
        { name: "Smartbroker+", domain: "smartbrokerplus.de" },
        { name: "Scalable Capital", domain: "scalable.capital" },
        { name: "Traders Place", domain: "tradersplace.de" },
      ],
      ch: [
        { name: "flatex", domain: "flatex.de" },
        { name: "DEGIRO", domain: "degiro.ch" },
      ],
    },
    /* SEO117 Runde 8: „broker vergleich österreich“ (Semrush AT 590). */
    zeileLand: { at: "Broker-Vergleich für Österreich." },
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
    logosLand: {
      at: [
        { name: "DKB", domain: "dkb.de" },
        { name: "N26", domain: "n26.com" },
        { name: "Trade Republic", domain: "traderepublic.com" },
      ],
      ch: [
        { name: "N26", domain: "n26.com" },
        { name: "neon", domain: "neon-free.ch" },
        { name: "Yuh", domain: "yuh.com" },
      ],
    },
    /* „girokonto österreich“ (Semrush AT 140); in Österreich heißt Dispo Überziehung (DACH1 S-9), in der Schweiz ohne „Dispo“ (VG26). */
    zeileLand: { at: "Girokonto ohne Zinsen und Überziehung.", ch: "Ein Konto ohne Zinsen und ohne Überziehung." },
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
    logosLand: {
      at: [
        { name: "Scalable Capital", domain: "scalable.capital" },
        { name: "flatex", domain: "flatex.de" },
        { name: "Smartbroker+", domain: "smartbrokerplus.de" },
      ],
    },
    /* „gold kaufen österreich“ (Semrush AT 2.900); in Österreich zählt nur Gold (DACH1 S-8). */
    zeileLand: { at: "Gold kaufen in Österreich." },
  },
  {
    id: "geschaeftskonto",
    /* SN4g-04 (Elias 25.12.2026: „Warum heißt Geschäftskonto … nicht Halal Geschäftskonto?“): einheitlich mit Halal Depot und Halal Girokonto.
       Suchdaten entscheiden es nicht: „halal geschäftskonto“ hat bei Ahrefs keine Zeile (02.12.), das Suchwort „Geschäftskonto Vergleich“
       steht über `ankerZusatz` im Linktext. Edelmetalle bleibt „kaufen“: Gold und Silber sind selbst erlaubt, verglichen wird der Kauf. */
    titel: "Halal Geschäfts\u00ADkonto",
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
    logosLand: {
      at: [
        { name: "Smartbroker+", domain: "smartbrokerplus.de" },
        { name: "Traders Place", domain: "tradersplace.de" },
        { name: "Scalable Capital", domain: "scalable.capital" },
      ],
    },
    /* „etf sparplan österreich“ (Semrush AT 170). */
    zeileLand: { at: "ETF-Sparplan in Österreich." },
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
    logosLand: {
      at: [
        { name: "Finst", domain: "finst.com" },
        { name: "Bitvavo", domain: "bitvavo.com" },
      ],
    },
  },
];

/** Die vier Karten im ersten Schirm der Startseite (Elias SN1: „mindestens Depot, Girokonto, Edelmetalle, Geschäftskonto“). */
export const START_KARTEN = VERGLEICH_KARTEN.slice(0, 4);
