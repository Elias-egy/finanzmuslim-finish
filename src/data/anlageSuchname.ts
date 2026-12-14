import type { Anlage } from "@/data/halalAnlagen";

/**
 * Name, unter dem Leser die Anlage suchen (Ahrefs DE, SEO90). Steht vorn in Title und H1 der Anlage-Seite und seit SEO92 als
 * Ankertext aller Links auf diese Seite (Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.4: „Hub verlinkt jede
 * Anlage mit dem Suchnamen als Ankertext“). Eigene Datei ohne Abhängigkeiten, weil der Hub sie lädt.
 * Begründung der Schreibweisen: Kommentar an `seoTitel` in anlageSeo.ts.
 */
export const SUCHNAME: Record<string, string> = {
  // B8 Paket 1 (S/umstellen.tsv Z. 20): der volle Produktname wird gesucht, „ishares msci world islamic ucits etf“ 210 (KD 16).
  "ishares-msci-world-islamic": "iShares MSCI World Islamic UCITS ETF",
  "ishares-msci-usa-islamic": "iShares MSCI USA Islamic ETF",
  "ishares-usd-sukuk-ucits-etf": "iShares USD Sukuk ETF",
  "royal-mint-responsibly-sourced-physical-gold": "Royal Mint Physical Gold",
  // B9 Paket 1 (S/umstellen.tsv Z. 20): „invesco msci acwi islamic“ 390.
  "invesco-msci-acwi-islamic-m-series": "Invesco MSCI ACWI Islamic",
  "hanetf-saturna-al-kawthar-global-focused-equity": "HANetf Saturna Al-Kawthar ETF",
  "franklin-shariah-technology-fund-a-acc-usd": "Franklin Shariah Technology Fund",
  "hsbc-msci-emerging-markets-islamic-screened-capped": "HSBC MSCI Emerging Markets Islamic",
  "invesco-dow-jones-islamic-global-developed-markets": "Invesco Dow Jones Islamic Global Developed",
};

/** Suchname der Anlage, ohne Eintrag der Name aus den Daten. */
export const suchname = (a: Pick<Anlage, "slug" | "name">): string => SUCHNAME[a.slug] ?? a.name;
