/**
 * Zusätzliche Werte je Depot für die Note im Deutschland-Vergleich (Elias, 08.12.2026, SEO115-16: Die Reihenfolge folgt genau den Gewichten
 * seines Methodik-Rechners, Vault data/seo/seo115/rechner/elias-einstellungen-2026-12-08.json). Die Zahlen sind aus dem Rechner übernommen
 * (Stand der Daten 07.12.2026) und stehen hier, damit jeder Wert mit seinem Beleg nachrechenbar ist.
 *
 * - `order`: feste Gebühr je Order in Euro, ohne Prozentanteil und ohne Mindestgebühr (die kommt aus dem Wortlaut `werte.orderkosten`).
 *   `orderKlein`: feste Gebühr bei kleinen Orders (zum Beispiel „1 € unter 500 €“). null: nicht belegt, dann zählen die Punkte aus `finanzPunkte`.
 * - `handelsplaetze`, `kundenservice`, `sitz`: Wert, Anteil der möglichen Punkte (0 bis 1, null = nicht belegt, zählt 0 Punkte) und, wo es eine
 *   eigene Quelle gibt, diese. Ohne eigene Quelle und ohne Eintrag in `ANBIETER_BELEGE` zählen Handelsplätze und Kundenservice 0 Punkte und die Quelle-Spalte zeigt „kein Beleg, zählt 0 Punkte“
 *   (Elias, 08.12.2026, SEO116-05: Anbieter-Seiten; Prüfung SEO116 M2); der Wert hier gilt dann nicht.
 *
 * Die Rechnung steht in `src/lib/depotMethodik.ts`, der Test `src/lib/depotMethodik.test.ts` hält sie gegen die Rechner-Tabelle.
 */
export type PunktWert = { wert: string; anteil: number | null; quelle?: string };

/**
 * Wert von einer Seite des Anbieters selbst (Elias, 08.12.2026, SEO116-05: Handelsplätze und Service „Anbieter-Seiten“). Steht für ein Depot und ein Merkmal ein
 * Eintrag in `ANBIETER_BELEGE` (`src/data/anbieterBelege.ts`, erzeugt aus der Beleg-Tabelle mit `scripts/anbieter-belege-uebernehmen.mjs`), gilt er statt des Werts
 * unten und die Quelle-Spalte zeigt Adresse und Stand. `anteil` wie bei `PunktWert` (0 bis 1, null = nicht belegt).
 */
/** `wertAt` und `anteilAt` (nur beim Sitz): was in den Österreich-Listen gilt, wenn der Sitz der depotführenden Bank in Österreich liegt (dort zählt Deutschland oder Österreich). */
export type AnbieterBeleg = { wert: string; anteil: number | null; url: string; stand: string; zitat?: string; wertAt?: string; anteilAt?: number };
export type AnbieterBelegeJeDepot = Partial<Record<"handelsplaetze" | "kundenservice" | "sitz", AnbieterBeleg>>;

export type DepotZusatz = {
  order: number | null;
  orderKlein: number | null;
  handelsplaetze: PunktWert;
  kundenservice: PunktWert;
  sitz: PunktWert;
};

export const ZUSATZ_QUELLE = {
  text: "Depot-Vergleich von Finanzfluss",
  url: "https://www.finanzfluss.de/vergleich/depot/",
  stand: "07.12.2026",
};

export const DEPOT_ZUSATZ: Readonly<Record<string, DepotZusatz>> = {
  "1822direkt-aktiv-depot": {
    order: 4.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 12, Europa 21, USA 5, Sonstige 19", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank Frankfurter Sparkasse", anteil: 1 },
  },
  "bbbank-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 19, USA 2, Sonstige 15", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail (Nachricht im E-Postfach)", anteil: 0.8, quelle: "bbbank.de/services/kontakt/bbbank-kontakt.html, geprüft 07.12.2026" },
    sitz: { wert: "ja, depotführende Bank BBBank eG", anteil: 1 },
  },
  "bbbank-depot-neo": {
    order: 0.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 19, USA 2, Sonstige 15", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail (Nachricht im E-Postfach)", anteil: 0.8, quelle: "bbbank.de/services/kontakt/bbbank-kontakt.html, geprüft 07.12.2026" },
    sitz: { wert: "ja, depotführende Bank BBBank eG", anteil: 1 },
  },
  "bison-broker": {
    order: 1.99, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Chat", anteil: 0.2 },
    sitz: { wert: "ja, depotführende Bank Sutor Bank", anteil: 1 },
  },
  "bitpanda-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "keine Angabe zum Sitz (Bitpanda Financial Services GmbH)", anteil: null },
  },
  "bunq-stocks": {
    order: null, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 0, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Chat", anteil: 0.2 },
    sitz: { wert: "keine Angabe zum Sitz", anteil: null },
  },
  "bux-basic": {
    order: 0.99, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 2, Europa 5, USA 4, Sonstige 0", anteil: 1 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "bux-plus": {
    order: 1.99, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 2, Europa 5, USA 4, Sonstige 0", anteil: 1 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "bux-prime": {
    order: 0.99, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 5, USA 4, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "captrader-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 6, Europa 27, USA 55, Sonstige 27", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "keine Angabe zum Sitz (Interactive Brokers)", anteil: null },
  },
  "comdirect-depot": {
    order: 3.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 13, Europa 10, USA 3, Sonstige 3", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Commerzbank AG", anteil: 1 },
  },
  "comdirect-pure-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Commerzbank AG", anteil: 1 },
  },
  "commerzbank-direktdepot": {
    order: 4.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 25, USA 7, Sonstige 11", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Commerzbank AG", anteil: 1 },
  },
  "commerzbank-klassikdepot": {
    order: 4.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 25, USA 7, Sonstige 11", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Commerzbank AG", anteil: 1 },
  },
  "commerzbank-premiumdepot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 25, USA 7, Sonstige 11", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Commerzbank AG", anteil: 1 },
  },
  "consorsbank-depot": {
    order: 4.95, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 14, Europa 15, USA 5, Sonstige 6", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "nein, depotführende Bank BNP Paribas S.A. (Frankreich)", anteil: 0 },
  },
  "degiro-depot": {
    order: 2, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 4, Europa 22, USA 9, Sonstige 8", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank flatexDEGIRO Bank SE", anteil: 1 },
  },
  "dkb-depot": {
    order: 10, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 12, Europa 19, USA 3, Sonstige 12", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Deutsche Kreditbank AG", anteil: 1 },
  },
  "fidelity-fondsdepot": {
    order: 2, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank FIL Fondsbank GmbH", anteil: 1 },
  },
  "finanzen-net-zero-depot": {
    order: 0, orderKlein: 1,
    handelsplaetze: { wert: "Deutschland 3, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "finvesto-depot": {
    order: 1.99, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 0, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank FNZ", anteil: 1 },
  },
  "finvesto-depot-basis": {
    order: 1.99, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 0, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank FNZ", anteil: 1 },
  },
  "finvesto-wertpapierdepot": {
    order: 5.95, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 11, Europa 0, USA 1, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank FNZ", anteil: 1 },
  },
  "flatex-depot": {
    order: 5.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 13, Europa 8, USA 4, Sonstige 2", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank flatexDEGIRO Bank SE", anteil: 1 },
  },
  "fnz-flex-basic": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank FNZ Bank SE", anteil: 1 },
  },
  "fnz-flex-premium": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank FNZ Bank SE", anteil: 1 },
  },
  "fnz-flex-select": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank FNZ Bank SE", anteil: 1 },
  },
  "fnz-flex-standard": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank FNZ Bank SE", anteil: 1 },
  },
  "fnz-wertpapierdepot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 1, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank FNZ Bank SE", anteil: 1 },
  },
  "geno-broker-genobasis-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 1, USA 3, Sonstige 0", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank GENO Broker GmbH", anteil: 1 },
  },
  "geno-broker-genoprofi": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 1, USA 3, Sonstige 0", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank GENO Broker GmbH", anteil: 1 },
  },
  "geno-broker-meindepot-neo": {
    order: 0.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 0, USA 3, Sonstige 0", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank GENO Broker GmbH", anteil: 1 },
  },
  "gls-bank-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 11, Europa 27, USA 2, Sonstige 14", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank DZ BANK AG", anteil: 1 },
  },
  "hypovereinsbank-hvb-depot": {
    order: 3.5, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 19, USA 2, Sonstige 3", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank UniCredit Bank GmbH", anteil: 1 },
  },
  "hypovereinsbank-smartdepot": {
    order: 3.5, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 19, USA 2, Sonstige 3", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank UniCredit Bank GmbH", anteil: 1 },
  },
  "ing-direkt-depot": {
    order: 4.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 12, Europa 0, USA 2, Sonstige 2", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank ING-DiBa AG", anteil: 1 },
  },
  "interactive-brokers-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 58, USA 46, Sonstige 38", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "keine Angabe zum Sitz (Interactive Brokers)", anteil: null },
  },
  "joe-broker-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "justtrade-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 4, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail", anteil: 0.4 },
    sitz: { wert: "ja, depotführende Bank Sutor Bank", anteil: 1 },
  },
  "lynx-depot": {
    order: 0.01, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 14, Europa 47, USA 61, Sonstige 41", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "keine Angabe zum Sitz (Interactive Brokers)", anteil: null },
  },
  "lynx-margin-konto": {
    order: 2, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 14, Europa 47, USA 61, Sonstige 41", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "keine Angabe zum Sitz (Interactive Brokers)", anteil: null },
  },
  "maxblue-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 10, Europa 3, USA 3, Sonstige 3", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank Deutsche Bank", anteil: 1 },
  },
  "maxblue-wertpapier-sparplan": {
    order: null, orderKlein: null,
    handelsplaetze: { wert: "Deutschland, Europa, USA, Sonstige (nur Regionen, keine Zahl)", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "ja, depotführende Bank Deutsche Bank", anteil: 1 },
  },
  "mintos-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "keine Angabe", anteil: null },
    sitz: { wert: "keine Angabe zum Sitz", anteil: null },
  },
  "n26-standard-depot": {
    order: 0.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 2, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Chat", anteil: 0.2 },
    sitz: { wert: "ja, depotführende Bank Upvest Securities GmbH", anteil: 1 },
  },
  "pax-bank-klassisches-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 13, Europa 22, USA 3, Sonstige 11", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Pax Bank", anteil: 1 },
  },
  "pax-bank-online-brokerage": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 13, Europa 22, USA 3, Sonstige 11", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Pax Bank", anteil: 1 },
  },
  "revolut-metal-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Revolut Securities Europe UAB (Litauen)", anteil: 0 },
  },
  "revolut-plus-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Revolut Securities Europe UAB (Litauen)", anteil: 0 },
  },
  "revolut-premium-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Revolut Securities Europe UAB (Litauen)", anteil: 0 },
  },
  "revolut-standard": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Revolut Securities Europe UAB (Litauen)", anteil: 0 },
  },
  "revolut-ultra-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Revolut Securities Europe UAB (Litauen)", anteil: 0 },
  },
  "s-broker-direkt-depot": {
    order: 0.95, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 13, Europa 17, USA 2, Sonstige 10", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank S Broker AG & Co. KG", anteil: 1 },
  },
  "s-neo": {
    order: null, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 0, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Chat", anteil: 0.2 },
    sitz: { wert: "keine Angabe zum Sitz", anteil: null },
  },
  "santander-wertpapierdepot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8 },
    sitz: { wert: "keine Angabe zum Sitz (Openbank Deutschland)", anteil: null },
  },
  "scalable-capital-free-broker": {
    order: 0.99, orderKlein: 0.99,
    handelsplaetze: { wert: "Deutschland 3, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Scalable Capital Bank GmbH", anteil: 1 },
  },
  "scalable-capital-prime-plus-broker": {
    order: 0, orderKlein: 0.99,
    handelsplaetze: { wert: "Deutschland 3, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Scalable Capital Bank GmbH", anteil: 1 },
  },
  "smartbroker-plus-depot": {
    order: 0, orderKlein: 1,
    handelsplaetze: { wert: "Deutschland 13, Europa 13, USA 2, Sonstige 2", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "targobank-direkt-depot": {
    order: 4.9, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 4, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Targobank", anteil: 1 },
  },
  "targobank-klassik-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 4, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Targobank", anteil: 1 },
  },
  "targobank-plus-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 4, Europa 0, USA 0, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Targobank", anteil: 1 },
  },
  "trade-republic-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 4, Europa 12, USA 2, Sonstige 3", anteil: 1 },
    kundenservice: { wert: "Telefon, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Trade Republic Bank GmbH", anteil: 1 },
  },
  "tradegate-direct-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "nur Deutschland, Börse Tradegate BSX (AGB Anhang 1)", anteil: 0.5, quelle: "AGB Anhang 1 der Tradegate AG, geprüft 08.12.2026" },
    kundenservice: { wert: "E-Mail", anteil: 0.4, quelle: "Anbieter-Dokumente von tradegate.direct, geprüft 08.12.2026" },
    sitz: { wert: "ja, Tradegate AG ist eine Vollbank in Berlin, Entschädigungseinrichtung deutscher Banken bis 100.000 € je Einleger", anteil: 1, quelle: "Infobogen Einlagensicherung der Tradegate AG, Stand 08/2024" },
  },
  "traders-place-depot": {
    order: 0, orderKlein: 0.95,
    handelsplaetze: { wert: "Deutschland 13, Europa 15, USA 3, Sonstige 7", anteil: 1 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank Baader Bank AG", anteil: 1 },
  },
  "trading-212-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 2, Europa 9, USA 2, Sonstige 3", anteil: 1 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Trading 212 EU GmbH", anteil: 1, quelle: "Trading 212 EU GmbH, Deutschland, BaFin" },
  },
  "vivid-plus-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 4, USA 1, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Vivid Money B.V. (Niederlande)", anteil: 0 },
  },
  "vivid-prime-depot": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 4, USA 1, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "nein, depotführende Bank Vivid Money B.V. (Niederlande)", anteil: 0 },
  },
  "vivid-standard": {
    order: 1, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 4, USA 1, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "E-Mail, Chat", anteil: 0.6 },
    sitz: { wert: "ja, depotführende Bank Solaris Bank", anteil: 1 },
  },
  "willbe-depot": {
    order: 2, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 0, Europa 0, USA 0, Sonstige 0", anteil: 0 },
    kundenservice: { wert: "E-Mail", anteil: 0.4 },
    sitz: { wert: "nein, depotführende Bank Liechtensteinische Landesbank AG (Liechtenstein)", anteil: 0 },
  },
  "xtb-depot": {
    order: 0, orderKlein: null,
    handelsplaetze: { wert: "Deutschland 1, Europa 2, USA 2, Sonstige 0", anteil: 0.5 },
    kundenservice: { wert: "Telefon, E-Mail, Chat", anteil: 1 },
    sitz: { wert: "ja, depotführende Bank J.P. Morgan SE", anteil: 1 },
  },
};
