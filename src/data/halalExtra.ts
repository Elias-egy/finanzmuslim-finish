/**
 * Halal-Extra (VL1, 06.12.2026). Elias, NP3-06: „Bonus in den Stern“ für die KT Bank mit Islamic Konto und für comdirect mit VL, „in der
 * Methodik angeben“; VL1-02 nach dem Vorschlag in Finanzmuslim intern: „Ja, Methodiken, Seite, alles immer natürlich mit upgraden, das macht
 * schon Sinn.“ (Vault raw/2026-12-06-elias-np3-06-zwei-sitzungen-vl-comdirect-sonderbonus-ranking.md, raw/2026-12-06-elias-vl1-02-ja-halal-extra-vl-guide-kampagne.md).
 *
 * Die Regel, für alle gleich und offen in der Methodik: Wer ein Halal-Angebot hat, das es in diesem Vergleich bei höchstens zwei Anbietern gibt,
 * bekommt 0,5 Punkte auf die Note (höchstens 5). Geld des Anbieters zählt dafür nie: Die KT Bank zahlt uns nichts.
 * Ersetzt Elias 25.11.2026 zur KT Bank (VG8-04): „Es bleibt trotzdem hinten.“
 *
 * comdirect und finvesto stehen nicht in der Liste: Die FNZ Bank, die beide VL-Depots führt, zeigt bei allen zehn Halal-ETFs „VL-fähig Nein“
 * (portal.fnz.de/finvesto-md/p/Fonds/IE00B296QM64, 06.12.2026; Finanzfluss nennt das falsch). VL-fähig ist nur der Halal-Fonds Comgest Growth
 * Europe S (IE00B4ZJ4634). Ob VL in diesen Fonds ein Extra bekommt, entscheidet Elias.
 *
 * Jeder Eintrag nennt, was das Angebot ist, und den Beleg. Ohne Beleg kein Eintrag.
 *
 * Seit Release 2 (08.12.2026) gibt es für Depots eine eigene Regel: +0,5 für belegte vermögenswirksame Leistungen (`src/data/vlAngebot.ts`, Regel 22). Sie
 * ersetzt diese Liste nicht und rechnet getrennt; ein Depot darf in beiden Listen nicht stehen, sonst bekäme es 1,0 (Test `vlAngebot.test.ts`). Die Aussage der
 * FNZ Bank oben (kein Halal-ETF VL-fähig) bleibt ein Beleg über die Papiere, nicht über das Depot: ob comdirect oder finvesto ein VL-Angebot haben, entscheidet
 * der Beleg in `vlAngebot.ts`.
 */
export const HALAL_EXTRA_PUNKTE = 0.5;

export type HalalExtraEintrag = {
  /** Was das seltene Halal-Angebot ist, ein Satz für den Leser. */
  angebot: string;
  beleg: { url: string; stand: string; hinweis: string };
};

const KT_BELEG = {
  url: "https://www.kt-bank.de/",
  stand: "06.12.2026",
  hinweis: "KT Bank: „Wertekonform, transparent und geprüft von einem unabhängigen Ethikrat“, Menü „Islamic Banking“.",
};

export const HALAL_EXTRA: Readonly<Record<string, HalalExtraEintrag>> = {
  "kt-bank-girokonto": { angebot: "Islamic Banking mit eigenem Ethikrat, das hat sonst keine Bank im Vergleich.", beleg: KT_BELEG },
  "kt-bank-geschaeftskonto": { angebot: "Islamic Banking mit eigenem Ethikrat, das hat sonst keine Bank im Vergleich.", beleg: KT_BELEG },
};

/** Welche Vergleiche das Extra rechnen. Edelmetall, Krypto, Steuer und Screener nicht: Dort hat kein Angebot ein seltenes Halal-Merkmal. */
export const HALAL_EXTRA_KATEGORIEN: ReadonlySet<string> = new Set(["depot", "girokonto", "geschaeftskonto"]);

export const halalExtraFuer = (kategorie: string, id: string): number =>
  HALAL_EXTRA_KATEGORIEN.has(kategorie) && HALAL_EXTRA[id] ? HALAL_EXTRA_PUNKTE : 0;
