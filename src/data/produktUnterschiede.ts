/**
 * Was ein Produkt von den anderen Produkten desselben Hauses unterscheidet. Elias, 12.10.2026: „wenn wir
 * zweimal den gleichen Anbieter haben, dann muss es doch so Sachen geben. Wie jetzt bei Scalable.“
 *
 * Je Produkt ein Satz, was man gegenüber dem anderen Produkt bekommt oder zahlt, nur aus dem Beleg des
 * Anbieters. Zinsen und Kredit sind nie ein Vorteil, ein Urteil zu halal oder haram steht hier nicht.
 * Auch Versicherungen sind nie ein Vorteil (Elias' Auftrag V3, 13.10.2026).
 * Ohne Beleg kein Eintrag: Das Produkt bleibt ohne Satz. Fundstellen mit Zitat je Satz:
 * Vault `data/vervollstaendigung/fundstellen/M-unterschiede-*.md`.
 */
/** Je Vergleich eine eigene Liste: Dieselbe Kennung gibt es als Depot und als Girokonto (`revolut-standard`, `vivid-standard`). */
export type UnterschiedKategorie = "depot" | "girokonto" | "krypto" | "geschaeftskonto";

export type ProduktUnterschied = {
  /** Die Frage, die der Kasten beantwortet, z. B. „Depot oder Pure Depot“. */
  titel: string;
  satz: string;
  /** Beleg des Anbieters: Datei unter `~/rebrand/data/vergleiche/belege/` oder Adresse, mit Stand. */
  beleg: string;
};

/**
 * Produkte eines Hauses mit mehreren Produkten, die bewusst ohne Satz bleiben, mit dem Grund: Der Beleg fehlt
 * oder widerspricht der Zelle. Der Test verlangt für Girokonto und Krypto je Produkt einen Satz oder einen Eintrag hier.
 */
export const OHNE_UNTERSCHIED: Record<UnterschiedKategorie, Record<string, string>> = {
  depot: {},
  girokonto: {
    "vivid-prime":
      "Die Zelle nennt 7,90 € im Monat, die Gebührentabelle 9,90 € (7,90 € nur im Paket für 12 Monate): vivid/98-kontopreis-2026-09-27-gebuehren.txt Z. 11, 21-23, vivid/97-kontopreis-2026-09-27-prime.txt Z. 35",
  },
  krypto: {},
  geschaeftskonto: {},
};

export const PRODUKT_UNTERSCHIEDE: Record<UnterschiedKategorie, Record<string, ProduktUnterschied>> = {
  depot: {
    "comdirect-depot": {
      titel: "Depot oder Pure Depot",
      satz: "Eine Order kostet regulär 4,90 € plus 0,25 %, ein Sparplan 1,50 % der Rate. Dafür handelst du an vielen Börsen und außerbörslich, mit dem vollen Angebot an Wertpapieren.",
      beleg: "comdirect/99-i2-plv-2026-10-06.txt Z. 570-581 (Preisverzeichnis ab 15.07.2026), comdirect/99-i2-pure-depot-vergleich-chrome-2026-10-06.txt Z. 6-8",
    },
    "comdirect-pure-depot": {
      titel: "Depot oder Pure Depot",
      satz: "Eine Order kostet 1 €, Sparpläne laufen ohne Orderentgelt. Dafür handelst du nur über gettex und ohne das volle Angebot an Wertpapieren.",
      beleg: "comdirect/99-i2-plv-2026-10-06.txt Z. 785-789, comdirect/99-i2-pure-depot-vergleich-chrome-2026-10-06.txt Z. 6-8",
    },
    "finvesto-depot": {
      titel: "Depot oder Depot Basis",
      satz: "Kostet 11,50 € im Quartal und fasst bis zu 99 Positionen. Das Depot Basis kostet 6 € im Quartal und fasst eine.",
      beleg: "finvesto/99-i3-plv-depot-2026-10-07.txt Z. 22-38 (Abruf 07.10.2026)",
    },
    "finvesto-depot-basis": {
      titel: "Depot oder Depot Basis",
      satz: "Kostet 6 € im Quartal und fasst genau eine Position, also einen Fonds oder ETF. Mit der zweiten wechselst du automatisch ins Depot für 11,50 € im Quartal, zurück geht es nicht.",
      beleg: "finvesto/99-i3-plv-depot-2026-10-07.txt Z. 27-47, finvesto/99-i3-depot-2026-10-07.txt Z. 152-155",
    },
    "scalable-capital-free-broker": {
      titel: "Free Broker oder Prime+ Broker",
      satz: "Du zahlst je Order statt im Monat: ab 0,99 €, Sparpläne sind gebührenfrei. Preisalarme und Portfolioanalyse sind begrenzt, die Vollversion hat Prime+.",
      beleg: "scalable/99-i2-trading-2026-10-06.txt Z. 105-106, 133-138, 323-329 (Seite de.scalable.capital/trading, 06.10.2026)",
    },
  },
  girokonto: {
    // Girokonto (Fundstellen: M-unterschiede-girokonto-a.md, -b.md, -c.md; jedes Zitat am 13.10.2026 an der Zeile nachgelesen)
    "bbbank-bettersmart": {
      titel: "BetterSmart oder Girokonto",
      satz: "Kostet 4,95 € im Monat, ab 1.000 € Geldeingang und mit e-Postfach 0 €. Die Visa DirectCard kostet 0 € im Jahr, beim Girokonto 19,95 €; die digitale girocard ist kostenlos, die Plastikkarte kostet 14,95 € im Jahr.",
      beleg: "bbbank/95-kontopreis-2026-09-27.txt Z. 579-584, 683-684, 120-121 (Entgeltinformation, Stand Juli 2026), bbbank/92-plv-gesamt-2026-09-26.txt Z. 929, 933",
    },
    "bbbank-girokonto": {
      titel: "BetterSmart oder Girokonto",
      satz: "Kostet 2,95 € im Monat. Die Visa DirectCard kostet 19,95 € im Jahr, beim BetterSmart 0 €.",
      beleg: "bbbank/95-kontopreis-2026-09-27.txt Z. 24-25, 120-121, 683-684 (Entgeltinformation, Stand Juli 2026)",
    },
    "bunq-free": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 0 € im Monat und hat 3 Konten. Eine Mastercard gibt es nicht, jede Abhebung kostet 2,99 €.",
      beleg: "bunq/96-kontopreis-2026-09-27-preise.txt Z. 9-12, 200-206 (Preisübersicht 22.09.2026), bunq/95-kontopreis-2026-09-27.txt Z. 92-94, 123-124",
    },
    "bunq-core": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 3,99 € im Monat, mit 5 Konten und einer Mastercard. Die ersten 5 Abhebungen im Monat kosten je 0,99 €, danach 2,99 €.",
      beleg: "bunq/96-kontopreis-2026-09-27-preise.txt Z. 9-12 (Preisübersicht 22.09.2026), bunq/95-kontopreis-2026-09-27.txt Z. 96-98, 120-121",
    },
    "bunq-pro": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 9,99 € im Monat, mit 25 Konten und bis zu 3 Karten. Die ersten 6 Abhebungen im Monat sind kostenlos.",
      beleg: "bunq/96-kontopreis-2026-09-27-preise.txt Z. 9-12, 200-206, 332-339 (Preisübersicht 22.09.2026), bunq/95-kontopreis-2026-09-27.txt Z. 116-118",
    },
    "bunq-elite": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 18,99 € im Monat, 9 € mehr als Pro. Konten, Karten und kostenlose Abhebungen sind laut Preisliste dieselben wie bei Pro.",
      beleg: "bunq/96-kontopreis-2026-09-27-preise.txt Z. 9-12, 200-206, 332-339 (Preisübersicht 22.09.2026), bunq/95-kontopreis-2026-09-27.txt Z. 116-118",
    },
    "commerzbank-girokonto": {
      titel: "GiroKonto oder KlassikKonto",
      satz: "Kostet 4,90 € im Monat, ab 50.000 € Vermögen 0 €. Bargeld am Schalter einzahlen kostet 3,90 €, am Automaten nichts.",
      beleg: "commerzbank/95-kontopreis-2026-09-27.txt Z. 25-29, 66-69 (Entgeltinformation 1.12.2025)",
    },
    "commerzbank-klassikkonto": {
      titel: "GiroKonto oder KlassikKonto",
      satz: "Kostet 9,90 € im Monat. Bargeld einzahlen kostet nichts, dazu kommt Service in der Filiale und am Telefon.",
      beleg: "commerzbank/98-kontopreis-2026-09-27-klassik.txt Z. 23, 61 (Entgeltinformation 1.12.2025), commerzbank/06-girokonto-eroeffnen.txt Z. 65-66, 89",
    },
    "hypovereinsbank-aktivkonto": {
      titel: "AktivKonto oder PlusKonto",
      satz: "Die UniCredit Card kostet 15 € im Jahr. Beim PlusKonto kostet sie 0 €.",
      beleg: "hvb/95-kontopreis-2026-09-27-aktivkonto.txt Z. 84, hvb/96-kontopreis-2026-09-27-pluskonto.txt Z. 83 (Entgeltinformationen 31.07.2026)",
    },
    "hypovereinsbank-pluskonto": {
      titel: "AktivKonto oder PlusKonto",
      satz: "Kostet 9,90 € im Monat, für Neukunden mit 1.000 € Geldeingang und HVB valyou 0 €. Die UniCredit Card kostet 0 € im Jahr, beim AktivKonto 15 €.",
      beleg: "hvb/96-kontopreis-2026-09-27-pluskonto.txt Z. 26-33, 83, 210-211, hvb/95-kontopreis-2026-09-27-aktivkonto.txt Z. 84 (Entgeltinformationen 31.07.2026)",
    },
    "ing-girokonto": {
      titel: "Girokonto oder Girokonto Future",
      satz: "Kostet 0 € ab 1.000 € Geldeingang im Monat oder unter 28 Jahren, sonst 4,90 €. Die Erweiterung Future kostet 1 € im Monat dazu.",
      beleg: "ing/95-kontopreis-2026-09-27.txt Z. 15-21, 166 (Entgeltinformation 23.10.2025)",
    },
    "ing-girokonto-future": {
      titel: "Girokonto oder Girokonto Future",
      satz: "Kostet 1 € im Monat mehr als das Girokonto. Dafür kannst du dein digitales Wechselgeld für soziale und ökologische Projekte des Partners share nutzen.",
      beleg: "ing/96-kontopreis-2026-09-27-plv.txt Z. 3273-3275, ing/95-kontopreis-2026-09-27.txt Z. 166, ing/90-faq-girokonto-abruf.txt Z. 4150",
    },
    "n26-standard": {
      titel: "Die fünf Konten von N26",
      satz: "Kostet 0 € im Monat. Für die physische Karte zahlst du einmalig 10 € Versand.",
      beleg: "n26/95-kontopreis-2026-09-27.txt Z. 28, 170-172 (Entgeltinformation 03.08.2026)",
    },
    "n26-smart": {
      titel: "Die fünf Konten von N26",
      satz: "Kostet 4,90 € im Monat. In Deutschland sind 5 Abhebungen im Monat kostenlos.",
      beleg: "n26/95-kontopreis-2026-09-27.txt Z. 228, 90-94 (Entgeltinformation 03.08.2026)",
    },
    "n26-go": {
      titel: "Die fünf Konten von N26",
      satz: "Kostet 9,90 € im Monat. Abhebungen in fremder Währung sind im Paket, bei Standard und Smart kosten sie 1,7 % vom Umsatz.",
      beleg: "n26/95-kontopreis-2026-09-27.txt Z. 233, 106-109, 190-194 (Entgeltinformation 03.08.2026)",
    },
    "n26-metal": {
      titel: "Die fünf Konten von N26",
      satz: "Kostet 16,90 € im Monat. In Deutschland sind 8 Abhebungen im Monat kostenlos, bei Smart und Go 5.",
      beleg: "n26/95-kontopreis-2026-09-27.txt Z. 238, 97-103, 90-94 (Entgeltinformation 03.08.2026)",
    },
    "n26-flex": {
      titel: "Die fünf Konten von N26",
      satz: "Kostet 8,90 € im Monat, jede Abhebung 2 €. Du kannst es nicht selbst wählen: N26 bietet es an, wenn die SCHUFA-Bonität für das Standard-Konto nicht reicht.",
      beleg: "n26/96-kontopreis-2026-09-27-flex.txt Z. 23, 109-110 (Entgeltinformation 03.08.2026), n26/92-flex-konto-faq-2026-09-26.txt Z. 3",
    },
    "norisbank-top-girokonto": {
      titel: "Top-Girokonto oder Girokonto Plus",
      satz: "Für Privatpersonen, die nicht selbstständig sind: 0 € im Monat, ohne Bedingung und für jedes Alter. Die Mastercard direkt gibt es nur mit Bonitätsvoraussetzung.",
      beleg: "norisbank/98-preisaushang-2026-12-01.txt (Preisaushang 01.12.2026, Top-Girokonto Grundgebühr 0,00 EUR), norisbank/99-startseite-norisbank-2026-12-05.txt Z. 81-84; Mastercard: norisbank/95-kontopreis-2026-09-27-top-girokonto.txt Z. 21-25 (Entgeltinformation 15.07.2026); für wen: norisEignung.ts (Fragen zum Konto, 29.12.2026)",
    },
    "norisbank-girokonto-plus": {
      titel: "Top-Girokonto oder Girokonto Plus",
      satz: "Für Privatpersonen, die nicht selbstständig sind: 7,90 € im Monat. Die Mastercard direkt gibt es hier ohne Bonitätsvoraussetzung.",
      beleg: "norisbank/96-kontopreis-2026-09-27-girokonto-plus.txt Z. 21-22, 30-31 (Entgeltinformation 15.07.2026)",
    },
    "revolut-standard": {
      titel: "Die fünf Konten von Revolut",
      satz: "Kostet 0 € im Monat. Am Automaten sind bis zu 5 Abhebungen oder die ersten 200 € im Monat kostenlos.",
      beleg: "revolut/95-kontopreis-2026-09-27.txt Z. 35, 107-109 (Entgeltinformation ab 5.11.2025)",
    },
    "revolut-plus": {
      titel: "Die fünf Konten von Revolut",
      satz: "Kostet 2,99 € im Monat. Dafür ist eine zweite Karte kostenlos, Abhebungen bleiben bis 200 € im Monat gebührenfrei.",
      beleg: "revolut/98-kontopreis-2026-09-27-plus.txt Z. 76, 120, 191 (Gebührenseite Plus, 27.09.2026)",
    },
    "revolut-premium": {
      titel: "Die fünf Konten von Revolut",
      satz: "Kostet 8,99 € im Monat. Abhebungen sind bis 400 € im Monat gebührenfrei, bei Plus bis 200 €.",
      beleg: "revolut/96-kontopreis-2026-09-27-premium.txt Z. 83, 190 (Preis bei Anmeldung ab 07.05.2026), revolut/98-kontopreis-2026-09-27-plus.txt Z. 191",
    },
    "revolut-metal": {
      titel: "Die fünf Konten von Revolut",
      satz: "Kostet 15,99 € im Monat. Abhebungen sind bis 800 € im Monat gebührenfrei, bei Premium bis 400 €.",
      beleg: "revolut/99-kontopreis-2026-09-27-metal-chrome.txt Z. 29 (Preis bei Anmeldung ab 07.05.2026), revolut/95-kontopreis-2026-09-27.txt Z. 123-124, revolut/96-kontopreis-2026-09-27-premium.txt Z. 190",
    },
    "revolut-ultra": {
      titel: "Die fünf Konten von Revolut",
      satz: "Kostet 65 € im Monat. Abhebungen sind bis 2.000 € im Monat gebührenfrei, bei Metal bis 800 €.",
      beleg: "revolut/97-kontopreis-2026-09-27-ultra.txt Z. 87, 222 (Preis bei Anmeldung ab 07.05.2026), revolut/95-kontopreis-2026-09-27.txt Z. 123-124",
    },
    "tomorrow-now": {
      titel: "Die drei Konten von Tomorrow",
      satz: "Kostet 4,90 € im Monat, mit 2 Unterkonten. Eine Abhebung im Monat ist kostenlos, jede weitere kostet 3 €.",
      beleg: "tomorrow/96-kontopreis-2026-09-27-now.txt Z. 35, 51, 94-97 (Entgeltinformation 02.06.2026)",
    },
    "tomorrow-change": {
      titel: "Die drei Konten von Tomorrow",
      satz: "Kostet 8,90 € im Monat, mit 6 Unterkonten und 5 kostenlosen Abhebungen. Zahlen mit der Karte in fremder Währung kostet nichts, bei Now 2 %.",
      beleg: "tomorrow/97-kontopreis-2026-09-27-change.txt Z. 35, 51, 93-94, 111, tomorrow/96-kontopreis-2026-09-27-now.txt Z. 112 (Entgeltinformationen 02.06.2026)",
    },
    "tomorrow-plus": {
      titel: "Die drei Konten von Tomorrow",
      satz: "Kostet 17,90 € im Monat. Abhebungen am Automaten kosten nichts, und die Zahl der Unterkonten ist unbegrenzt.",
      beleg: "tomorrow/98-kontopreis-2026-09-27-plus.txt Z. 35, 51, 94-95 (Entgeltinformation 02.06.2026)",
    },
    "c24-smart": {
      titel: "Die drei Konten von C24",
      satz: "Kostet 0 € im Monat. 4 Abhebungen im Monat sind kostenlos, jede weitere kostet 2 €.",
      beleg: "c24/95-kontopreis-2026-09-27.txt Z. 24, 128-134 (Entgeltinformation 05.05.2026)",
    },
    "c24-plus": {
      titel: "Die drei Konten von C24",
      satz: "Kostet 5,90 € im Monat. Dafür sind 20 Abhebungen und eine Bargeldeinzahlung im Monat kostenlos.",
      beleg: "c24/96-kontopreis-2026-09-27-plus.txt Z. 24, 89-90, 130-131 (Entgeltinformation 01.07.2026)",
    },
    "c24-max": {
      titel: "Die drei Konten von C24",
      satz: "Kostet 9,90 € im Monat. Abhebungen und Einzahlung sind wie beim Pluskonto, dazu kommt ein priorisierter Kundenservice.",
      beleg: "c24/97-kontopreis-2026-09-27-max.txt Z. 24, 42, 89-90, 125-126, c24/96-kontopreis-2026-09-27-plus.txt Z. 89-90, 130-131 (Entgeltinformationen 01.07.2026)",
    },
    // Vivid: Fundstellen in M-unterschiede-girokonto-d.md, am 13.10.2026 an der Zeile nachgelesen
    "vivid-standard": {
      titel: "Die drei Konten von Vivid",
      satz: "Kostet 4,90 € im Monat, mit 3.000 € Guthaben bei Vivid oder 1.000 € Kartenumsatz im Vormonat 0 €. 200 € im Monat hebst du kostenlos ab, du hast 3 Pockets.",
      beleg: "vivid/98-kontopreis-2026-09-27-gebuehren.txt Z. 11, 107-112, 141-148 (Gebührentabelle ab 18.08.2026), vivid/95-kontopreis-2026-09-27.txt Z. 56",
    },
    "vivid-plus": {
      titel: "Die drei Konten von Vivid",
      satz: "Kostet 6,90 € im Monat. 500 € im Monat hebst du kostenlos ab, du hast 6 Pockets.",
      beleg: "vivid/96-kontopreis-2026-09-27-plus.txt Z. 35, 40, 58-64, vivid/98-kontopreis-2026-09-27-gebuehren.txt Z. 11, 107-112",
    },
  },
  // Krypto: Gebührenseiten der Anbieter, am 13.10.2026 gelesen. Wortlaut je Zeile im Vault, Datei siehe Beleg.
  krypto: {
    "binance-standard": {
      titel: "Binance Standard oder Pro",
      satz: "Du kaufst direkt mit Karte, Apple Pay oder Google Pay und zahlst dafür 2 % Gebühr.",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeile B5 (binance.com/en/fee/buyandsell, 13.10.2026)",
    },
    "binance-pro": {
      titel: "Binance Standard oder Pro",
      satz: "Du handelst an der Börse von Binance und zahlst als normaler Nutzer 0,1 % je Order. Beim direkten Kauf mit Karte sind es 2 %.",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeilen B1, B5 (binance.com/en/fee/trading und /fee/buyandsell, 13.10.2026)",
    },
    "bitpanda-standard": {
      titel: "Bitpanda Standard oder Fusion",
      satz: "Du kaufst direkt, im Preis steckt ein Aufschlag ab 0,99 %, je nach Kryptowährung. Einen Sparplan startest du ab 10 €.",
      beleg: "bitpanda/99-i3-sparplan-2026-10-06.txt Z. 240-246, 361-363 (bitpanda.com, 06.10.2026)",
    },
    "bitpanda-fusion": {
      titel: "Bitpanda Standard oder Fusion",
      satz: "Du handelst mit gestaffelter Gebühr: 0,25 % je Trade bis 100.000 € Handelsvolumen in 30 Tagen. Bitpanda erhebt dort keine Gebühren für Ein- und Auszahlungen.",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeilen F2-F6 (bitpanda.com/de/fusion, 13.10.2026)",
    },
    "coinbase-standard": {
      titel: "Coinbase Standard oder Advanced",
      satz: "Du kaufst mit einer einfachen Order, im Preis steckt ein Aufschlag (Spread). Die Gebühr siehst du in der Vorschau, bevor du kaufst.",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeilen C2, C3 (help.coinbase.com, Preise und Gebühren, 13.10.2026)",
    },
    "coinbase-advanced": {
      titel: "Coinbase Standard oder Advanced",
      satz: "Du handelst direkt an der Börse von Coinbase, ohne Aufschlag im Preis. Die Gebühr hängt von deiner Stufe ab, die Sätze zeigt Coinbase erst nach Anmeldung.",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeilen C4-C6 (help.coinbase.com, Gebühren für Coinbase Advanced Trading, 13.10.2026)",
    },
    "kraken-standard": {
      titel: "Kraken Standard oder Pro",
      satz: "Sofortkauf und wiederkehrende Käufe kosten 1 % Gebühr. Im angezeigten Preis steckt zusätzlich ein Aufschlag (Spread).",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeilen K1, K2, K4 (kraken.com/de-de/features/fee-schedule, 13.10.2026)",
    },
    "kraken-pro": {
      titel: "Kraken Standard oder Pro",
      satz: "Du handelst an der Börse von Kraken und zahlst in der ersten Stufe höchstens 0,80 % je Order. Mit mehr Handelsvolumen sinkt der Satz.",
      beleg: "Vault raw/2026-10-13-krypto-gebuehrenseiten-anbieter.md Zeilen K5-K7 (kraken.com/de-de/features/fee-schedule, 13.10.2026)",
    },
  },
  // Geschäftskonto (VG16, 30.11.2026): Je Tarif eines Hauses mit mehreren Tarifen, was ihn von den anderen unterscheidet. Die Werte stammen aus dem
  // Finanzfluss-Vergleich Geschäftskonto (Stand 11.11.2026), dieselben wie in der Tabelle und in der Note. Gleiche Werte werden offen gesagt.
  geschaeftskonto: {
    "bunq-free-business": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet nichts im Monat, jede Buchung kostet 0,13 €. Dazu: 3 Unterkonten, Bargeld abheben kostet 2,99 €, Bargeld einzahlen geht nicht.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „bunq Free Business“, Stand 11.11.2026; Bargeld einzahlen laut bunq Entgeltinformationen, live gegengelesen 03.12.2026",
    },
    "bunq-core-business": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 7,99 € im Monat, 250 Buchungen im Jahr sind frei, danach 0,13 €. Dazu: 5 Unterkonten, Bargeld abheben kostet 0,99 €, Bargeld einzahlen kostet 2,5 %, 100 € im Monat sind frei.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „bunq Core Business“, Stand 11.11.2026; Bargeld einzahlen laut bunq Entgeltinformationen, live gegengelesen 03.12.2026",
    },
    "bunq-pro-business": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 13,99 € im Monat, 250 Buchungen im Jahr sind frei, danach 0,13 €. Dazu: 25 Unterkonten, Bargeld abheben kostet nichts, Bargeld einzahlen kostet 2,5 %, 100 € im Monat sind frei.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „bunq Pro Business“, Stand 11.11.2026; Bargeld einzahlen laut bunq Entgeltinformationen, live gegengelesen 03.12.2026",
    },
    "bunq-elite-business": {
      titel: "Die vier Konten von bunq",
      satz: "Kostet 23,99 € im Monat, 500 Buchungen im Jahr sind frei, danach 0,13 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „bunq Elite Business“, Stand 11.11.2026",
    },
    "commerzbank-klassikgeschaeftskonto": {
      titel: "Die vier Konten von Commerzbank",
      satz: "Kostet 15,90 € im Monat, im ersten Jahr 0 €, 10 Buchungen im Monat sind frei, danach 0,20 €. Dazu: die Debitkarte kostet 5,90 €. Das Guthaben verzinst die Commerzbank mit 3,75 % p.a., deshalb steht das Konto ganz hinten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Commerzbank KlassikGeschäftskonto“, Stand 11.11.2026; Verzinsung: Commerzbank-Mitteilung an Partner (financeAds) vom 20.11.2026",
    },
    "commerzbank-gruenderangebot": {
      titel: "Die vier Konten von Commerzbank",
      satz: "Kostet 34,90 € im Monat, in den ersten 2 Jahren 8,90 €, 50 Buchungen im Monat sind frei, danach 0,15 €. Sonst gleich wie PremiumGeschäftskonto. Zur Verzinsung nennt die Commerzbank für dieses Angebot nichts, beim PremiumGeschäftskonto nennt sie 3,75 % p.a.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Commerzbank GründerAngebot“, Stand 11.11.2026",
    },
    "commerzbank-premiumgeschaeftskonto": {
      titel: "Die vier Konten von Commerzbank",
      satz: "Kostet 34,90 € im Monat, in den ersten 2 Jahren 8,90 €, 50 Buchungen im Monat sind frei, danach 0,15 €. Sonst gleich wie GründerAngebot. Das Guthaben verzinst die Commerzbank mit 3,75 % p.a., deshalb steht das Konto ganz hinten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Commerzbank PremiumGeschäftskonto“, Stand 11.11.2026; Verzinsung: Commerzbank-Mitteilung an Partner (financeAds) vom 20.11.2026",
    },
    "commerzbank-premiumgeschaeftskonto-plus": {
      titel: "Die vier Konten von Commerzbank",
      satz: "Kostet 54,90 € im Monat, 250 Buchungen im Monat sind frei, danach 0,10 €. Dazu: Bargeld abheben kostet nichts, Bargeld einzahlen kostet nichts.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Commerzbank PremiumGeschäftskonto Plus“, Stand 11.11.2026",
    },
    "deutsche-bank-business-basickonto": {
      titel: "Die vier Konten der Deutschen Bank",
      satz: "Kostet 14,90 € im Monat, jede Buchung kostet 0,30 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Deutsche Bank Business BasicKonto“, Stand 11.11.2026",
    },
    "deutsche-bank-business-classickonto": {
      titel: "Die vier Konten der Deutschen Bank",
      satz: "Kostet 24,90 € im Monat, jede Buchung kostet 0,20 €. Sonst gleich wie Gründerkonto.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Deutsche Bank Business ClassicKonto“, Stand 11.11.2026",
    },
    "deutsche-bank-gruenderkonto": {
      titel: "Die vier Konten der Deutschen Bank",
      satz: "Kostet 24,90 € im Monat, im ersten Jahr 0 €, jede Buchung kostet 0,20 €. Sonst gleich wie Business ClassicKonto.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Deutsche Bank Gründerkonto“, Stand 11.11.2026",
    },
    "deutsche-bank-business-premiumkonto": {
      titel: "Die vier Konten der Deutschen Bank",
      satz: "Kostet 39,90 € im Monat, jede Buchung kostet 0,10 €. Dazu: ein Unterkonto.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Deutsche Bank Business PremiumKonto“, Stand 11.11.2026",
    },
    "finom-solo": {
      titel: "Die drei Konten von Finom",
      satz: "Kostet nichts im Monat, alle Buchungen sind frei. Dazu: die Debitkarte kostet 3 €, Bargeld abheben kostet 1 %, nur für Freiberufler und Gewerbe.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Finom Solo“, Stand 11.11.2026",
    },
    "finom-basic": {
      titel: "Die drei Konten von Finom",
      satz: "Kostet 10,71 € im Monat, alle Buchungen sind frei. Dazu: die Debitkarte ist dabei, Bargeld abheben kostet nichts.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Finom Basic“, Stand 11.11.2026",
    },
    "finom-smart": {
      titel: "Die drei Konten von Finom",
      satz: "Kostet 28,56 € im Monat, alle Buchungen sind frei. In den Kriterien dieses Vergleichs bietet es nicht mehr als Basic.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Finom Smart“, Stand 11.11.2026",
    },
    "fyrst-base": {
      titel: "Die drei Konten von FYRST",
      satz: "Kostet nichts im Monat, 50 Buchungen im Monat sind frei, danach 0,19 €. Dazu: keine Unterkonten, Bargeld einzahlen kostet 3 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „FYRST BASE“, Stand 11.11.2026",
    },
    "fyrst-complete": {
      titel: "Die drei Konten von FYRST",
      satz: "Kostet 10 € im Monat, 75 Buchungen im Monat sind frei, danach 0,08 €. Dazu: ein Unterkonto, Bargeld einzahlen kostet 2,50 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Fyrst Complete (Gründerkonto)“, Stand 11.11.2026",
    },
    "fyrst-premium": {
      titel: "Die drei Konten von FYRST",
      satz: "Kostet 24 € im Monat, jede Buchung kostet 0,04 €. Dazu: 5 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Fyrst Premium“, Stand 11.11.2026",
    },
    "grenke-business": {
      titel: "Die drei Konten von Grenke",
      satz: "Kostet nichts im Monat, 50 Buchungen im Monat sind frei, danach 0,10 €. Dazu: keine Debitkarte, Bargeld abheben geht nicht, nur für Freiberufler und Gewerbe.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Grenke Business“, Stand 11.11.2026",
    },
    "grenke-business-professional": {
      titel: "Die drei Konten von Grenke",
      satz: "Kostet 7,90 € im Monat, 100 Buchungen im Monat sind frei, danach 0,10 €. Dazu: die Debitkarte ist dabei, Bargeld abheben kostet an fremden Automaten eine Gebühr.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Grenke Business Professional“, Stand 11.11.2026",
    },
    "grenke-business-premium": {
      titel: "Die drei Konten von Grenke",
      satz: "Kostet 14,90 € im Monat, 200 Buchungen im Monat sind frei, danach 0,10 €. In den Kriterien dieses Vergleichs bietet es nicht mehr als Business Professional.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Grenke Business Premium“, Stand 11.11.2026",
    },
    "holvi-flex": {
      titel: "Die vier Konten von Holvi",
      satz: "Kostet nichts im Monat, jede Buchung kostet 0,25 €. Dazu: keine Unterkonten, Bargeld einzahlen geht nicht.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Holvi Flex“, Stand 11.11.2026",
    },
    "holvi-lite": {
      titel: "Die vier Konten von Holvi",
      satz: "Kostet 5,36 € im Monat, 100 Buchungen im Monat sind frei, danach 0,25 €. Dazu: 2 Unterkonten, Bargeld einzahlen kostet 2,5 %.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Holvi Lite“, Stand 11.11.2026",
    },
    "holvi-pro": {
      titel: "Die vier Konten von Holvi",
      satz: "Kostet 10,71 € im Monat, alle Buchungen sind frei. Dazu: 5 Unterkonten, Bargeld abheben kostet 2 %, Bargeld einzahlen kostet 2 %.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Holvi Pro“, Stand 11.11.2026",
    },
    "holvi-business": {
      titel: "Die vier Konten von Holvi",
      satz: "Kostet 70,21 € im Monat, alle Buchungen sind frei. Dazu: 15 Unterkonten, Bargeld abheben kostet nichts.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Holvi Business“, Stand 11.11.2026",
    },
    "ing-geschaeftskonto-s": {
      titel: "Die drei Konten von ING",
      satz: "Kostet nichts im Monat, jede Buchung kostet 0,30 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „ING Geschäftskonto Tarif S“, Stand 11.11.2026",
    },
    "ing-geschaeftskonto-m": {
      titel: "Die drei Konten von ING",
      satz: "Kostet 4,90 € im Monat, jede Buchung kostet 0,20 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „ING Geschäftskonto Tarif M“, Stand 11.11.2026",
    },
    "ing-geschaeftskonto-l": {
      titel: "Die drei Konten von ING",
      satz: "Kostet 14,90 € im Monat, jede Buchung kostet 0,10 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „ING Geschäftskonto Tarif L“, Stand 11.11.2026",
    },
    "kontist-free": {
      titel: "Die drei Konten von Kontist",
      satz: "Kostet nichts im Monat, 5 Buchungen im Monat sind frei, danach 0,40 €. Dazu: keine Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Kontist Free“, Stand 11.11.2026",
    },
    "kontist-start": {
      titel: "Die drei Konten von Kontist",
      satz: "Kostet 13,09 € im Monat, 30 Buchungen im Monat sind frei, danach 0,40 €. Dazu: 3 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Kontist Start“, Stand 11.11.2026",
    },
    "kontist-plus": {
      titel: "Die drei Konten von Kontist",
      satz: "Kostet 29,75 € im Monat, 100 Buchungen im Monat sind frei, danach 0,40 €. Dazu: 5 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Kontist Plus“, Stand 11.11.2026",
    },
    "lexware-solo": {
      titel: "Die zwei Konten von Lexware",
      satz: "Kostet 21,18 € im Monat mit Lexware Office, alle Buchungen sind frei. Dazu: 2 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Lexware Solo“, Stand 11.11.2026",
    },
    "lexware-plus": {
      titel: "Die zwei Konten von Lexware",
      satz: "Kostet 33,08 € im Monat mit Lexware Office, alle Buchungen sind frei. Dazu: 4 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Lexware Plus“, Stand 11.11.2026",
    },
    "n26-business-standard": {
      titel: "Die vier Konten von N26",
      satz: "Kostet nichts im Monat, alle Buchungen sind frei. Dazu: keine Unterkonten, 2 Bargeldabhebungen im Monat sind frei.",
      beleg: "N26 Preisliste (Version 4.5, 19.11.2026, https://docs.n26.com/legal/01+DE/01+Account/de/13account-pricelist-de.pdf), Finanzfluss-Vergleich Geschäftskonto Stand 11.11.2026",
    },
    "n26-business-smart": {
      titel: "Die vier Konten von N26",
      satz: "Kostet 4,90 € im Monat, alle Buchungen sind frei. Dazu: 10 Unterkonten, 3 Bargeldabhebungen im Monat sind frei und eine physische Mastercard.",
      beleg: "N26 Preisliste (Version 4.5, 19.11.2026, https://docs.n26.com/legal/01+DE/01+Account/de/13account-pricelist-de.pdf), Finanzfluss-Vergleich Geschäftskonto Stand 11.11.2026",
    },
    "n26-business-go": {
      titel: "Die vier Konten von N26",
      satz: "Kostet 9,90 € im Monat, alle Buchungen sind frei. Dazu: 10 Unterkonten und 5 Bargeldabhebungen im Monat frei.",
      beleg: "N26 Preisliste (Version 4.5, 19.11.2026, https://docs.n26.com/legal/01+DE/01+Account/de/13account-pricelist-de.pdf), Finanzfluss-Vergleich Geschäftskonto Stand 11.11.2026",
    },
    "n26-business-metal": {
      titel: "Die vier Konten von N26",
      satz: "Kostet 16,90 € im Monat, alle Buchungen sind frei. Dazu: 10 Unterkonten, 8 Bargeldabhebungen im Monat frei und 0,5 % Cashback auf Kartenzahlungen.",
      beleg: "N26 Preisliste (Version 4.5, 19.11.2026, https://docs.n26.com/legal/01+DE/01+Account/de/13account-pricelist-de.pdf), Finanzfluss-Vergleich Geschäftskonto Stand 11.11.2026",
    },
    "postbank-business-giro": {
      titel: "Die vier Konten von Postbank",
      satz: "Kostet 12,90 € im Monat, jede Buchung kostet 0,28 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Postbank Business Giro“, Stand 11.11.2026",
    },
    "postbank-business-giro-aktiv": {
      titel: "Die vier Konten von Postbank",
      satz: "Kostet 16,90 € im Monat, jede Buchung kostet 0,22 €. Sonst gleich wie Gründerkonto.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Postbank Business Giro aktiv“, Stand 11.11.2026",
    },
    "postbank-gruenderkonto": {
      titel: "Die vier Konten von Postbank",
      satz: "Kostet 16,90 € im Monat, im ersten Jahr 0 €, jede Buchung kostet 0,22 €. Sonst gleich wie Business Giro aktiv.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Postbank Gründerkonto“, Stand 11.11.2026",
    },
    "postbank-business-giro-aktiv-plus": {
      titel: "Die vier Konten von Postbank",
      satz: "Kostet 24,90 € im Monat, jede Buchung kostet 0,12 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Postbank Business Giro aktiv plus“, Stand 11.11.2026",
    },
    "qonto-starter": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet nichts im Monat, 5 Buchungen im Monat sind frei, danach 0,20 €. Dazu: die Debitkarte kostet 5 €, nur für Freiberufler und Gewerbe.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Starter“, Stand 11.11.2026",
    },
    "qonto-basic": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet 10,71 € im Monat, 30 Buchungen im Monat sind frei, danach 0,20 €. Dazu: die Debitkarte ist dabei, nur für Freiberufler und Gewerbe.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Basic“, Stand 11.11.2026",
    },
    "qonto-smart": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet 22,61 € im Monat, 60 Buchungen im Monat sind frei, danach 0,20 €. Dazu: ein Unterkonto.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Smart“, Stand 11.11.2026",
    },
    "qonto-premium": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet 46,41 € im Monat, 200 Buchungen im Monat sind frei, danach 0,10 €. Dazu: 4 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Premium“, Stand 11.11.2026",
    },
    "qonto-essential": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet 58,31 € im Monat, 150 Buchungen im Monat sind frei, danach 0,15 €. Dazu: 9 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Essential“, Stand 11.11.2026",
    },
    "qonto-business": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet 117,81 € im Monat, 500 Buchungen im Monat sind frei, danach 0,15 €. Dazu: 29 Unterkonten; in den Kriterien dieses Vergleichs bietet es nicht mehr als Essential.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Business“, Stand 11.11.2026",
    },
    "qonto-enterprise": {
      titel: "Die sieben Konten von Qonto",
      satz: "Kostet 236,81 € im Monat, 10.000 Buchungen im Monat sind frei, danach 0,10 €. Dazu: 99 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Qonto Enterprise“, Stand 11.11.2026",
    },
    "revolut-business-basic": {
      titel: "Die drei Konten von Revolut",
      satz: "Kostet 10 € im Monat, 10 Buchungen im Monat sind frei, danach 0,20 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Revolut Business Basic“, Stand 11.11.2026",
    },
    "revolut-business-grow": {
      titel: "Die drei Konten von Revolut",
      satz: "Kostet 30 € im Monat, 100 Buchungen im Monat sind frei, danach 0,20 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Revolut Business Grow“, Stand 11.11.2026",
    },
    "revolut-business-scale": {
      titel: "Die drei Konten von Revolut",
      satz: "Kostet 90 € im Monat, 1.000 Buchungen im Monat sind frei, danach 0,20 €. In den Kriterien dieses Vergleichs bietet es nicht mehr als Business Grow.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Revolut Business Scale“, Stand 11.11.2026",
    },
    "targobank-business-konto-plus": {
      titel: "Die drei Konten von Targobank",
      satz: "Kostet 9,90 € im Monat, jede Buchung kostet 0,20 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Targobank Business-Konto Plus“, Stand 11.11.2026",
    },
    "targobank-business-konto-komfort": {
      titel: "Die drei Konten von Targobank",
      satz: "Kostet 14,90 € im Monat, 30 Buchungen im Monat sind frei, danach 0,15 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Targobank Business-Konto Komfort“, Stand 11.11.2026",
    },
    "targobank-business-konto-premium": {
      titel: "Die drei Konten von Targobank",
      satz: "Kostet 26,90 € im Monat, 75 Buchungen im Monat sind frei, danach 0,10 €.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Targobank Business-Konto Premium“, Stand 11.11.2026",
    },
    "tide-lite": {
      titel: "Die zwei Konten von Tide",
      satz: "Kostet nichts im Monat, 5 Buchungen im Monat sind frei, danach 0,20 €. Dazu: keine Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Tide Geschäftskonto“, Stand 11.11.2026",
    },
    "tide-smart": {
      titel: "Die zwei Konten von Tide",
      satz: "Kostet 9,99 € im Monat, 75 Buchungen im Monat sind frei, danach 0,20 €. Dazu: 5 Unterkonten.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Tide Smart Plan“, Stand 11.11.2026",
    },
    "vivid-business-free-start": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet nichts im Monat, alle Buchungen sind frei. Sonst gleich wie Freelance Standard, aber nur für Gesellschaften wie GbR, UG und GmbH.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Business Free Start“, Stand 11.11.2026",
    },
    "vivid-freelance-standard": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet nichts im Monat, alle Buchungen sind frei. Sonst gleich wie Business Free Start, aber nur für Freiberufler und Gewerbe.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Freelance Standard“, Stand 11.11.2026",
    },
    "vivid-business-basic": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 8,21 € im Monat, alle Buchungen sind frei. Dazu: nur für Gesellschaften wie GbR, UG und GmbH; in den Kriterien dieses Vergleichs bietet es nicht mehr als Business Free Start.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Business Basic“, Stand 11.11.2026",
    },
    "vivid-freelance-prime": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 8,21 € im Monat, alle Buchungen sind frei. Dazu: nur für Freiberufler und Gewerbe; in den Kriterien dieses Vergleichs bietet es nicht mehr als Freelance Standard.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Freelance Prime“, Stand 11.11.2026",
    },
    "vivid-business-pro": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 22,49 € im Monat, alle Buchungen sind frei. Dazu: nur für Gesellschaften wie GbR, UG und GmbH; in den Kriterien dieses Vergleichs bietet es nicht mehr als Business Basic.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Business Pro“, Stand 11.11.2026",
    },
    "vivid-freelance-pro": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 22,49 € im Monat, alle Buchungen sind frei. Dazu: nur für Freiberufler und Gewerbe; in den Kriterien dieses Vergleichs bietet es nicht mehr als Freelance Prime.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Freelance Pro“, Stand 11.11.2026",
    },
    "vivid-freelance-pro-plus": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 48,79 € im Monat, alle Buchungen sind frei. Dazu: nur für Freiberufler und Gewerbe; in den Kriterien dieses Vergleichs bietet es nicht mehr als Freelance Pro.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Freelance Pro+“, Stand 11.11.2026",
    },
    "vivid-business-enterprise": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 94,01 € im Monat, alle Buchungen sind frei. Dazu: Bargeld abheben kostet 1 %, nur für Gesellschaften wie GbR, UG und GmbH; in den Kriterien dieses Vergleichs bietet es nicht mehr als Business Pro.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Business Enterprise“, Stand 11.11.2026",
    },
    "vivid-business-enterprise-plus": {
      titel: "Die neun Konten von Vivid",
      satz: "Kostet 296,31 € im Monat, alle Buchungen sind frei. Dazu: Bargeld abheben kostet nichts, nur für Gesellschaften wie GbR, UG und GmbH; in den Kriterien dieses Vergleichs bietet es nicht mehr als Business Pro.",
      beleg: "Finanzfluss-Vergleich Geschäftskonto, Zeile „Vivid Business Enterprise+“, Stand 11.11.2026",
    },
  },
};

/** Der Satz zum Angebot im genannten Vergleich, sonst nichts. */
export const unterschiedFuer = (kategorie: string | undefined, id: string): ProduktUnterschied | null =>
  (kategorie && (PRODUKT_UNTERSCHIEDE as Record<string, Record<string, ProduktUnterschied>>)[kategorie]?.[id]) || null;
