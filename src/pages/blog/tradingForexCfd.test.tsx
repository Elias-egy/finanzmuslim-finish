import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradingForexCfd, { DATEN_AUSSAGEN, META, TITEL, TITLE_TAG } from "../wissen/TradingForexCfd";
import { pruefeAufrufe, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";

/** SEO107 Nacht, Bau-Helfer W3 (L27): Erklärer „Ist Trading haram?“ im neuen Design, Art 3.4 nach 05-system.md. */
describe("/blog/trading-forex-cfd", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => {
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/trading-forex-cfd"]}>
        <TradingForexCfd />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title und H1, ein H1, Title unter 60, Meta 150 bis 160, Rubrik Depot", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Ist Trading haram?")).toBe(true);
    expect(TITLE_TAG.startsWith("Ist Trading haram?")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITEL).toMatch(/Daytrading/);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 05\.09\.2026.*Aktualisiert 06\.12\.2026/);
  });

  it("Antwort zuerst: erster Absatz mit Hauptwort, Name und Zahl, unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    const p = c.querySelector("[data-antwort-zuerst]")!;
    const t = (p.textContent ?? "").replace(/ /g, " ");
    expect(c.querySelector('[data-vorlage="beitragstext"] p')).toBe(p);
    expect(t.startsWith("Ist Trading haram?")).toBe(true);
    expect(t.length).toBeLessThan(300);
    expect(t).toMatch(/\d/);
    expect(p.querySelector("a")).toBeNull();
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("jede H2 ist eine Frage oder „Kurz gesagt“; die Fragen der Zeile und die Nebenwörter stehen wörtlich als Überschrift", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2, [data-vorlage="beitragstext"] h3')].map((x) => x.textContent ?? "");
    const h2 = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((x) => x.textContent ?? "");
    for (const t of h2) expect(t === "Kurz gesagt" || t.startsWith("Häufige Fragen") || t === "Quellen" || t.endsWith("?"), t).toBe(true);
    for (const t of ["Ist Trading haram?", "Wo kann ich als Muslim traden?", "Ist Forex halal?", "Sind CFDs haram?", "Ist Daytrading haram?"]) expect(h2, t).toContain(t);
    expect(h.length).toBeGreaterThan(10);
  });

  it("drei Aufrufe in Ordnung, Money Page im ersten Drittel, Geschwister verlinkt, kein Partnerausbau", () => {
    const c = zeige();
    pruefeAufrufe(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const hrefs = [...text.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.indexOf("/vergleich/depot")).toBeGreaterThanOrEqual(0);
    expect(hrefs.indexOf("/vergleich/depot")).toBeLessThanOrEqual(1);
    for (const h of ["/blog/maysir", "/blog/gharar", "/blog/sind-aktien-haram", "/blog/ist-bitcoin-halal", "/halal-anlagen"]) expect(hrefs, h).toContain(h);
    // nur der Nr.-1-Knopf (Block, Karte, Schluss) führt zu einem Anbieter
    const partner = new Set([...c.querySelectorAll('a[href^="/out/"]')].map((a) => a.getAttribute("href")));
    expect(partner.size).toBeLessThanOrEqual(1);
  });

  it("Quellen: Hebelgrenze und Verlustquote mit Link, Tabellen mit den Bausteinen", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h?.startsWith("https://www.esma.europa.eu/"))).toBe(true);
    expect(hrefs).toContain("https://www.ig.com/at/risikohinweis");
    const tabellen = [...c.querySelectorAll("table")];
    const koepfe = tabellen.map((t) => [...t.querySelectorAll("thead th")].map((h) => (h.textContent ?? "").replace(/ /g, " ")));
    expect(koepfe[0]).toEqual(["Baustein", "Was es ist", "Woran es scheitert"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(4);
    expect(koepfe.some((k) => k[0] === "Fall")).toBe(true);
  });

  it("FAQ-Schema, Brotkrumen und BlogPosting stehen im JSON-LD, neun Fragen", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const typen = knoten.map((n: { "@type": string }) => n["@type"]);
    for (const t of ["BlogPosting", "FAQPage", "BreadcrumbList", "Person", "Organization"]) expect(typen).toContain(t);
    expect(knoten.find((n: { "@type": string }) => n["@type"] === "FAQPage").mainEntity.length).toBe(9);
  });
});
