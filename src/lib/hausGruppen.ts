/**
 * Ein Platz je Haus (Elias VG21-03, 02.12.2026, Geschäftskonto: „Und warum die Top 9 von Vivid und N26 besetzt ist? Macht das wirklich Sinn?“).
 * Die Liste kommt schon in der Reihenfolge der Rangfolge. Der erste Eintrag eines Hauses ist sein bester Tarif und bekommt den Platz, alle weiteren
 * Tarife desselben Hauses stehen nicht mehr als eigene Plätze zwischen den Häusern, sondern als „Weitere Tarife“ am Platz des Hauses.
 * Die Reihenfolge der Häuser ist die Reihenfolge ihres besten Tarifs, die Noten steigen dadurch nie. Ohne `haus` zählt die Kennung als eigenes Haus.
 */
export type HausGruppe<T> = { haupt: T; weitere: T[] };

export const nachHaus = <T extends { id: string; haus?: string }>(sortiert: readonly T[]): HausGruppe<T>[] => {
  const gruppen = new Map<string, HausGruppe<T>>();
  for (const a of sortiert) {
    const schluessel = a.haus ?? a.id;
    const g = gruppen.get(schluessel);
    if (g) g.weitere.push(a);
    else gruppen.set(schluessel, { haupt: a, weitere: [] });
  }
  return [...gruppen.values()];
};
