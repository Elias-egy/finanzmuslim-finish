/**
 * Pflichthinweise von flatex für Partner (financeAds, Janneke Aslander, Mail 30.11.2026 13:08, Excel
 * „finanzmuslim-Compliance checklist Oktober 2026“; Wortlaut der Vorgaben im Vault unter
 * data/vergleiche-ausbau/vg17/flatex-compliance/LIESMICH.md, flatex-Disclaimer:
 * https://www.flatex.de/fileadmin/dateien_flatex/pdf/info_flatex_disclaimers.pdf).
 *
 * Die Sätze stehen hier einmal und sind nicht umformuliert (AT / DE):
 * - Fußnote bei jeder Angabe „keine / ohne Depotgebühren“ (auch 0 €): „exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs“.
 *   Sie darf kleiner sein, muss aber lesbar sein.
 * - Kostenhinweis bei ETF-Sparplan 0 € oder „kostenlos“, Muster „0,00 EUR zzgl. marktüblicher Spreads, Zuwendungen und
 *   Produktkosten“.
 * - Risikohinweis an jedem Knopf zu flatex, deutlich sichtbar und in der Schriftgröße des Textes: „Investieren birgt
 *   Verlustrisiken.“
 * - Affiliate- und Risikohinweise mindestens so groß wie der Text drumherum.
 */
export const FLATEX_VERWAHR = "exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs";
export const FLATEX_SPARPLAN_KOSTEN = "zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten";
export const FLATEX_RISIKO = "Investieren birgt Verlustrisiken.";

const FLATEX_DEPOT_ID = "flatex-depot";
const FLATEX_LINK = /^\/(out|weiter)\/flatex(-krypto|-at)?(\?|#|$)/;

export const istFlatexDepot = (id: string | undefined): boolean => id === FLATEX_DEPOT_ID;

/** Knopf zu flatex: Link `/out/flatex`, `/out/flatex-krypto` oder `/out/flatex-at` (Österreich: dieselben Pflichthinweise, Liste „AT / DE“ der financeAds-Mail vom 30.11.2026). `istFlatexDepot` bleibt bei der deutschen Depot-Zeile. */
export const istFlatexLink = (link: string | undefined): boolean => !!link && FLATEX_LINK.test(link);

/**
 * Die Pflichtzeile zu einem Wert der Tabelle, nur für das Depot von flatex: unter „Depotgebühr im Jahr“ die Fußnote zur
 * Verwahrgebühr, unter „Kosten ETF-Sparplan“ der Kostenhinweis. Sonst nichts.
 */
export const flatexWertHinweis = (anbieterId: string | undefined, key: string): string | undefined => {
  if (!istFlatexDepot(anbieterId)) return undefined;
  if (key === "depotgebuehr") return FLATEX_VERWAHR;
  if (key === "etfSparplanKosten") return FLATEX_SPARPLAN_KOSTEN;
  return undefined;
};
