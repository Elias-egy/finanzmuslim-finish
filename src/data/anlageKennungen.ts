/**
 * WKN, Xetra-Kürzel und Börsenhandel je ISIN für die Anlage-Seiten (SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md
 * Abschnitt 3.3 Punkt 1: „WKN und Ticker neben der ISIN“).
 *
 * Quelle: ~/rebrand/data/vergleiche/auftraege/stammdaten-22.json (22 ISIN der Halal-Anlagen des Depot-Vergleichs). Die WKN
 * stammen aus der Wertpapiersuche von Smartbroker+ (tradeable-assets, 25.09.2026) und den Wertpapierdaten der Consorsbank, das Xetra-Kürzel
 * aus der Xetra-Datei allTradableInstruments vom 25.09.2026, `boersengehandelt` aus derselben Datei und den Broker-Listen. Nichts hier ist
 * geschätzt: Fehlt eine ISIN, haben wir dazu keinen Datensatz, und die Seite zeigt dann weder WKN noch Kürzel.
 * SEO93 (01.12.2026): WKN für Royal Mint, WisdomTree Platin, Palladium und den Edelmetall-Korb nachgetragen, je mit Beleg-URL und Datum
 * im Kommentar an der Zeile (justETF, wo vorhanden gegengeprüft bei Finanzfluss). Ein Xetra-Kürzel haben wir für diese vier nicht belegt,
 * Royal Mint behält sein Kürzel RM8U aus halalAnlagen.ts. Krypto hat keine WKN. Das Xetra-Kürzel gibt es nur für 10 der 22 aus der
 * Xetra-Datei; bei den anderen nennt sie keines, dort zeigen wir nichts.
 */
export type Kennung = {
  wkn: string;
  /** Kürzel im Xetra-Handel (Mnemonic aus der Xetra-Datei), nur wo vorhanden. */
  xetra?: string;
  /** false bei Fonds, die nur über die Fondsgesellschaft oder eine Fondsplattform laufen (Comgest, Franklin, BNP). */
  boersengehandelt: boolean;
};

export const KENNUNGEN: Record<string, Kennung> = {
  // iShares MSCI World Islamic
  "IE00B27YCN58": { wkn: "A0NA46", xetra: "IUSD", boersengehandelt: true },
  // iShares MSCI Emerging Markets Islamic
  "IE00B27YCP72": { wkn: "A0NA47", boersengehandelt: true },
  // iShares MSCI USA Islamic
  "IE00B296QM64": { wkn: "A0NA48", boersengehandelt: true },
  // Invesco Dow Jones Islamic Global Developed Markets
  "IE000UOXRAM8": { wkn: "A3C6Z0", boersengehandelt: true },
  // Invesco MSCI ACWI Islamic M-Series
  "IE000LFC57H7": { wkn: "A418RW", boersengehandelt: true },
  // HSBC MSCI World Islamic Screened
  "IE000X9FTI22": { wkn: "A3D1V2", boersengehandelt: true },
  // HSBC MSCI USA Islamic Screened
  "IE000I5NV504": { wkn: "A3D1SR", boersengehandelt: true },
  // HSBC MSCI Europe Islamic Screened
  "IE000AGFZM58": { wkn: "A3D1V0", boersengehandelt: true },
  // HSBC MSCI Emerging Markets Islamic Screened Capped
  "IE0009BC6K22": { wkn: "A3D1VZ", boersengehandelt: true },
  // HANetf Saturna Al-Kawthar Global Focused Equity
  "IE00BMYMHS24": { wkn: "A2P5A6", xetra: "ASWE", boersengehandelt: true },
  // iShares USD Sukuk UCITS ETF
  "IE000929U2U9": { wkn: "A3EP1K", boersengehandelt: true },
  // Xtrackers II Salam USD Global Aggregate Sukuk
  "LU3123443510": { wkn: "DBX0XH", xetra: "XASB", boersengehandelt: true },
  // BNP Paribas Islamic Fund Hilal Income Classic C
  "LU1150255971": { wkn: "A14368", boersengehandelt: false },
  // Invesco Physical Gold ETC
  "IE00B579F325": { wkn: "A1AA5X", xetra: "8PSG", boersengehandelt: true },
  // WisdomTree Physical Gold
  "JE00B1VS3770": { wkn: "A0N6XK", xetra: "VZLD", boersengehandelt: true },
  // WisdomTree Core Physical Gold
  "JE00BN2CJ301": { wkn: "A3GNFN", xetra: "WGLD", boersengehandelt: true },
  // WisdomTree Physical Swiss Gold
  "JE00B588CD74": { wkn: "A1DCTK", xetra: "GZUR", boersengehandelt: true },
  // Invesco Physical Silver
  "IE00B43VDT70": { wkn: "A1KX35", xetra: "8PSB", boersengehandelt: true },
  // WisdomTree Physical Silver
  "JE00B1VS3333": { wkn: "A0N6XJ", xetra: "VZLC", boersengehandelt: true },
  // WisdomTree Core Physical Silver
  "JE00BQRFDY49": { wkn: "A4AE1X", xetra: "WSLV", boersengehandelt: true },
  // Comgest Growth Europe S EUR Acc
  "IE00B4ZJ4634": { wkn: "A1JJUY", boersengehandelt: false },
  // Franklin Shariah Technology Fund A (acc) USD
  "LU2458330086": { wkn: "A3DJW2", boersengehandelt: false },
  // The Royal Mint Responsibly Sourced Physical Gold (HANetf), SEO93: WKN A279KU laut justETF
  // https://www.justetf.com/de/etf-profile.html?isin=XS2115336336 und Finanzfluss https://www.finanzfluss.de/informer/etf/xs2115336336/ (beide 01.12.2026)
  "XS2115336336": { wkn: "A279KU", boersengehandelt: true },
  // WisdomTree Physical Platinum, SEO93: WKN A0N6XG laut justETF https://www.justetf.com/de/etf-profile.html?isin=JE00B1VS2W53
  // und Finanzfluss https://www.finanzfluss.de/informer/etf/je00b1vs2w53/ (beide 01.12.2026)
  "JE00B1VS2W53": { wkn: "A0N6XG", boersengehandelt: true },
  // WisdomTree Physical Palladium, SEO93: WKN A0N6XH laut justETF https://www.justetf.com/de/etf-profile.html?isin=JE00B1VS3002 (01.12.2026);
  // Finanzfluss nennt für diese ISIN keine WKN („Die WKN liegt uns momentan nicht vor.“), die Seite des Anbieters war gesperrt (403)
  "JE00B1VS3002": { wkn: "A0N6XH", boersengehandelt: true },
  // WisdomTree Physical Precious Metals (Edelmetall-Korb), SEO93: WKN A0N6XL laut justETF https://www.justetf.com/de/etf-profile.html?isin=JE00B1VS3W29
  // und Finanzfluss https://www.finanzfluss.de/informer/etf/je00b1vs3w29/ (beide 01.12.2026)
  "JE00B1VS3W29": { wkn: "A0N6XL", boersengehandelt: true },
};

export const kennungFuer = (isin?: string): Kennung | undefined => (isin ? KENNUNGEN[isin] : undefined);
