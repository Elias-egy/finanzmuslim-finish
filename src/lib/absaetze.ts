/**
 * Teilt einen langen Text an Satzenden in Absätze (SEO117 Runde 2, Punkt 8: Semrush „Absätze zu lang“). Ein Satz wird nie zerschnitten,
 * der Wortlaut bleibt, nur die Absatzgrenzen kommen dazu. Ein Absatz wird geschlossen, sobald er `maxWorte` erreicht.
 */
const worte = (t: string) => t.split(/\s+/).filter(Boolean).length;

export const absaetze = (text: string, maxWorte = 45): string[] => {
  const saetze = text.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜ„"(])/).map((s) => s.trim()).filter(Boolean);
  const aus: string[] = [];
  let aktuell = "";
  for (const satz of saetze) {
    if (aktuell && worte(aktuell) + worte(satz) > maxWorte) {
      aus.push(aktuell);
      aktuell = satz;
    } else {
      aktuell = aktuell ? `${aktuell} ${satz}` : satz;
    }
  }
  if (aktuell) aus.push(aktuell);
  return aus;
};
