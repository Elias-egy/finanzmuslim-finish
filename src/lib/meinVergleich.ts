/**
 * Die Antworten hinter dem großen Vergleich (/check/vergleich), so sparsam wie möglich:
 *
 * - Das Dokument entsteht im Browser aus einem kurzen Code („k1.karte.grp-sparkasse“). Es gibt keinen Server, der ihn sieht.
 * - Im geteilten Link steht der Code hinter dem Rautezeichen. Diesen Teil einer Adresse schickt kein Browser an einen Server. Bevor die Messung startet,
 *   nimmt `nimmCodeAusAdresse` (vergleichAdresse.ts) ihn aus der Adresszeile (main.tsx), damit er auch nicht als „aktuelle Seite“ bei PostHog landet.
 * - Auf dem Gerät gespeichert wird erst, wenn jemand das Dokument anfordert (§ 25 Abs. 2 Nr. 2 TDDDG), und nur der Code mit dem Tag und den Häkchen.
 * - An Make und MailerLite gehen Vorname, Adresse und die Kennung „vergleich-girokonto“ oder „vergleich-depot“, nie eine Antwort und nie die Bank.
 * - Ein selbst eingetippter Bankname kommt nicht in den Code.
 */
import type { Anlage, Antworten, Betrag, Praef, Zahlung } from "@/data/halalFinanzCheckKern";
import { bankNachId, wahlVon, type BankWahl } from "@/data/bankSuche";
import { depotNachId, depotWahlVon, type DepotWahl } from "@/data/depotSuche";
import { CODE_FORM, VERGLEICH_PFAD } from "@/lib/vergleichAdresse";

export const VERGLEICH_SCHLUESSEL = "fm-mein-vergleich";
export type DokumentArt = "konto" | "depot";

const ZAHLUNG: readonly Zahlung[] = ["karte", "karte-bar", "bar"];
const ANLAGE: readonly Anlage[] = ["etf", "aktien", "gold", "offen"];
const PRAEF: readonly Praef[] = ["halal", "kosten", "mix"];
const BETRAG: readonly Betrag[] = ["unter50", "50bis200", "ueber200"];
const LEER = "-";

const aus = <T extends string>(liste: readonly T[], wert: string | undefined): T | undefined => liste.find((x) => x === wert);

/** Aus den Antworten der Code; null, wenn noch eine Antwort fehlt oder es um ein Geschäftskonto geht. */
export const codeAus = (a: Antworten): string | null => {
  const art = a.art ?? (a.ziel === "invest" ? "depot" : a.ziel === "konto" || a.ziel === "unsicher" || a.ziel === "beides" ? "konto" : undefined);
  if (art === "konto") return a.zahlung ? `k1.${a.zahlung}.${a.bank?.kind === "bank" ? a.bank.id : LEER}` : null;
  if (art === "depot" && a.hatDepot && a.anlage && a.praef) {
    const heute = a.depotHeute?.kind === "depot" ? a.depotHeute.id : LEER;
    return `d1.${a.hatDepot}.${a.anlage}.${a.praef}.${heute}.${a.betrag ?? LEER}`;
  }
  return null;
};

const bankAus = (id: string | undefined): BankWahl | undefined => {
  const b = id && id !== LEER ? bankNachId(id) : undefined;
  return b ? wahlVon(b) : undefined;
};
const depotAus = (id: string | undefined): DepotWahl | undefined => {
  const d = id && id !== LEER ? depotNachId(id) : undefined;
  return d ? depotWahlVon(d) : undefined;
};

/** Aus dem Code die Antworten; alles, was nicht passt, gilt als nicht da. */
export const antwortenAus = (code: string | null | undefined): Antworten | null => {
  if (!code || !CODE_FORM.test(code)) return null;
  const [art, ...t] = code.split(".");
  if (art === "k1") {
    const zahlung = aus(ZAHLUNG, t[0]);
    return zahlung ? { ziel: "konto", zahlung, bank: bankAus(t[1]) } : null;
  }
  const hatDepot = aus(["ja", "nein"] as const, t[0]);
  const anlage = aus(ANLAGE, t[1]);
  const praef = aus(PRAEF, t[2]);
  if (!hatDepot || !anlage || !praef) return null;
  return { ziel: "invest", hatDepot, anlage, praef, depotHeute: depotAus(t[3]), betrag: aus(BETRAG, t[4]) };
};

/** Der Code, mit dem das Dokument ohne bekannte Antworten startet (Link aus der Mail auf einem anderen Gerät). */
export const CODE_OHNE_ANTWORTEN: Record<DokumentArt, string> = { konto: "k1.karte.-", depot: "d1.nein.offen.mix.-.-" };

export const vergleichLink = (code: string, basis = "https://finanzmuslim.com") => `${basis}${VERGLEICH_PFAD}#v=${code}`;

export type GemerkterVergleich = { code: string; seit: string; erledigt: string[] };
type Speicher = Pick<Storage, "getItem" | "setItem" | "removeItem">;
const geraet = (): Speicher | null => {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
};

/** Girokonto und Depot stehen nebeneinander, der zuletzt angeforderte zuerst: Sonst öffnet die Mail zum Girokonto den Depot-Vergleich, sobald jemand beide Tests macht. */
const alleLesen = (s: Speicher | null): GemerkterVergleich[] => {
  try {
    const liste: unknown = JSON.parse(s?.getItem(VERGLEICH_SCHLUESSEL) ?? "null");
    if (!Array.isArray(liste)) return [];
    return (liste as (Partial<GemerkterVergleich> | null)[]).flatMap((d) =>
      d && typeof d.code === "string" && antwortenAus(d.code)
        ? [
            {
              code: d.code,
              seit: typeof d.seit === "string" ? d.seit : "",
              erledigt: Array.isArray(d.erledigt) ? d.erledigt.filter((x): x is string => typeof x === "string") : [],
            },
          ]
        : [],
    );
  } catch {
    return [];
  }
};

export const artVon = (code: string): DokumentArt => (code.startsWith("d1.") ? "depot" : "konto");

/** Mit `art` nur der Vergleich dieser Art, sonst der zuletzt angeforderte. */
export const vergleichLesen = (art?: DokumentArt, s: Speicher | null = geraet()): GemerkterVergleich | null =>
  alleLesen(s).find((v) => !art || artVon(v.code) === art) ?? null;

/** Erst nach der Anforderung des Dokuments. Neue Antworten fangen mit leeren Häkchen an. */
export const vergleichMerken = (code: string, erledigt?: string[], heute: Date = new Date(), s: Speicher | null = geraet()): GemerkterVergleich => {
  const alle = alleLesen(s);
  const alt = alle.find((v) => v.code === code);
  const g: GemerkterVergleich = {
    code,
    seit: alt?.seit || heute.toISOString().slice(0, 10),
    erledigt: erledigt ?? alt?.erledigt ?? [],
  };
  try {
    s?.setItem(VERGLEICH_SCHLUESSEL, JSON.stringify([g, ...alle.filter((v) => artVon(v.code) !== artVon(code))]));
  } catch {
    /* gesperrter Speicher: Das Dokument ist trotzdem offen, nur nicht gemerkt. */
  }
  return g;
};

/** Löscht beide Vergleiche: Wer „Von diesem Gerät löschen“ tippt, erwartet, dass nichts liegen bleibt. */
export const vergleichVergessen = (s: Speicher | null = geraet()): void => {
  try {
    s?.removeItem(VERGLEICH_SCHLUESSEL);
  } catch {
    /* nichts zu tun */
  }
};
