/**
 * SEO112 (Prüfer B, Regel „doppelte Frage“): Antworten der Vergleichs-FAQ dürfen einen Link auf die Heimat-Seite der Frage tragen, geschrieben als `[Linktext](/pfad)`.
 * `faqText` gibt den reinen Text ohne Klammern zurück (Schema und Test), `faqTeile` zerlegt die Antwort für die Anzeige.
 */
const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

export const faqText = (antwort: string): string => antwort.replace(LINK, "$1");

export type FaqTeil = { text: string; to?: string };

export const faqTeile = (antwort: string): FaqTeil[] => {
  const teile: FaqTeil[] = [];
  let letzter = 0;
  for (const m of antwort.matchAll(LINK)) {
    if (m.index! > letzter) teile.push({ text: antwort.slice(letzter, m.index) });
    teile.push({ text: m[1], to: m[2] });
    letzter = m.index! + m[0].length;
  }
  if (letzter < antwort.length) teile.push({ text: antwort.slice(letzter) });
  return teile;
};
