import "@/test/landDaten";
import { cleanup, render } from "@testing-library/react";
import { readFileSync } from "node:fs";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Blog from "./Blog";
import Rechner from "./Rechner";
import Vergleiche from "./Vergleiche";
import VergleichDepot from "./VergleichDepot";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichKrypto from "./VergleichKrypto";
import VergleichMethodik from "./VergleichMethodik";
import VergleichScreener from "./VergleichScreener";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { weiterleitungen } from "@/data/routen";
import { absaetze } from "@/lib/absaetze";
import { weiterleitungsSeite } from "../../scripts/weiterleitung.mjs";

/**
 * SEO117 Runde 2, Technik (messung-runde2.md Abschnitt 5, Punkte 5, 7, 8, 15). Punkt 9 steht in zahlenKonsistenzSeo117.test.tsx, Punkt 6 in den
 * Tests der Beiträge (titleHauptwort in pruefeKopf) und in paket1Titel.test.tsx.
 */
describe("SEO117 R2 Technik", () => {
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
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  const zeige = (Seite: ComponentType, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    ).container;

  const SIEBEN: [string, ComponentType][] = [
    ["/vergleich/depot", VergleichDepot],
    ["/vergleich/girokonto", VergleichGirokonto],
    ["/vergleich/geschaeftskonto", VergleichGeschaeftskonto],
    ["/vergleich/etf-sparplan", VergleichEtfSparplan],
    ["/vergleich/edelmetalle", VergleichEdelmetalle],
    ["/vergleich/krypto", VergleichKrypto],
    ["/at/vergleich/girokonto", VergleichGirokonto],
  ];

  describe("P5: semantisches HTML der sieben Vergleichsseiten (gleiche Klassen, nur das Tag ändert sich)", () => {
    it.each(SIEBEN)("%s: main, article, header, footer, nav, section, aside, table, time, genau eine H1", (pfad, Seite) => {
      const c = zeige(Seite, pfad);
      expect(c.querySelectorAll("main").length).toBe(1);
      expect(c.querySelectorAll("article").length).toBe(1);
      expect(c.querySelector("main > article")).not.toBeNull();
      expect(c.querySelectorAll("header").length).toBeGreaterThanOrEqual(1);
      expect(c.querySelectorAll("nav").length).toBeGreaterThanOrEqual(1);
      expect(c.querySelectorAll("section").length).toBeGreaterThanOrEqual(3);
      expect(c.querySelectorAll("aside").length).toBeGreaterThanOrEqual(1);
      expect(c.querySelectorAll("table").length).toBeGreaterThanOrEqual(1);
      expect(c.querySelectorAll("h1").length).toBe(1);
      // „Aktualisiert am“ trägt das Datum als <time> mit Maschinenwert (zwei Stellen: Kopf und Kasten rechts).
      const zeiten = [...c.querySelectorAll("time")];
      expect(zeiten.length).toBeGreaterThanOrEqual(1);
      for (const t of zeiten) expect(t.getAttribute("datetime")).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    it("die Vergleichstabelle hat Kopf (header) und Angebotszeile (footer); jede Karte auf dem Handy hat Kopf und Fuß", () => {
      const c = zeige(VergleichGirokonto, "/vergleich/girokonto");
      expect(c.querySelectorAll("li > header").length).toBeGreaterThanOrEqual(5);
      expect(c.querySelectorAll("li > div > footer, li > footer").length).toBeGreaterThanOrEqual(5);
      expect(c.querySelectorAll("footer").length).toBeGreaterThan(5);
    });

    it("kein Tag mit eigener Browser-Schrift oder Außenabstand: die geänderten Tags tragen dieselben Klassen wie vorher als div", () => {
      // header, footer, article, section haben im Browser nur display: block, wie ein div. Tailwind-Preflight setzt Überschriften und Absätze auf 0 zurück.
      const c = zeige(VergleichDepot, "/vergleich/depot");
      const artikel = c.querySelector("article")!;
      expect(artikel.className).toContain("container");
      expect(artikel.className).toContain("flex");
    });
  });

  describe("P7: Ankertext der Startseite in den Brotkrumen", () => {
    const SEITEN: [string, ComponentType][] = [
      ...SIEBEN,
      ["/vergleiche", Vergleiche],
      ["/vergleiche/methodik", VergleichMethodik],
      ["/vergleich/screening-apps", VergleichScreener],
      ["/blog", Blog],
      ["/rechner", Rechner],
    ];
    it.each(SEITEN)("%s: der Link zur Startseite in den Brotkrumen heißt „finanzmuslim Startseite“, nie nur „Start“", (pfad, Seite) => {
      const c = zeige(Seite, pfad);
      const links = [...c.querySelectorAll('nav[aria-label="Brotkrumen"] a[href="/"]')];
      expect(links.length, pfad).toBeGreaterThanOrEqual(1);
      for (const a of links) {
        expect(a.textContent).toBe("finanzmuslim Startseite");
        // sichtbar bleibt „Start“, der Rest steht nur für Crawler und Screenreader da
        expect([...a.querySelectorAll(".sr-only")].map((x) => x.textContent).join("")).toBe("finanzmuslim seite");
      }
    });
    it("keine Brotkrume mit dem Linktext „Start“ allein", { timeout: 30000 }, () => {
      for (const [pfad, Seite] of SEITEN) {
        const c = zeige(Seite, pfad);
        for (const a of c.querySelectorAll("a")) expect((a.textContent ?? "").trim(), pfad).not.toBe("Start");
        cleanup();
      }
    });
  });

  describe("P8: lange Absätze auf /at/vergleich/girokonto", () => {
    it("absaetze teilt an Satzenden, verliert kein Wort und zerschneidet keinen Satz", () => {
      const text = "Basis: Preisblätter, gelesen am 23.11.2026. DKB mit den Belegen des deutschen Vergleichs. Auswahl angelehnt an Capitalo, Stand 12.11.2026. Weitere 15 Konten (VG21-03): Hypo Tirol, Bank Burgenland; bunq und Revolut aus ihren AGB.";
      const teile = absaetze(text, 12);
      expect(teile.length).toBeGreaterThan(1);
      expect(teile.join(" ")).toBe(text);
      for (const t of teile) expect(t).toMatch(/[.)]$/);
      expect(absaetze("Ein Satz.", 5)).toEqual(["Ein Satz."]);
      expect(absaetze("")).toEqual([]);
    });

    it("kein Absatz auf der Seite hat mehr als 100 Wörter (Semrush „Absätze zu lang“: vorher 219)", () => {
      const c = zeige(VergleichGirokonto, "/at/vergleich/girokonto");
      const lang = [...c.querySelectorAll("p")]
        .map((p) => (p.textContent ?? "").trim().split(/\s+/).length)
        .filter((n) => n > 100);
      expect(lang).toEqual([]);
      // der Quellenhinweis steht weiter vollständig im Quelltext (aufklappbar), nur in Absätzen
      const quellen = c.querySelector("details")!;
      expect(quellen.querySelectorAll("p").length).toBeGreaterThanOrEqual(3);
      expect(quellen.textContent).toContain("Habenzinssatz 0,000 % fix");
    });
  });

  describe("P15: /out/-Sprungseiten für Crawler", () => {
    it("robots.txt sperrt /out/ in jeder Gruppe, die Partnerlinks selbst bleiben (Weiterleitungsdateien existieren)", () => {
      const gruppen = readFileSync("public/robots.txt", "utf8").split(/^(?=User-agent:)/m).filter((g) => g.startsWith("User-agent:"));
      expect(gruppen.length).toBeGreaterThan(0);
      for (const g of gruppen) {
        expect(g).toMatch(/^Disallow: \/out\/$/m);
        expect(g).toMatch(/^Disallow: \/downloads\/v\/$/m);
        expect(g).not.toMatch(/^Disallow: \/$/m);
      }
      const out = weiterleitungen.filter((w) => w.von.startsWith("/out/"));
      expect(out.length).toBeGreaterThan(5);
    });

    it("jede /out/-Weiterleitung ist noindex und nofollow und führt per Refresh und Skript weiter", () => {
      for (const w of weiterleitungen.filter((x) => x.von.startsWith("/out/"))) {
        const html = weiterleitungsSeite(w.von, w.nach, w.seo);
        expect(html, w.von).toContain('<meta name="robots" content="noindex, nofollow">');
        expect(html, w.von).toContain("window.location.replace(");
        expect(html, w.von).toContain('http-equiv="refresh"');
        expect(w.seo, w.von).not.toBe(true);
      }
    });

    it("die Sitemap-Liste enthält keine /out/-Adresse (routen.ts)", async () => {
      const { alleRouten } = await import("@/data/routen");
      expect(alleRouten().filter((r) => r.pfad.startsWith("/out"))).toEqual([]);
    });
  });
});
