/** Kurzform der Orderkosten je Haus in Österreich (VG19). Je Haus die Einträge der Länderlisten Depot, Gold und ETF-Sparplan. */
const AT_ORDER_WERT: Record<string, string> = {
  "flatex": "ab 5,90 €",
  "traders-place": "ab 0,95 €",
  "smartbroker-plus": "ab 1 €",
  "trade-republic": "1 €",
  "dkb": "10 €",
  "scalable-capital": "0,99 €",
  "trading-212": "0 €",
  "bitpanda": "1 €",
  "n26": "0,90 €",
  "dadat": "ab 1,90 € + 0,1 %",
};
const AT_ORDER_KURZ: Record<string, string[]> = {
  "flatex": ["flatex-depot-at", "flatex-depot-gold-at"],
  "traders-place": ["traders-place-depot-at", "traders-place-depot-gold-at", "traders-place-sparplan-at"],
  "smartbroker-plus": ["smartbroker-plus-depot-at", "smartbroker-plus-depot-gold-at", "smartbroker-plus-sparplan-at"],
  "trade-republic": ["trade-republic-depot-at", "trade-republic-depot-gold-at", "trade-republic-sparplan-at"],
  "dkb": ["dkb-depot-at", "dkb-depot-gold-at"],
  "scalable-capital": ["scalable-capital-depot-at", "scalable-capital-depot-gold-at", "scalable-capital-sparplan-at"],
  "trading-212": ["trading-212-depot-at", "trading-212-depot-gold-at", "trading-212-sparplan-at"],
  "bitpanda": ["bitpanda-depot-at", "bitpanda-depot-gold-at", "bitpanda-sparplan-at"],
  "n26": ["n26-depot-at", "n26-sparplan-at"],
  "dadat": ["dadat-depot-at", "dadat-depot-gold-at"],
};

/**
 * Kurzform der Kosten fuer Tabelle, Karten und den Kasten "Unsere Nummer 1". Drei Zahlen in einer
 * Zelle verwirren ("knapp 5 Euro plus 0,25 % in Klammern mindestens 9,95, max 69 Euro", Elias,
 * 15.10.2026). Die Kurzform nennt, was eine Order beim Anbieter mindestens kostet; jede Zahl steht
 * so im belegten Satz, nichts ist neu gerechnet. Der ganze Satz bleibt beim aufgeklappten Angebot
 * ("genau"). Fehlt eine Kurzform, steht der ganze Satz wie bisher. Hängt der Preis an einer Mindestsumme, steht der
 * Preis darunter zuerst (Elias, 04.11.2026, SEO51: „0 € ab 500 €“ allein lässt glauben, darunter koste es
 * irgendwas; „ein Großteil der Leute“ legt weniger an).
 */
export const KOSTEN_KURZ: Record<string, Record<string, string>> = {
  "bbbank-depot": { orderkosten: "ab 9,90€" },
  "bux-basic": { orderkosten: "ab 0,99€" },
  "comdirect-depot": { orderkosten: "3,90€ für Neukunden" },
  "commerzbank-direktdepot": { orderkosten: "ab 9,90€" },
  "commerzbank-klassikdepot": { orderkosten: "ab 49,90€" },
  "consorsbank-depot": { orderkosten: "ab 9,95€" },
  "degiro-depot": { orderkosten: "ab 1€" },
  "finanzen-net-zero-depot": { orderkosten: "1€, ab 500€: 0€" },
  "finvesto-depot": { orderkosten: "1,99€ bis März 2027" },
  "finvesto-depot-basis": { orderkosten: "1,99€ bis März 2027" },
  "flatex-depot": { orderkosten: "ab 5,90€" },
  "geno-broker-genobasis-depot": { orderkosten: "ab 9,95€" },
  "geno-broker-genoprofi": { orderkosten: "ab 9,95€" },
  "gls-bank-depot": { orderkosten: "ab 15€" },
  "justtrade-depot": { orderkosten: "1€ plus Spread" },
  "maxblue-depot": { orderkosten: "ab 8,90€" },
  "pax-bank-klassisches-depot": { orderkosten: "ab 50€" },
  "pax-bank-online-brokerage": { orderkosten: "ab 10€" },
  "revolut-standard": { orderkosten: "ab 1€" },
  "santander-wertpapierdepot": { orderkosten: "ab 7,90€" },
  // SEO117 Runde 6 (Prüfung Runde 5 A): 0 € ab 250 € gilt nur für ETFs von Amundi, iShares, Vanguard und Xtrackers (de.scalable.capital/trading-gebuehren,
  // 08.12.2026: „FREE: 0 € für Käufe von PRIME ETFs (alle ETFs von Amundi, iShares, Vanguard, Xtrackers) ab 250 € Volumen, 0,99 € für sonstige Trades“).
  // Die Halal ETFs von Invesco, HSBC und Saturna kosten 0,99 €. Die Kurzform sagt darum „manche ETFs“, der ganze Satz nennt die vier Häuser.
  "scalable-capital-free-broker": { orderkosten: "0,99€, manche ETFs ab 250€: 0€" },
  "scalable-capital-prime-plus-broker": { orderkosten: "0,99€, ab 250€: 0€" },
  "smartbroker-plus-depot": { orderkosten: "1€, ab 500€: 0€" },
  "traders-place-depot": { orderkosten: "0,95€, ab 500€: 0€" },
  "1822direkt-aktiv-depot": { orderkosten: "ab 9,90€" },
  // VG19 (01.12.2026, Elias: „Es darf nicht so Kosten pro Order …“, Österreich-Depotvergleich): Eine kurze Zahl je Depot wie in Deutschland, nie zwei Börsen in einer
  // Zelle. Der ganze belegte Satz (Staffeln, Wiener Börse, Mindestsumme) steht in den Produktdetails. Jede Zahl steht so im belegten Satz.
  // Depot, Gold und ETF-Sparplan Österreich tragen dieselben Werte je Haus (nur, wo das Haus in der Liste steht).
  ...Object.fromEntries(
    Object.entries(AT_ORDER_KURZ).flatMap(([haus, ids]) => ids.map((id) => [id, { orderkosten: AT_ORDER_WERT[haus] }] as const)),
  ),
  // Depotgebühr im Jahr: nur die langen Sätze (Prozent mit Mindestbetrag). flatex bleibt, wie belegt, mit der Pflichtfußnote zur Verwahrgebühr.
  "easybank-depot-at": { orderkosten: "4,95 €", depotgebuehr: "0,12 % + 18 €" },
  "bank-direkt-depot-at": { orderkosten: "ab 5,95 €", depotgebuehr: "0,12 %" },
  "boerse-live-depot-at": { orderkosten: "ab 19 € + 3 €", depotgebuehr: "ab 0,25 %" },
  "captrader-depot": { orderkosten: "ab 4€" },
  "hypovereinsbank-hvb-depot": { orderkosten: "ab 20€" },
  "hypovereinsbank-smartdepot": { orderkosten: "ab 8,90€" },
  "ing-direkt-depot": { orderkosten: "ab 4,90€" },
  "interactive-brokers-depot": { orderkosten: "ab 1,25€" },
  "lynx-depot": { orderkosten: "ab 5$" },
  // Girokonto: Preis bei 1.000 € Geldeingang wie im Hinweis der Zeile, die Bedingung in Kurzform.
  "1822direkt-girodirekt": { kontofuehrung: "0 € ab 700 € Geldeingang" },
  "bbbank-bettersmart": { kontofuehrung: "0 € ab 1.000 € Geldeingang, mit e-Postfach" },
  "bforbank-bforbasic-konto": { kontofuehrung: "0 € ab einer Kartenzahlung im Monat" },
  "bunq-elite": { kontofuehrung: "18,99 €" },
  "bunq-pro": { kontofuehrung: "9,99 €" },
  "comdirect-girokonto-aktiv": { kontofuehrung: "0 € ab 700 € Geldeingang" },
  "commerzbank-girokonto": { kontofuehrung: "4,90 €" },
  "consorsbank-girokonto": { kontofuehrung: "0 € ab 700 € Geldeingang" },
  "dkb-girokonto": { kontofuehrung: "0 € ab 700 € Geldeingang" },
  "gls-bank-gls-konto": { kontofuehrung: "8,80 €" },
  "hypovereinsbank-aktivkonto": { kontofuehrung: "4,90 €" },
  "hypovereinsbank-pluskonto": { kontofuehrung: "9,90 €" },
  "ing-girokonto": { kontofuehrung: "0 € ab 1.000 € Geldeingang" },
  "ing-girokonto-future": { kontofuehrung: "1 € ab 1.000 € Geldeingang" },
  "postbank-giro-pur": { kontofuehrung: "0 € ab 900 € Geldeingang" },
  "targobank-online-konto": { kontofuehrung: "0 € ab 600 € Gehaltseingang" },
  "vivid-standard": { kontofuehrung: "4,90 €" },
};

export const kostenKurz = (anbieterId: string, key: string): string | undefined => KOSTEN_KURZ[anbieterId]?.[key];
