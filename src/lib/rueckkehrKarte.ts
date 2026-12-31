import { leseWahl } from "@/lib/messung";

/**
 * Merker für die Karte „Hat etwas nicht gepasst?“ (Entwurf a3, 31.12.2026): Wer auf den Knopf der norisbank getippt hat, die Seite verlassen
 * hat und wiederkommt, sieht sie einmal. Der Merker lebt im Speicher der Seite; das reicht, wenn der Browser sie beim Zurück aufhebt oder der
 * Antrag in einem anderen Tab lag. Auf das Gerät (sessionStorage, nur dieser Tab) kommt er wie bei der Messung nur nach „Alles erlauben“,
 * dann übersteht er auch ein neues Laden. Getrennt von `fm-absprung` in messung.ts, weil die Messung ihren Merker beim Zählen löscht.
 */
const SCHLUESSEL = "fm-rueckkehr";
type Merker = { getippt: boolean; weg: boolean; zu: boolean };
const LEER: Merker = { getippt: false, weg: false, zu: false };

let imSpeicher: Merker | null = null;

const lies = (): Merker => {
  if (imSpeicher) return imSpeicher;
  try {
    // Nach einem Widerruf zählt ein alter Merker nicht mehr und wird entfernt.
    if (leseWahl() !== "ja") window.sessionStorage.removeItem(SCHLUESSEL);
    const roh = JSON.parse(window.sessionStorage.getItem(SCHLUESSEL) ?? "null") as Partial<Merker> | null;
    imSpeicher = { getippt: roh?.getippt === true, weg: roh?.weg === true, zu: roh?.zu === true };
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

export const merkeBankTipp = (anbieter: string): void => {
  if (anbieter === "norisbank") setze({ getippt: true, weg: false });
};
export const merkeVerlassen = (): void => {
  const m = lies();
  if (m.getippt && !m.weg && !m.zu) setze({ weg: true });
};
/** Einmal weggetippt, kommt die Karte in dieser Sitzung nicht wieder. */
export const schliesseRueckkehr = (): void => setze({ zu: true });
export const istZurueck = (): boolean => {
  const m = lies();
  return m.getippt && m.weg && !m.zu;
};
/** Nur für Tests: wie ein neues Laden der Seite. */
export const vergissSpeicher = (): void => {
  imSpeicher = null;
};
