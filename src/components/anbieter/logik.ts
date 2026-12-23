import { anbieterSeiten } from "@/data/anbieterSeiten";
import type { AnbieterSeite } from "@/data/anbieterSeiten/typ";
import { hausPlatzImVergleich, platzImVergleich } from "@/lib/platzImVergleich";

/** LGA6: Platz, Titel und Nummer 2 einer Verkaufsseite, gerechnet aus dem Vergleich. */

const IN_LAND = { de: "", at: " in Österreich", ch: " in der Schweiz" } as const;

/** Platz der Seite im Vergleich: Haus-Platz im Geschäftskonto (Vivid hat zwei Tarife vorn), sonst der Platz des Angebots. 0 bei `ohnePlatz`. */
export const platzDerSeite = (s: Pick<AnbieterSeite, "art" | "land" | "id" | "ohnePlatz">): number =>
  s.ohnePlatz ? 0 : s.art === "geschaeftskonto" ? hausPlatzImVergleich(s.art, s.land, s.id) : platzImVergleich(s.art, s.land, s.id);

/** Platz in der Zeile unter dem Titel („Platz 3 von 72“): die Stelle in der sichtbaren Reihe des Vergleichs, wie der Besucher sie dort zählt. Der Titel behält die Haus-Nummer (`platzDerSeite`). 0 bei `ohnePlatz`. */
export const platzZeileDerSeite = (s: Pick<AnbieterSeite, "art" | "land" | "id" | "ohnePlatz">): number => (s.ohnePlatz ? 0 : platzImVergleich(s.art, s.land, s.id));

/** Die Seite, die im selben Vergleich und Land auf Platz 2 steht, wenn es für sie eine Seite gibt. */
export const seiteAufPlatz2 = (s: AnbieterSeite, liste: AnbieterSeite[] = anbieterSeiten): AnbieterSeite | undefined =>
  liste.find((x) => x.pfad !== s.pfad && x.art === s.art && x.land === s.land && !x.ohnePlatz && platzDerSeite(x) === 2);

export const titelDerSeite = (s: AnbieterSeite): string => {
  if (s.ohnePlatz) return `Warum ${s.name}${IN_LAND[s.land]} zu dir passt.`;
  return `Warum ${s.name}${IN_LAND[s.land]} meine Nummer ${platzDerSeite(s)} ist.`;
};

