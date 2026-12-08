/**
 * Vermögenswirksame Leistungen (Elias, 08.12.2026, SEO115-16, wörtlich: „Alle Anbieter, die vermögenswirksame Leistungen haben … wird auch in der Methodik
 * gesagt, 0,5 Note verbessert. Also das ist ein Riesenpunkt.“, Vault raw/2026-12-08-elias-seo115-16-methodik-entscheidung-sbroker-flatex-vl.md).
 *
 * Die Regel, für alle gleich: Ein Depot mit belegtem Angebot für vermögenswirksame Leistungen bekommt 0,5 Punkte auf die Note. Die angezeigte Note
 * ist höchstens 5,0, die Reihenfolge richtet sich nach der Note ohne diese Kappung. Geld des Anbieters zählt dafür nie.
 *
 * Ohne Beleg kein Eintrag. Ein Eintrag nennt die Adresse, den Stand und ein wörtliches Zitat des Anbieters. Stand 08.12.2026: Elias hat entschieden, dass
 * noch kein Depot das Extra bekommt, weil keines belegt ist. Die Liste bleibt leer, bis ein Beleg vorliegt.
 */
export const VL_PUNKTE = 0.5;

export type VlAngebot = {
  /** Was der Anbieter anbietet, ein Satz für den Leser. */
  angebot: string;
  beleg: {
    /** Adresse der Seite des Anbieters, auf der das Angebot steht. */
    url: string;
    /** Tag, an dem die Seite gelesen wurde, TT.MM.JJJJ. */
    stand: string;
    /** Wörtliches Zitat des Anbieters. */
    zitat: string;
  };
};

/** Schlüssel ist die id des Depots in `brokerVergleich`. */
export const VL_ANGEBOT: Readonly<Record<string, VlAngebot>> = {};

export const vlAngebotFuer = (id: string): VlAngebot | undefined => VL_ANGEBOT[id];
