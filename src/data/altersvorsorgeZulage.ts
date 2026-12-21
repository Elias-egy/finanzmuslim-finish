/**
 * Zulage und Kapital im Altersvorsorgedepot (GS1 Nr. 6, 13.12.2026), Regeln wörtlich aus den Fragen und Antworten des Bundesfinanzministeriums zur Reform der
 * geförderten privaten Altersvorsorge (Stand der Seite 25.11.2026, gelesen am 13.12.2026):
 * https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html
 *
 * - Grundzulage: „bis zu einem jährlichen Eigenbeitrag von 360 Euro für jeden gesparten Euro vom Staat 50 Cent“, „Für weitere 1.440 Euro … (d. h. von 361 bis 1.800 Euro)
 *   erhalten Sie 25 Cent pro gesparten Euro“, also höchstens 540 € im Jahr.
 * - Kinderzulage: „für jedes Kind für jeden gesparten Euro bis zu einem Eigenbeitrag von 300 Euro 1 Euro“, höchstens 300 € je Kind.
 * - Berufseinsteigerbonus: einmalig 200 € bei Abschluss vor dem 25. Geburtstag.
 * - Voraussetzung für die Grundzulage: mindestens 120 € Eigenbeitrag im Jahr und unmittelbare Förderberechtigung.
 * - Höchstbetrag der Einzahlung 6.840 € im Jahr, davon werden bis zu 1.800 € gefördert.
 *
 * Das Kapital ist eine Rechnung mit einer Rendite, die der Nutzer wählt. Sie ist eine Annahme, keine Prognose, und rechnet ohne Kosten und ohne Steuer.
 */

export const BMF_FAQ = "https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html";

export const GRUNDZULAGE = {
  stufe1Bis: 360,
  stufe1Satz: 0.5,
  stufe2Bis: 1800,
  stufe2Satz: 0.25,
  /** 0,5 × 360 + 0,25 × 1.440 */
  hoechstens: 540,
} as const;
export const KINDERZULAGE = { eigenbeitragBis: 300, satz: 1, hoechstensJeKind: 300 } as const;
export const BERUFSEINSTEIGER_BONUS = 200;
export const MINDEST_EIGENBEITRAG_JAHR = 120;
export const HOECHSTBETRAG_EINZAHLUNG_JAHR = 6840;
export const GEFOERDERT_BIS_JAHR = 1800;

export type ZulageEingabe = {
  /** Eigenbeitrag im Monat in Euro */
  monat: number;
  /** Kinder, für die du Kindergeld bekommst */
  kinder: number;
  /** Du hast den 25. Geburtstag zu Beginn des Beitragsjahres noch nicht erreicht */
  unter25: boolean;
};

export type Zulage = {
  eigenbeitragJahr: number;
  gefoerdertJahr: number;
  grund: number;
  kind: number;
  /** Grund- plus Kinderzulage in jedem Jahr */
  laufendJahr: number;
  /** Einmalig im ersten Jahr */
  bonus: number;
  /** Mindest-Eigenbeitrag erreicht */
  erreicht: boolean;
};

const runde = (n: number) => Math.round(n * 100) / 100;

export const zulage = ({ monat, kinder, unter25 }: ZulageEingabe): Zulage => {
  const eigenbeitragJahr = Math.max(0, monat) * 12;
  const erreicht = eigenbeitragJahr >= MINDEST_EIGENBEITRAG_JAHR;
  const gefoerdertJahr = Math.min(eigenbeitragJahr, GEFOERDERT_BIS_JAHR);
  if (!erreicht) return { eigenbeitragJahr, gefoerdertJahr, grund: 0, kind: 0, laufendJahr: 0, bonus: 0, erreicht };
  const stufe1 = Math.min(gefoerdertJahr, GRUNDZULAGE.stufe1Bis) * GRUNDZULAGE.stufe1Satz;
  const stufe2 = Math.max(0, gefoerdertJahr - GRUNDZULAGE.stufe1Bis) * GRUNDZULAGE.stufe2Satz;
  const grund = runde(stufe1 + stufe2);
  const kind = runde(Math.max(0, Math.floor(kinder)) * Math.min(gefoerdertJahr, KINDERZULAGE.eigenbeitragBis) * KINDERZULAGE.satz);
  return { eigenbeitragJahr, gefoerdertJahr, grund, kind, laufendJahr: runde(grund + kind), bonus: unter25 ? BERUFSEINSTEIGER_BONUS : 0, erreicht };
};

export type KapitalEingabe = ZulageEingabe & {
  /** Jahre bis zum Rentenbeginn */
  jahre: number;
  /** Rendite im Jahr in Prozent (Annahme) */
  rendite: number;
};

export type Kapital = {
  zulage: Zulage;
  eigen: number;
  zulagen: number;
  /** Zinseszins und Wertzuwachs */
  ertrag: number;
  gesamt: number;
};

/**
 * Monatlich wird der Eigenbeitrag plus ein Zwölftel der Zulage eingezahlt, der Bonus liegt von Anfang an im Depot. Rendite je Monat aus der Rendite im Jahr,
 * ohne Kosten und ohne Steuer.
 */
export const kapital = (e: KapitalEingabe): Kapital => {
  const z = zulage(e);
  const monate = Math.max(0, Math.round(e.jahre * 12));
  const r = Math.max(-0.99, e.rendite / 100);
  const rm = Math.pow(1 + r, 1 / 12) - 1;
  const rate = e.monat + z.laufendJahr / 12;
  const wachstum = Math.pow(1 + rm, monate);
  const rentenfaktor = Math.abs(rm) < 1e-12 ? monate : (wachstum - 1) / rm;
  const gesamt = runde(rate * rentenfaktor + z.bonus * wachstum);
  const eigen = runde(e.monat * monate);
  const zulagen = runde((z.laufendJahr / 12) * monate + z.bonus);
  return { zulage: z, eigen, zulagen, ertrag: runde(gesamt - eigen - zulagen), gesamt };
};

/** Rendite im Jahr aus einem Wert über n Jahre („+75,47 %“ in 5 Jahren, justETF): (1 + Wert)^(1/n) − 1, in Prozent mit einer Nachkommastelle. */
export const renditeImJahr = (gesamtProzent: string, jahre: number): number | null => {
  const m = /^([+-]?)(\d+(?:,\d+)?)\s?%$/.exec(gesamtProzent.trim());
  if (!m) return null;
  const w = (m[1] === "-" ? -1 : 1) * Number(m[2].replace(",", ".")) / 100;
  return Math.round((Math.pow(1 + w, 1 / jahre) - 1) * 1000) / 10;
};
