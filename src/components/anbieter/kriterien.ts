import { brokerVergleich } from "@/data/brokerVergleich";
import { geschaeftskontoVergleich } from "@/data/geschaeftskontoVergleich";
import { girokontoVergleich } from "@/data/girokontoVergleich";
import type { AnbieterSeite } from "@/data/anbieterSeiten/typ";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { vergleichStand } from "@/lib/platzImVergleich";

/**
 * LGA6: Die Kriterien einer Verkaufsseite, gerechnet aus den Werten des Anbieters im Vergleich (`vergleichStand().zeilen`
 * und `anzeige`), nie von Hand getippt. Der Beleg zu jeder Zeile ist `quellen[key]` des Anbieters im Vergleich.
 */

export type KriterienZeile = {
  key: string;
  titel: string;
  /** Rechts in der Zeile: ein kurzer Wert, oder null (grüner Haken, oder bei `zusatz` nichts). */
  wert: string | null;
  /** Haken rechts statt Wert. */
  haken: boolean;
  /** Eine kurze Zeile unter dem Titel (lange Werte, eigene Zusätze der Seite). */
  zusatz?: string;
};

export type KriterienGruppe = { titel: string; zeilen: KriterienZeile[] };

/** Zeilen, die nie auf der Seite stehen: `geldautomaten` ist Zählwert, `fuerWen` und die drei Rechtsformen stehen unter „Für wen“. */
const WEG = new Set(["geldautomaten", "kapitalgesellschaft", "freiberufler", "gewerbe", "fuerWen"]);

/** Werte, die nichts versprechen und deshalb wegfallen (Verneinungen stehen nie auf einer Verkaufsseite). */
const NEGATIV = new Set(["nicht möglich", "kein sparplan", "nein", "nicht kaufbar", "nicht belegt", "nicht bestätigt"]);

const KOSTEN = new Set(["kontofuehrung", "girocard", "debitkarte", "depotgebuehr", "buchungen", "sepaKostenlos"]);
const BARGELD = new Set(["abhebungen", "bargeldEinzahlen", "abheben", "einzahlen"]);
const AUSLAND = new Set(["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen", "fremdwaehrung"]);
const HANDEL = new Set(["orderkosten", "etfSparplanKosten", "aktienSparplanKosten", "sparrate", "intervalle", "handelsplaetze"]);

export const GRUPPEN = ["Ohne Zinsen", "Halal-Anlagen", "Kosten", "Bargeld", "Im Ausland", "Handel", "Im Alltag"] as const;

/** Ab dieser Länge steht der Wert als Zusatzzeile unter dem Titel statt rechts. */
const LANG = 24;

/** Der Anbieter der Seite so, wie der Vergleich ihn führt (auch bei `ohnePlatz`, etwa Accountable: sichtbar im Vergleich, Seite ohne Platz auf Elias' Wort). Nur wenn er in der sichtbaren Reihe fehlt, kommt er aus der ganzen Liste. */
export const anbieterDerSeite = (seite: Pick<AnbieterSeite, "art" | "land" | "id" | "ohnePlatz">, id: string = seite.id): RohAnbieter | undefined => {
  const reihe = vergleichStand(seite.art, seite.land).reihe;
  const gefunden = reihe.find((a) => a.id === id);
  if (gefunden || !seite.ohnePlatz || seite.land !== "de") return gefunden;
  const liste = seite.art === "girokonto" ? girokontoVergleich : seite.art === "depot" ? brokerVergleich : geschaeftskontoVergleich;
  return liste.find((a) => a.id === id);
};

/** Wert so, wie ihn die Länderliste anzeigt (Zählwert gegen Wort). */
export const angezeigterWert = (seite: Pick<AnbieterSeite, "art" | "land">, a: RohAnbieter, key: string): RohAnbieter["werte"][string] | undefined => {
  const roh = a.werte[key];
  const regel = vergleichStand(seite.art, seite.land).anzeige?.[key];
  return typeof roh === "string" && regel?.[roh] ? regel[roh] : roh;
};

const bereinigen = (text: string, key: string): string => {
  let t = text.trim();
  // „4,7 / 5“ als „4,7 von 5“, auch mitten im Text („4,8 / 5 (iOS), 4,3 / 5 (Android)“)
  if (/^app/i.test(key)) t = t.replace(/(\d)\s*\/\s*5\b/g, "$1 von 5");
  return mitFestemLeerzeichen(t);
};

/** Geschütztes Leerzeichen zwischen Zahl und Einheit (nur Darstellung): „0€“ → „0 €“, „1,5%“ → „1,5 %“, „4 CHF“. */
export const mitFestemLeerzeichen = (text: string): string => text.replace(/(\d)[ \u00a0]?(€|%|CHF\b)/g, "$1\u00a0$2");

const gruppeVon = (key: string, gruppe: string, art: string): (typeof GRUPPEN)[number] => {
  if (gruppe === "halal") return art === "ampel" ? "Ohne Zinsen" : "Halal-Anlagen";
  if (KOSTEN.has(key)) return "Kosten";
  if (BARGELD.has(key)) return "Bargeld";
  if (AUSLAND.has(key)) return "Im Ausland";
  if (HANDEL.has(key)) return "Handel";
  return "Im Alltag";
};

export const kriterienGruppen = (seite: AnbieterSeite, anbieter: RohAnbieter): KriterienGruppe[] => {
  const stand = vergleichStand(seite.art, seite.land);
  const nach = new Map<string, KriterienZeile[]>(GRUPPEN.map((g) => [g, []]));
  for (const z of stand.zeilen) {
    if (z.key.startsWith("__") || WEG.has(z.key) || z.gruppe === "platz") continue;
    const wert = angezeigterWert(seite, anbieter, z.key);
    if (wert === null || wert === undefined || wert === false) continue;
    const gruppe = gruppeVon(z.key, z.gruppe, z.art);
    const eigen = seite.zusaetze?.[z.key];
    let zeile: KriterienZeile | null = null;
    if (z.art === "ampel") {
      // Nur „gut“ ist ein Haken; gelb, rot und offen stehen nicht auf einer Verkaufsseite.
      if (wert === "gut") zeile = { key: z.key, titel: z.label, wert: null, haken: true, zusatz: eigen };
    } else if (wert === true) {
      zeile = { key: z.key, titel: z.label, wert: null, haken: true, zusatz: eigen };
    } else if (typeof wert === "string") {
      // Der Bruch „x von y“ wird am ROHWERT geprüft, vor der Anzeige-Übersetzung der Länderliste (die macht aus „0 von 1“ ein
      // „nicht kaufbar“ und aus „10 von 10“ ein „Alle 10 Halal-ETFs“): bei x = 0 fällt die Zeile weg, sonst bleibt nur der Haken.
      const roh = anbieter.werte[z.key];
      const bruch = typeof roh === "string" ? roh.trim().match(/^(\d+) von (\d+)\b/) : null;
      if (bruch && Number(bruch[1]) === 0) continue;
      const text = bereinigen(wert, z.key);
      if (!text || NEGATIV.has(text.toLowerCase()) || /^0 von\b/.test(text)) continue;
      if (z.gruppe === "halal" && (bruch || /^\d+ von \d+\b/.test(text))) {
        // Halal-Anlagen: nur der Haken, ohne Zahl.
        zeile = { key: z.key, titel: z.label, wert: null, haken: true, zusatz: eigen };
      } else if (text.length > LANG) {
        zeile = { key: z.key, titel: z.label, wert: null, haken: false, zusatz: eigen ? `${text}${/[.!?]$/.test(text) ? "" : "."} ${eigen}` : text };
      } else {
        zeile = { key: z.key, titel: z.label, wert: text, haken: false, zusatz: eigen };
      }
    }
    if (zeile) nach.get(gruppe)!.push(zeile);
  }
  return GRUPPEN.map((g) => ({ titel: g as string, zeilen: nach.get(g)! })).filter((g) => g.zeilen.length > 0);
};

/** „Freiberufler, Gewerbe, GbR“ → „Freiberufler, Gewerbe und GbR“ (Aufzählungen mit „und“). */
export const aufzaehlung = (liste: string): string => {
  const t = liste.split(", ").filter(Boolean);
  return t.length < 2 ? t.join("") : `${t.slice(0, -1).join(", ")} und ${t[t.length - 1]}`;
};
