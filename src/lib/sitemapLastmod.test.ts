import { describe, expect, it } from "vitest";
// Reines Node-Modul, das der Build (scripts/prerender.mjs) genauso lädt.
import { dateModifiedAusHtml, lastmodAnwenden } from "../../scripts/sitemap-lastmod.mjs";

/**
 * lastmod der Sitemap = Datum, das die Seite selbst zeigt (SEO92).
 * Vorher stand bei „Aktualisiert 5. September 2026“ das git-Datum der gemeinsamen Vorlage (26.11. oder 30.11.).
 */
const seite = (schema: unknown) =>
  `<html><head><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body></body></html>`;

describe("dateModifiedAusHtml", () => {
  it("liest dateModified eines Beitrags als Datum ohne Uhrzeit", () => {
    const html = seite({ "@context": "https://schema.org", "@type": "Article", dateModified: "2026-09-05" });
    expect(dateModifiedAusHtml(html)).toBe("2026-09-05");
  });

  it("schneidet die Uhrzeit ab", () => {
    const html = seite({ "@type": "Article", dateModified: "2026-11-26T09:00:00+01:00" });
    expect(dateModifiedAusHtml(html)).toBe("2026-11-26");
  });

  it("findet dateModified auch in @graph und verschachtelt", () => {
    const html = seite({ "@graph": [{ "@type": "Organization" }, { "@type": "WebPage", mainEntity: { dateModified: "2026-10-12" } }] });
    expect(dateModifiedAusHtml(html)).toBe("2026-10-12");
  });

  it("nimmt bei mehreren Angaben die jüngste", () => {
    const html = seite([{ dateModified: "2026-09-01" }, { dateModified: "2026-10-01" }]);
    expect(dateModifiedAusHtml(html)).toBe("2026-10-01");
  });

  it("gibt null zurück, wenn die Seite kein dateModified hat oder das JSON kaputt ist", () => {
    expect(dateModifiedAusHtml(seite({ "@type": "WebPage" }))).toBeNull();
    expect(dateModifiedAusHtml('<script type="application/ld+json">{kaputt</script>')).toBeNull();
    expect(dateModifiedAusHtml("<html></html>")).toBeNull();
  });
});

describe("lastmodAnwenden", () => {
  const xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset>\n' +
    "  <url>\n    <loc>https://finanzmuslim.com/blog/gharar</loc>\n    <lastmod>2026-11-30</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>\n" +
    "  <url>\n    <loc>https://finanzmuslim.com/blog/nisab</loc>\n    <changefreq>monthly</changefreq>\n  </url>\n" +
    "  <url>\n    <loc>https://finanzmuslim.com/rechner</loc>\n    <lastmod>2026-11-20</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>\n" +
    "</urlset>\n";

  it("ersetzt das git-Datum durch das Seitendatum, fügt fehlende ein und lässt andere Seiten in Ruhe", () => {
    const { xml: neu, geaendert } = lastmodAnwenden(
      xml,
      new Map([
        ["/blog/gharar", "2026-09-05"],
        ["/blog/nisab", "2026-09-05"],
      ]),
    );
    expect(neu).toContain("<loc>https://finanzmuslim.com/blog/gharar</loc>\n    <lastmod>2026-09-05</lastmod>");
    expect(neu).toContain("<loc>https://finanzmuslim.com/blog/nisab</loc>\n    <lastmod>2026-09-05</lastmod>");
    expect(neu).toContain("<lastmod>2026-11-20</lastmod>");
    expect(neu).not.toContain("2026-11-30");
    expect(geaendert.map((g: { pfad: string }) => g.pfad)).toEqual(["/blog/gharar", "/blog/nisab"]);
  });

  it("ändert nichts, wenn das Datum schon stimmt", () => {
    const { xml: neu, geaendert } = lastmodAnwenden(xml, new Map([["/blog/gharar", "2026-11-30"]]));
    expect(neu).toBe(xml);
    expect(geaendert).toEqual([]);
  });
});
