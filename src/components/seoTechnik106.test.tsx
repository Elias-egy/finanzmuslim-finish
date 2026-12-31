import "@/test/landDaten";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { LandWahl } from "@/components/land/LandWahl";
import { vergleichJsonLd } from "@/components/Seo";
import { anbieterAdresse } from "@/components/vergleich/VergleichsSeite";
import { weiterleitungen } from "@/data/routen";
import { landWechselAbfrage } from "@/lib/land";
import VergleichDepot from "@/pages/VergleichDepot";
import { weiterleitungsSeite } from "../../scripts/weiterleitung.mjs";

/* SEO106, Seitenprüfung 2 von Semrush (technik.md, SEO105): drei technische Fehler an der Quelle.
   1. Weiterleitungen trugen alle den Title „Weiterleitung“ (10 doppelte Title).
   2. Die ItemList der Vergleiche hatte je ListItem keine url (18 ungültige strukturierte Daten).
   3. Die Länderwahl gab Robotern Links mit ?land=de (hreflang-Konflikte, Kopien der Seiten). */

const zeige = (pfad: string, element: JSX.Element) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Routes>
        <Route path="*" element={element} />
      </Routes>
    </MemoryRouter>,
  );

describe("Weiterleitungen: eigener Title je Adresse (SEO106)", () => {
  const titel = (html: string) => /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? "";

  it("kein Title „Weiterleitung“ allein und kein Title doppelt über alle Weiterleitungen aus routen.ts", () => {
    expect(weiterleitungen.length).toBeGreaterThan(10);
    const alle = weiterleitungen.map((w) => titel(weiterleitungsSeite(w.von, w.nach, w.seo)));
    for (const t of alle) expect(t).not.toBe("Weiterleitung");
    const doppelt = alle.filter((t, i) => alle.indexOf(t) !== i);
    expect(doppelt).toEqual([]);
  });

  it("der Title nennt die alte Adresse, nie das Ziel (Partnerlinks), und escapt &", () => {
    const html = weiterleitungsSeite("/weiter/scalable", "https://www.awin1.com/cread.php?a=1&b=2", false);
    expect(titel(html)).toBe("Weiterleitung von /weiter/scalable");
    expect(titel(html)).not.toContain("awin1");
    expect(titel(weiterleitungsSeite("/a?x=1&y=2", "/b"))).toBe("Weiterleitung von /a?x=1&amp;y=2");
  });

  it("Meta-Refresh, Canonical auf das Ziel und noindex bleiben wie zuvor", () => {
    const html = weiterleitungsSeite("/out/bbbank", "/dein-investmentstart/bbbank", false);
    expect(html).toContain('<meta http-equiv="refresh" content="0; url=/dein-investmentstart/bbbank">');
    expect(html).toContain('<link rel="canonical" href="https://finanzmuslim.com/dein-investmentstart/bbbank">');
    expect(html).toContain('<meta name="robots" content="noindex, nofollow">');
    // mit seo: true gibt es kein noindex (Umzug einer indexierten Seite)
    expect(weiterleitungsSeite("/wissen/halal-etfs", "/blog/halal-etf", true)).not.toContain("noindex");
  });
});

describe("Vergleich: jedes ListItem der ItemList hat eine url (SEO106)", () => {
  const items = (daten: Record<string, unknown>[]) =>
    (daten.find((d) => d["@type"] === "ItemList")?.itemListElement ?? []) as { position: number; name: string; url?: string }[];

  it("vergleichJsonLd setzt die gegebene url, sonst die Adresse der Vergleichsseite", () => {
    const daten = vergleichJsonLd({
      titel: "T",
      beschreibung: "B",
      path: "/vergleich/x",
      faq: [],
      anbieter: [{ name: "A", url: "https://finanzmuslim.com/dein-investmentstart/a" }, { name: "B" }],
    });
    expect(items(daten)).toEqual([
      { "@type": "ListItem", position: 1, name: "A", url: "https://finanzmuslim.com/dein-investmentstart/a" },
      { "@type": "ListItem", position: 2, name: "B", url: "https://finanzmuslim.com/vergleich/x" },
    ]);
  });

  it("anbieterAdresse: interne Startseite des Partners, sonst nichts (nie ein erfundener Anker)", () => {
    expect(anbieterAdresse("/out/bbbank")).toBe("https://finanzmuslim.com/dein-investmentstart/bbbank");
    expect(anbieterAdresse(undefined)).toBeUndefined();
    expect(anbieterAdresse("/out/gibt-es-nicht")).toBeUndefined();
  });

  describe("fertig gerenderte Seiten", () => {
    beforeAll(() => {
      const leer = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      };
      vi.stubGlobal("ResizeObserver", leer);
      vi.stubGlobal("IntersectionObserver", leer);
    });
    afterEach(() => cleanup());

    it.each(["/vergleich/depot", "/at/vergleich/depot"])("%s: ItemList mit url an jedem Eintrag", (pfad) => {
      zeige(pfad, <VergleichDepot />);
      const ld = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap(
        (s) => JSON.parse(s.textContent ?? "[]") as Record<string, unknown>[],
      );
      const liste = items(ld);
      expect(liste.length).toBeGreaterThan(5);
      for (const eintrag of liste) {
        expect(eintrag.url, `${pfad} ${eintrag.name}`).toMatch(/^https:\/\/finanzmuslim\.com\//);
        expect(eintrag.url).not.toContain("?land=");
      }
    });
  });
});

describe("Länderwahl: Roboter bekommen keine Adresse mit ?land= (SEO106)", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  const hrefs = (pfad: string) => {
    const { container } = zeige(pfad, <LandWahl />);
    return [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
  };

  it("landWechselAbfrage: für Roboter nie ?land=, für Besucher weiter ?land=de bei Deutschland", () => {
    expect(landWechselAbfrage("", "de")).toBe("?land=de");
    expect(landWechselAbfrage("", "de", true)).toBe("");
    expect(landWechselAbfrage("?land=de&x=1", "de", true)).toBe("?x=1");
    expect(landWechselAbfrage("?land=de", "at", true)).toBe("");
  });

  it("Besucher: der Eintrag Deutschland trägt ?land=de wie bisher (stille Erkennung bleibt ausgeschaltet)", () => {
    expect(hrefs("/at/vergleich/depot")).toEqual(["/vergleich/depot?land=de", "/at/vergleich/depot", "/ch/vergleich/depot"]);
  });

  it("Googlebot, Prerender (HeadlessChrome) und Automation: keine Adresse mit ?land= in den Links, auch nicht auf der ?land=de-Kopie", () => {
    for (const ua of ["Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "Mozilla/5.0 HeadlessChrome/120.0 Safari/537.36"]) {
      vi.stubGlobal("navigator", { ...navigator, userAgent: ua, webdriver: false, languages: ["de-DE"], language: "de-DE" });
      expect(hrefs("/at/vergleich/depot")).toEqual(["/vergleich/depot", "/at/vergleich/depot", "/ch/vergleich/depot"]);
      cleanup();
      expect(hrefs("/vergleich/depot?land=de")).toEqual(["/vergleich/depot", "/at/vergleich/depot", "/ch/vergleich/depot"]);
      cleanup();
    }
    vi.stubGlobal("navigator", { ...navigator, userAgent: "Mozilla/5.0 Safari/604.1", webdriver: true, languages: ["de-DE"], language: "de-DE" });
    expect(hrefs("/at/vergleich/depot")).toEqual(["/vergleich/depot", "/at/vergleich/depot", "/ch/vergleich/depot"]);
  });
});
