/* Weiterleitungsseite fuer den Prerender, eigene Datei, damit ein Test sie laden kann, ohne den Bau zu starten. */

/**
 * Winzige Weiterleitungsseite. Ein statischer Hoster kann kein 301, deshalb
 * schickt eine Meta-Angabe weiter und ein Skript dahinter uebernimmt die
 * Abfrageparameter. Ohne das ginge bei /out/name das ?src= verloren, und dann
 * weiss niemand mehr, aus welchem Guide der Klick kam.
 *
 * SEO106 (Seitenpruefung 2 von Semrush): Jede Weiterleitung traegt einen eigenen Title mit der alten Adresse. Vorher hiessen alle
 * zehn „Weiterleitung“ (6 „doppelter Title“). Das Ziel steht nicht im Title: Bei /weiter/ ist es ein Partnerlink, und mehrere
 * Weiterleitungen fuehren auf dasselbe Ziel (zum Beispiel alle entfernten Freebies auf „/“).
 */
export const weiterleitungsSeite = (von, nach, seo = false) => {
  /* Externes Ziel (/weiter/<kurzname> zum Partnerlink): kein Canonical auf finanzmuslim.com, nie indexieren, und die
     Abfrageparameter der eigenen Adresse gehoeren nicht an den Partner. Der Link steht bewusst nicht als <a href>,
     weil Werbeblocker einen Link auf financeads.net/tc.php verstecken. */
  const extern = /^https?:\/\//.test(nach);
  const kopf = extern
    ? '<meta name="robots" content="noindex, nofollow">\n'
    : `${seo ? "" : '<meta name="robots" content="noindex, nofollow">\n'}<link rel="canonical" href="https://finanzmuslim.com${nach}">\n`;
  const skript = extern
    ? `window.location.replace(${JSON.stringify(nach)});`
    : `var ziel = ${JSON.stringify(nach)};
    var such = window.location.search;
    if (such) ziel += (ziel.indexOf("?") === -1 ? "?" : "&") + such.slice(1);
    window.location.replace(ziel);`;
  const titel = `Weiterleitung von ${von}`.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const hinweis = extern ? "<p>Weiter zum Anbieter …</p>" : `<p>Weiter zu <a href="${nach}">${nach}</a></p>`;
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
${kopf}<meta http-equiv="refresh" content="0; url=${nach.replace(/&/g, "&amp;")}">
<title>${titel}</title>
<script>
  (function () {
    ${skript}
  })();
</script>
</head>
<body>
${hinweis}
</body>
</html>
`;
};
