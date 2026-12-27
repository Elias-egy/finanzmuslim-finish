import { geladeneSeiten } from "./geladen";
import type { AnbieterSeite } from "./typ";

/**
 * Alle Verkaufsseiten je Anbieter (LGA6). Eine neue Seite ist nur eine neue Datei `seiten/<land>-<anbieter>.ts`
 * (`export default` eine `AnbieterSeite`). Route, Vorrendern, noindex und Quellenkennungen folgen daraus.
 */
export const anbieterSeiten: AnbieterSeite[] = Object.entries(geladeneSeiten)
  .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
  .map(([, modul]) => modul.default);

export type { AnbieterSeite } from "./typ";

/** Alle SubIDs der Knöpfe aller Seiten (für src/lib/attribution.ts). */
export const anbieterSeitenQuellen = (): string[] =>
  anbieterSeiten.flatMap((s) => [
    ...(s.src ? [s.src.oben, s.src.mitte, s.src.ende] : []),
    ...(s.wege ?? []).flatMap((w) => [w.src.oben, w.src.ende]),
  ]);
