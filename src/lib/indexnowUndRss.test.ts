import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { INDEXNOW_KEY, geaendert } from "../../scripts/indexnow-liste.mjs";
import { rssXml, pruefeRss } from "../../scripts/rss.mjs";
import { wissenBeitraege } from "@/data/wissenBeitraege";

/** B18 und B19 Paket 1 (Top-Level-Plan v2, Abschnitt 9). */
describe("IndexNow (B18)", () => {
  it("die Schlüsseldatei liegt in public/ und enthält genau den Schlüssel", () => {
    const pfad = `public/${INDEXNOW_KEY}.txt`;
    expect(existsSync(pfad)).toBe(true);
    expect(readFileSync(pfad, "utf8")).toBe(INDEXNOW_KEY);
    expect(INDEXNOW_KEY).toMatch(/^[a-f0-9]{32}$/);
  });

  it("gemeldet werden nur neue Adressen und Adressen mit geändertem lastmod", () => {
    const xml = (zeilen: [string, string][]) =>
      `<urlset>${zeilen.map(([loc, lm]) => `<url><loc>${loc}</loc><lastmod>${lm}</lastmod></url>`).join("")}</urlset>`;
    const live = xml([
      ["https://finanzmuslim.com/", "2026-12-01"],
      ["https://finanzmuslim.com/blog/nisab", "2026-11-01"],
    ]);
    const neu = xml([
      ["https://finanzmuslim.com/", "2026-12-01"],
      ["https://finanzmuslim.com/blog/nisab", "2026-12-05"],
      ["https://finanzmuslim.com/blog/trade-republic-halal", "2026-12-05"],
    ]);
    expect(geaendert(neu, live)).toEqual(["https://finanzmuslim.com/blog/nisab", "https://finanzmuslim.com/blog/trade-republic-halal"]);
    expect(geaendert(live, live)).toEqual([]);
  });
});

describe("RSS-Feed für /blog (B19)", () => {
  it("ist gültiges RSS 2.0 mit Titel, Link und Datum je Beitrag, alle Beiträge der Blog-Übersicht sind drin", () => {
    const xml = rssXml(wissenBeitraege);
    expect(pruefeRss(xml)).toEqual([]);
    const links = [...xml.matchAll(/<item>[\s\S]*?<link>([^<]+)<\/link>/g)].map((m) => m[1]);
    for (const b of wissenBeitraege.filter((x) => !x.bald)) {
      const pfad = b.pfad ?? `/blog/${b.slug}`;
      expect(links, pfad).toContain(`https://finanzmuslim.com${pfad}`);
    }
    // SEO116: /blog/trade-republic-alternative ist wieder eine eigene Seite und steht im Feed.
    expect(xml).toContain("https://finanzmuslim.com/blog/trade-republic-alternative");
  });
});
