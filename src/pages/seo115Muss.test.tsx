import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Blog from "./Blog";
import Vergleiche from "./Vergleiche";
import { alleRouten, nichtIndexiert, weiterleitungen } from "@/data/routen";
import { ORGANISATION_KURZ, organizationJsonLd, startseiteJsonLd } from "@/components/Seo";

/*
 * SEO115 (07.12.2026), Muss und Soll aus Vault data/seo/seo115/ergebnis-muss-soll.md und 80-20-upgrades.md:
 * Muss 1 (/blog ohne Geldwort in H1 und Title), M5, M6, M8 (alte Adressen auf indexierte Ziele), M9 und Soll 8 (Title /vergleiche), M14 (ein Organization-Block).
 */
describe("SEO115 Muss und Soll", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
  });
  afterEach(cleanup);

  const zeige = (pfad: string, Seite: () => JSX.Element) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    );

  it("Muss 1: /blog trägt in H1 und Title kein Geldwort, das ein Einzelbeitrag besitzt", () => {
    const { container } = zeige("/blog", Blog);
    const h1 = container.querySelectorAll("h1");
    expect(h1.length).toBe(1);
    const grenze = /halal|anlegen|investier|geld halal|etf|aktien|zakat|konto|depot/i;
    expect(h1[0].textContent ?? "").not.toMatch(grenze);
    expect(document.title).not.toMatch(/halal|anlegen|investier|etf|aktien|konto|depot/i);
    expect(document.title.length).toBeLessThan(60);
  });

  it("M9 und Soll 8: Title von /vergleiche beginnt nicht mit „Halal Depot“, in allen Ländern unter 60 Zeichen", () => {
    for (const pfad of ["/vergleiche", "/at/vergleiche", "/ch/vergleiche"]) {
      zeige(pfad, Vergleiche);
      expect(document.title, pfad).not.toMatch(/^Halal Depot/i);
      expect(document.title.length, `${pfad}: ${document.title}`).toBeLessThan(60);
      cleanup();
    }
  });

  it("M5, M6, M8: die alten Adressen leiten ohne noindex auf eine indexierte Seite statt auf die Startseite oder eine noindex-Seite", () => {
    const sitemap = new Set(alleRouten().map((r) => r.pfad));
    const soll: Record<string, string> = {
      "/vorlagen/halal-anlagen": "/blog/halal-aktien",
      "/vorlagen/aktien-check": "/blog/halal-aktien",
      "/vorlagen/auto-abo-check": "/blog/auto-kaufen-ohne-zinsen",
      // SEO116 Hebel 2: beide Adressen sprangen auf die Startseite mit noindex
      "/vorlagen/top-100-halal-aktien": "/blog/halal-aktien",
      "/vorlagen/gold-check": "/blog/goldsparplan",
      // SEO118 Runde 14 (09.12.2026): /blog/halal-kredit ist frei, die alten Adressen gehen wieder dorthin (routen.ts wissenUmzug).
      "/wissen/halal-kredit-ohne-zinsen": "/blog/halal-kredit",
      "/blog/halal-kredit-ohne-zinsen": "/blog/halal-kredit",
    };
    for (const [von, nach] of Object.entries(soll)) {
      const w = weiterleitungen.find((x) => x.von === von);
      expect(w, von).toBeDefined();
      expect(w!.nach, von).toBe(nach);
      expect(w!.seo, von).toBe(true);
      expect(sitemap.has(nach), `${nach} fehlt in der Sitemap`).toBe(true);
      expect(nichtIndexiert, nach).not.toContain(nach);
    }
    // /vorlagen bleibt bei der Startseite (M6), M7 (/halal-guide) ist nicht angefasst.
    expect(weiterleitungen.find((x) => x.von === "/vorlagen")?.nach).toBe("/");
    expect(weiterleitungen.find((x) => x.von === "/halal-guide")?.nach).toBe("/guide");
  });

  it("M14: ein Organization-Block mit gleicher @id, denselben Profilen und Gründer mit ü auf Startseite und als Herausgeber", () => {
    expect(organizationJsonLd["@id"]).toBe(ORGANISATION_KURZ["@id"]);
    expect(organizationJsonLd.sameAs).toEqual(ORGANISATION_KURZ.sameAs);
    expect(organizationJsonLd.founder.jobTitle).toBe("Gründer von finanzmuslim");
    expect(ORGANISATION_KURZ.founder.jobTitle).toBe(organizationJsonLd.founder.jobTitle);
    expect(ORGANISATION_KURZ.sameAs.length).toBeGreaterThanOrEqual(4);
    const web = startseiteJsonLd.find((k) => k["@type"] === "WebSite") as { publisher: typeof ORGANISATION_KURZ };
    expect(web.publisher["@id"]).toBe(ORGANISATION_KURZ["@id"]);
    expect(JSON.stringify(startseiteJsonLd)).not.toContain("Gruender");
  });
});
