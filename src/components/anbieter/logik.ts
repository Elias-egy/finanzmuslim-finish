import { anbieterSeiten } from "@/data/anbieterSeiten";
import type { AnbieterSeite } from "@/data/anbieterSeiten/typ";
import { hausPlatzImVergleich, platzImVergleich, vergleichStand } from "@/lib/platzImVergleich";

/** LGA6: Platz, Titel und Nummer 2 einer Verkaufsseite, gerechnet aus dem Vergleich. */

const IN_LAND = { de: "", at: " in Österreich", ch: " in der Schweiz" } as const;

/** Platz der Seite im Vergleich: Haus-Platz im Geschäftskonto (Vivid hat zwei Tarife vorn), sonst der Platz des Angebots. 0 bei `ohnePlatz`. */
export const platzDerSeite = (s: Pick<AnbieterSeite, "art" | "land" | "id" | "ohnePlatz">): number =>
  s.ohnePlatz ? 0 : s.art === "geschaeftskonto" ? hausPlatzImVergleich(s.art, s.land, s.id) : platzImVergleich(s.art, s.land, s.id);

/**
 * Zahl in der Zeile unter dem Titel („Platz 2 von 18“): dieselbe Zählweise wie der Titel. Wo der Titel nach Häusern zählt
 * (Geschäftskonto, `platzDerSeite`), zählt auch die Gesamtzahl Häuser, sonst nach Tarifen des Vergleichs (`anzahl`).
 * So steht „meine Nummer 2“ nie über „Platz 3 von 72“.
 */
export const anzahlFuerPlatz = (s: Pick<AnbieterSeite, "art" | "land">): number => {
  const stand = vergleichStand(s.art, s.land);
  if (s.art !== "geschaeftskonto") return stand.anzahl;
  return new Set(stand.reihe.map((a) => a.haus ?? a.id)).size;
};

/** Die Seite, die im selben Vergleich und Land auf Platz 2 steht, wenn es für sie eine Seite gibt. */
export const seiteAufPlatz2 = (s: AnbieterSeite, liste: AnbieterSeite[] = anbieterSeiten): AnbieterSeite | undefined =>
  liste.find((x) => x.pfad !== s.pfad && x.art === s.art && x.land === s.land && !x.ohnePlatz && platzDerSeite(x) === 2);

export const titelDerSeite = (s: AnbieterSeite): string => {
  if (s.ohnePlatz) return `Warum ${s.name}${IN_LAND[s.land]} zu dir passt.`;
  return `Warum ${s.name}${IN_LAND[s.land]} meine Nummer ${platzDerSeite(s)} ist.`;
};

