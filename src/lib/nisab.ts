import nisabDaten from "@/data/nisab.json";

/**
 * Nisab in Euro, gerechnet wie im Zakat Rechner: Preis je Gramm aus `src/data/nisab.json` mal Gramm.
 *
 * SEO106 Prüfung Fund 4: `nisabSilberEuro` in nisab.json ist abgeschnitten (805), der Rechner rundet 1,354 × 595 = 805,63
 * auf 806 €. Auf /zakat-rechner standen dadurch zwei Werte. Jede Seite, die den Nisab in Euro nennt, nimmt jetzt diese
 * Rechnung und zeigt sie mit derselben Rundung (`maximumFractionDigits: 0`) wie der Rechner. nisab.json bleibt unberührt,
 * sie wird außerhalb erzeugt.
 */
export const nisabEuro = (art: "gold" | "silber"): number =>
  art === "gold"
    ? nisabDaten.goldPreisJeGramm * nisabDaten.nisabGoldGramm
    : nisabDaten.silberPreisJeGramm * nisabDaten.nisabSilberGramm;
