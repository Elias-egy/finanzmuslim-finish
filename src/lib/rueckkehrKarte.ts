import { leseWahl } from "@/lib/messung";

/**
 * Merker für die Rückkehr von der norisbank (Entwurf a3, neu gefasst als r1 am 31.12.2026, Vault data/conversion/profis-2026-12-31/vorschlaege.md
 * Nr. 1): Wer auf einen Knopf der norisbank getippt hat, die Seite verlassen hat und wiederkommt, sieht an genau diesem Knopf eine Rückfrage. Der
 * Merker lebt im Speicher der Seite; das reicht, wenn der Browser sie beim Zurück aufhebt oder der Antrag in einem anderen Tab lag. Auf das
 * Gerät (sessionStorage, nur dieser Tab) kommt er wie bei der Messung nur nach „Alles erlauben“, dann übersteht er auch ein neues Laden.
 * Getrennt von `fm-absprung` in messung.ts, weil die Messung ihren Merker beim Zählen löscht.
 */
const SCHLUESSEL = "fm-rueckkehr";
/** Darunter war es ein Versehen, darüber hatte die Person Zeit für den Antrag. Eigene Festlegung (Vault data/conversion/persoenlich/konzept.md). */
export const KURZ_AB_SEKUNDEN = 10;
export const LANG_AB_SEKUNDEN = 120;

type Merker = { stelle: string; weg: number; mal: number; zu: boolean };
const LEER: Merker = { stelle: "", weg: 0, mal: 0, zu: false };

let imSpeicher: Merker | null = null;

const lies = (): Merker => {
  if (imSpeicher) return imSpeicher;
  try {
    // Nach einem Widerruf zählt ein alter Merker nicht mehr und wird entfernt.
    if (leseWahl() !== "ja") window.sessionStorage.removeItem(SCHLUESSEL);
    const roh = JSON.parse(window.sessionStorage.getItem(SCHLUESSEL) ?? "null") as Partial<Merker> | null;
    imSpeicher = { stelle: typeof roh?.stelle === "string" ? roh.stelle : "", weg: Number(roh?.weg) || 0, mal: Number(roh?.mal) || 0, zu: roh?.zu === true };
  } catch {
    imSpeicher = { ...LEER };
  }
  return imSpeicher;
};

const setze = (teil: Partial<Merker>): void => {
  imSpeicher = { ...lies(), ...teil };
  try {
    if (leseWahl() === "ja") window.sessionStorage.setItem(SCHLUESSEL, JSON.stringify(imSpeicher));
    else window.sessionStorage.removeItem(SCHLUESSEL);
  } catch {
    /* ohne Speicher gilt der Merker nur bis zum Neuladen */
  }
};

export const merkeBankTipp = (anbieter: string, stelle: string): void => {
  if (anbieter === "norisbank") setze({ stelle, weg: 0, mal: lies().mal + 1 });
};
export const merkeVerlassen = (jetzt: number = Date.now()): void => {
  const m = lies();
  if (m.stelle && !m.weg && !m.zu) setze({ weg: jetzt });
};
/** Einmal weggetippt, kommt die Rückfrage in dieser Sitzung nicht wieder. */
export const schliesseRueckkehr = (): void => setze({ zu: true });

export type Rueckkehr = { stelle: string; dauer: "kurz" | "lang" };
/** Wer zum zweiten Mal bei der Bank war, wird gleich nach dem Antrag gefragt. */
export const rueckkehr = (jetzt: number = Date.now()): Rueckkehr | null => {
  const m = lies();
  if (!m.stelle || !m.weg || m.zu) return null;
  const sekunden = (jetzt - m.weg) / 1000;
  if (sekunden < KURZ_AB_SEKUNDEN) {
    // Kam sofort zurück: zählt nicht, der nächste Weggang ohne neuen Tipp auch nicht.
    setze({ stelle: "", weg: 0, mal: Math.max(0, m.mal - 1) });
    return null;
  }
  return { stelle: m.stelle, dauer: sekunden > LANG_AB_SEKUNDEN || m.mal > 1 ? "lang" : "kurz" };
};
/** Nur für Tests: wie ein neues Laden der Seite. */
export const vergissSpeicher = (): void => {
  imSpeicher = null;
};
