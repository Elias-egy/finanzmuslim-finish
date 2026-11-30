/**
 * lastmod der Sitemap = das Datum, das die Seite selbst zeigt (SEO92).
 *
 * Vorher nahm scripts/sitemap.mjs für jede Seite das git-Datum ihrer Quelldateien. Bei Beiträgen
 * wie „Aktualisiert 5. September 2026“ stand deshalb in der Sitemap der 26.11. oder 30.11., weil
 * sich die gemeinsame Vorlage (BeitragSeite.tsx) geändert hatte. Google vergleicht lastmod mit dem,
 * was es auf der Seite sieht, und misstraut dem Feld dauerhaft, wenn beides auseinanderliegt.
 *
 * Die Regel: Trägt die fertig gerenderte Seite ein dateModified im Schema (JSON-LD), ist genau
 * dieses Datum das lastmod. Dasselbe Datum steht sichtbar als „Aktualisiert“ auf der Seite, denn
 * beide kommen aus derselben Angabe (beitragJsonLd und BeitragSeite, Datenstand bei den Vergleichen).
 * Seiten ohne dateModified behalten das git-Datum aus scripts/sitemap.mjs.
 *
 * Warum aus dem gerenderten HTML und nicht aus den Quelldateien: Bei den Vergleichen entsteht das Datum
 * aus einem Datenstand und wird erst beim Rendern zusammengesetzt. Das HTML ist die eine Stelle, an der
 * Schema und sichtbarer Text schon feststehen. Genutzt wird das Ergebnis in scripts/prerender.mjs.
 */

/** Alle JSON-LD-Blöcke einer HTML-Datei als Objekte. Kaputtes JSON wird übersprungen. */
const schemaBloecke = (html) => {
  const bloecke = [];
  for (const m of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      bloecke.push(JSON.parse(m[1]));
    } catch {
      /* ein kaputter Block darf die Sitemap nicht verhindern */
    }
  }
  return bloecke;
};

/** Sammelt jedes dateModified in einem Schema-Baum (auch in @graph und verschachtelt). */
const dateModifiedSammeln = (knoten, aus = []) => {
  if (Array.isArray(knoten)) {
    knoten.forEach((k) => dateModifiedSammeln(k, aus));
  } else if (knoten && typeof knoten === "object") {
    for (const [schluessel, wert] of Object.entries(knoten)) {
      if (schluessel === "dateModified" && typeof wert === "string") aus.push(wert);
      else dateModifiedSammeln(wert, aus);
    }
  }
  return aus;
};

/**
 * Das dateModified der Seite als Datum ohne Uhrzeit (JJJJ-MM-TT), oder null.
 * Mehrere Angaben auf einer Seite: das jüngste gilt.
 */
export const dateModifiedAusHtml = (html) => {
  const daten = schemaBloecke(html)
    .flatMap((b) => dateModifiedSammeln(b))
    .map((d) => /^(\d{4}-\d{2}-\d{2})/.exec(d)?.[1])
    .filter(Boolean)
    .sort();
  return daten.length ? daten.at(-1) : null;
};

/**
 * Setzt in einer Sitemap bei jeder Adresse aus `datumJePfad` (Pfad zu JJJJ-MM-TT) das lastmod auf genau dieses
 * Datum. Gibt es schon ein lastmod, wird es ersetzt, sonst eingefügt. Alle anderen Adressen bleiben unverändert.
 * Liefert das neue XML und die Liste der Pfade, bei denen sich etwas geändert hat.
 */
export const lastmodAnwenden = (xml, datumJePfad) => {
  const geaendert = [];
  const neu = xml.replace(/  <url>\n[\s\S]*?  <\/url>\n/g, (block) => {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    if (!loc) return block;
    const pfad = new URL(loc).pathname.replace(/\/+$/, "") || "/";
    const datum = datumJePfad.get(pfad);
    if (!datum) return block;
    const alt = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    if (alt === datum) return block;
    geaendert.push({ pfad, alt: alt ?? null, neu: datum });
    return alt
      ? block.replace(/<lastmod>[^<]+<\/lastmod>/, `<lastmod>${datum}</lastmod>`)
      : block.replace(/(<loc>[^<]+<\/loc>\n)/, `$1    <lastmod>${datum}</lastmod>\n`);
  });
  return { xml: neu, geaendert };
};
