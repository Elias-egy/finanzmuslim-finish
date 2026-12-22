/**
 * Punkte der Geschäftskonten nach der Methodik von Finanzfluss (DR32, 21.12.2026; vorher VG2 linear). Elias DR29-02: „Lass einfach nach den gleichen
 * Kriterien bewerten wie er“, DR30-02: Nummer eins mindestens 4,5. Methodik: Punktetabelle Finanzfluss (230 Punkte), im Vault
 * data/vergleiche-ausbau/dr30-geschaeftskonto/finanzfluss-methodik-2026-12-21.txt. Bei uns ohne Tagesgeld (Zinsprodukt, Elias: „über Zinsprodukte reden wir
 * gar nicht“) und ohne Kreditkarte: höchstens 206 Punkte, Höchstpunkte je Kriterium in `GESCHAEFT_FINANZ_MAX`.
 *
 * Stufen je Kriterium (Anteil der Höchstpunkte):
 *  - Kontoführung 40: 0 € alles, bis 6 € 6/7, bis 10 € 5/7, bis 14 € 4/7, bis 20 € 3/7, bis 30 € 2/7, bis 50 € 1/7, darüber 0.
 *  - Kosten je Buchung 20: 0 € alles, bis 0,10 € 3/4, bis 0,20 € 1/2, bis 0,30 € 1/4, darüber 0.
 *  - Freie Buchungen 16: unbegrenzt alles, ab 100 3/4, ab 20 1/2, ab 5 1/4, darunter 0.
 *  - Kartenzahlung in Fremdwährung 8: 0 % alles, bis 1 % 3/4, bis 2 % 1/2, bis 3 % 1/4, darüber 0.
 *  - Bargeld abheben 10: kostenlos alles, sonst 0. Freie Abhebung 10: mindestens eine im Monat kostenlos.
 *  - Bargeld einzahlen 8: kostenlos alles, kostenpflichtig die Hälfte, nicht möglich 0.
 *  - Debitkarte 14 (vorhanden) und Kosten der Debitkarte 6: 0 € alles, bis 2 € 2/3, bis 3 € 1/3, darüber 0.
 *  - Apple Pay und Google Pay je 3. Unterkonten 11: unbegrenzt alles, ab 20 3/4, ab 5 1/2, ab 1 1/4.
 *  - Zugriffsrechte 2. Weitere Nutzer 3: unbegrenzt alles, ab 10 2/3, ab 1 1/3.
 *  - Buchhaltung 7: DATEV und HBCI je 2, Lexware Office, SevDesk, Sonstige je 1. Eigenes Buchhaltungstool 2.
 *  - Ident 6: je Verfahren 2. Kontowechselservice 4. Kundenservice 9: Telefon 3, E-Mail 3, Chat 2, Filiale 1.
 *  - App-Bewertung 6: ab 4,5 alles, ab 4 2/3, ab 3 1/3. Einlagensicherung 18: Länderrating AAA alles, AA+ und AA 12, AA- 6, sonst 0; teilweise die Hälfte.
 */
import type { GeschaeftMerkmale } from "./geschaeftskontoMerkmale";

/** `"keine Angabe"`: Finanzfluss nennt keinen Wert (Wise Business), das zählt 0 Punkte, nichts wird geschätzt. */
export type Gebuehr = { euro: number } | { prozent: number } | "nicht möglich" | "Fremdbank" | "keine Angabe";

export type KostenEingabe = {
  /** Kontoführung im Monat in Euro. */
  kontofuehrung: number;
  /** Freie Buchungen im Monat, `"unbegrenzt"` oder eine Zahl. Jahreszahlen vorher durch 12 teilen. null: keine Angabe, 0 Punkte. */
  freieBuchungen: number | "unbegrenzt" | null;
  /** Preis je Buchung über die freien hinaus, in Euro. null: keine Angabe, 0 Punkte. */
  kostenBuchung: number | null;
  /** Debitkarte: Kosten im Monat in Euro, null heißt keine Debitkarte. */
  debitkarte: number | null;
  abheben: Gebuehr;
  einzahlen: Gebuehr;
  /** null: keine Angabe, 0 Punkte (VG3 KT Bank: Die Produktseite nennt keine Unterkonten). */
  unterkonten: number | "unbegrenzt" | null;
  /** Eine Anbindung je Eintrag. */
  buchhaltung: string[];
  einlagensicherung: "ja" | "teilweise" | "nein";
};

const runde = (x: number) => Math.round(x * 100) / 100;
/** Erste Stufe, deren Grenze der Wert nicht überschreitet; null zählt 0. */
const stufe = (x: number | null, stufen: Array<[number, number]>): number => {
  if (x === null) return 0;
  for (const [grenze, anteil] of stufen) if (x <= grenze + 1e-9) return anteil;
  return 0;
};
const ab = (x: number, stufen: Array<[number, number]>): number => stufen.find(([g]) => x >= g)?.[1] ?? 0;
const kostenlos = (g: Gebuehr): boolean => typeof g === "object" && ("euro" in g ? g.euro === 0 : g.prozent === 0);
const ANBINDUNG: Record<string, number> = { datev: 2, hbci: 2, "lexware office": 1, sevdesk: 1, sonstige: 1, papierkram: 1 };
const RATING: Record<string, number> = { AAA: 1, "AA+": 2 / 3, AA: 2 / 3, "AA-": 1 / 3 };

/** Die Punkte je Kriterium, Schlüssel wie in `GESCHAEFT_FINANZ_MAX`, höchstens so viel wie dort. */
export const geschaeftFinanzPunkte = (k: KostenEingabe, m: GeschaeftMerkmale, max: Record<string, number>): Record<string, number> => {
  const anb = new Set(k.buchhaltung.map((b) => b.trim().toLowerCase()).filter(Boolean));
  const buch = [...anb].reduce((s, b) => s + (ANBINDUNG[b] ?? 0), 0);
  const anteile: Record<string, number> = {
    kontofuehrung: stufe(k.kontofuehrung, [[0, 1], [6, 6 / 7], [10, 5 / 7], [14, 4 / 7], [20, 3 / 7], [30, 2 / 7], [50, 1 / 7]]),
    kostenBuchung: k.freieBuchungen === "unbegrenzt" ? 1 : stufe(k.kostenBuchung, [[0, 1], [0.1, 0.75], [0.2, 0.5], [0.3, 0.25]]),
    freieBuchungen: k.freieBuchungen === "unbegrenzt" ? 1 : k.freieBuchungen === null ? 0 : ab(k.freieBuchungen, [[100, 0.75], [20, 0.5], [5, 0.25]]),
    fremdwaehrung: stufe(m.fremdwaehrung, [[0, 1], [1, 0.75], [2, 0.5], [3, 0.25]]),
    abheben: kostenlos(k.abheben) && !m.gebuehrDanach ? 1 : 0,
    freieAbhebung: m.freieAbhebung || kostenlos(k.abheben) ? 1 : 0,
    einzahlen: kostenlos(k.einzahlen) ? 1 : typeof k.einzahlen === "object" ? 0.5 : 0,
    debitkarte: k.debitkarte === null ? 0 : 1,
    debitkarteKosten: stufe(k.debitkarte, [[0, 1], [2, 2 / 3], [3, 1 / 3]]),
    mobilesBezahlen: Math.min(1, new Set(m.mobil).size / 2),
    unterkonten: k.unterkonten === "unbegrenzt" ? 1 : k.unterkonten === null ? 0 : ab(k.unterkonten, [[20, 0.75], [5, 0.5], [1, 0.25]]),
    rechte: m.rechte ? 1 : 0,
    nutzer: m.nutzer === "unbegrenzt" ? 1 : ab(m.nutzer, [[10, 2 / 3], [1, 1 / 3]]),
    buchhaltung: Math.min(1, buch / 7),
    buchhaltungstool: anb.has("eigenes tool") ? 1 : 0,
    ident: Math.min(1, new Set(m.ident).size / 3),
    kontowechsel: m.wechsel ? 1 : 0,
    kundenservice: Math.min(1, (["Telefon", "E-Mail"].filter((x) => m.service.includes(x)).length * 3 + (m.service.includes("Chat") ? 2 : 0) + (m.service.includes("Filiale") ? 1 : 0)) / 9),
    app: m.app === null ? 0 : ab(m.app, [[4.5, 1], [4, 2 / 3], [3, 1 / 3]]),
    einlagensicherung: k.einlagensicherung === "nein" ? 0 : (RATING[m.rating ?? ""] ?? 0) * (k.einlagensicherung === "teilweise" ? 0.5 : 1),
  };
  return Object.fromEntries(Object.entries(max).map(([key, hoechst]) => [key, runde(hoechst * (anteile[key] ?? 0))]));
};

/** Teiler der Note wie bei Finanzfluss (dort 230 Punkte, geteilt durch 220): unsere 206 Punkte, geteilt durch 196. */
/** DR33: Summe 268 (Kontoführung 80, Unterkonten 33), Teiler 258. DR35 (Elias DR35-03): Kontoführung 60, Summe 248, Teiler 238, wie bei Finanzfluss Summe minus 10. */
export const GESCHAEFT_TEILER = 238;

/** Abzüge auf die Note (DR31-Bauplan, Elias DR30-02; „Zins offen“ seit DR34 ohne Abzug, für alle gleich): Dispo „teils“ (seit DR33 bei keinem Tarif; Dispo nur auf Antrag zählt als gut, Elias DR33-02), nur Kreditkarte je 0,25; laut Anbieter verzinst 1,5. */
export const GESCHAEFT_ABZUG = { dispoAufAntrag: 0.25, nurKreditkarte: 0.25, verzinst: 1.5 } as const;
