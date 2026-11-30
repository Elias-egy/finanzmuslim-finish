/**
 * robots-Tag der nicht indexierten Seiten beim Vorrendern (SEO92).
 *
 * Eigene Datei, damit ein Test sie laden kann: scripts/prerender.mjs startet beim Import den ganzen Build.
 * Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.6: /vorlagen/halal-anlagen bleibt aus dem Index, gibt aber
 * seine Links weiter („noindex, follow“). Alle anderen Seiten dieser Liste setzen weiter „noindex, nofollow“.
 */

/** Setzt robots auf noindex, egal was die Seite selbst gesetzt hat. Mit `folgen` auf „noindex, follow“. */
export const aufNoindex = (html, folgen = false) => {
  const robots = `<meta name="robots" content="${folgen ? "noindex, follow" : "noindex, nofollow"}">`;
  return /<meta name="robots"/.test(html)
    ? html.replace(/<meta name="robots" content="[^"]*">/, robots)
    : html.replace(/<head>/i, `<head>${robots}`);
};
