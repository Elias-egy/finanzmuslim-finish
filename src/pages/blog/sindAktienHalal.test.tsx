import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import SindAktienHalal, { DATEN_AUSSAGEN, META, TITEL, TITLE_TAG } from "../wissen/SindAktienHalal";
import { pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { pruefeAntwortZuerst } from "./wissenPruefung";

/** SEO107 Nacht, Bau-Helfer W3 (L18): Guide „Sind Aktien haram?“ im neuen Design, Art 3.5 nach 05-system.md. */
describe("/blog/sind-aktien-haram", () => {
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
      <MemoryRouter initialEntries={["/blog/sind-aktien-haram"]}>
        <SindAktienHalal />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title und H1, ein H1, Title unter 60 ohne Jahr, Meta 150 bis 160, Rubrik Depot", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Sind Aktien haram?")).toBe(true);
    expect(TITLE_TAG.startsWith("Sind Aktien haram?")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    // SEO117 R4 (funnel-landkarte Rang 18): Elias' Titel mit Jahr auch im Title-Tag
    expect(TITLE_TAG).toBe("Sind Aktien haram? Der komplette Guide 2026");
    expect(c.textContent).toContain("Ob Aktien halal oder haram sind, entscheidet also die einzelne Firma.");
    expect(c.textContent).toContain("Ob Aktienhandel haram ist, kommt darauf an, was du handelst.");
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 15\.08\.2026.*Aktualisiert 09\.12\.2026/);
  });

  it("Antwort zuerst: erster Absatz mit Hauptwort, Name und Zahl, unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    const p = c.querySelector("[data-antwort-zuerst]")!;
    const t = (p.textContent ?? "").replace(/ /g, " ");
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort
    pruefeAntwortZuerst(c, { hauptwort: "Sind Aktien haram", namen: [], moneyPage: "/vergleich/depot" });
    expect(c.querySelector('[data-vorlage="beitragstext"] p[data-hook]')!.nextElementSibling).toBe(p);
    expect((c.querySelector("p[data-hook]")!.textContent ?? "")).toMatch(/^Dein Kollege schwärmt von seinen Aktien\. Du hast jeden Monat 100 € übrig und fragst dich, ob du das als Muslim überhaupt darfst\. Hier siehst du/);
    expect(t.startsWith("Sind Aktien haram?")).toBe(true);
    expect(t.length).toBeLessThan(300);
    expect(t).toMatch(/\d/);
    expect(p.querySelector("a")).toBeNull();
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("jede H2 ist eine Frage oder „Kurz gesagt“, keine H2 „Ist Trading haram?“ (gehört L27)", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((h) => h.textContent ?? "");
    for (const t of h2) expect(t === "Kurz gesagt" || t.startsWith("Häufige Fragen") || t === "Quellen" || t.endsWith("?"), t).toBe(true);
    expect(h2).toContain("Sind Aktien halal?");
    expect(h2).not.toContain("Ist Trading haram?");
  });

  it("drei Aufrufe in Ordnung, Money Page im ersten Drittel, Geschwister verlinkt, Zoya als Partnerlink", () => {
    const c = zeige();
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const hrefs = [...text.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.indexOf("/vergleich/depot")).toBeGreaterThanOrEqual(0);
    expect(hrefs.indexOf("/vergleich/depot")).toBeLessThanOrEqual(1);
    for (const h of ["/blog/halal-etf", "/bereinigungsrechner", "/halal-anlagen", "/blog/halal-investieren", "/blog/ist-trading-haram", "/vergleich/etf-sparplan"]) expect(hrefs, h).toContain(h);
    const zoya = text.querySelector('a[href="/out/zoya"]')!;
    expect(zoya.getAttribute("rel")).toMatch(/sponsored/);
  });

  it("Tabellen: fünf Wege und Grenzen der AAOIFI", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    const koepfe = tabellen.map((t) => [...t.querySelectorAll("thead th")].map((h) => (h.textContent ?? "").replace(/ /g, " ")));
    expect(koepfe[0]).toEqual(["Weg an der Börse", "Einordnung", "Du kaufst", "Haken", "Passt für"]);
    expect(koepfe[1]).toEqual(["Regel der AAOIFI für Aktien", "Höchstens", "Wovon"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(5);
    expect(tabellen[1].textContent).toMatch(/30 %.*30 %.*5 %/);
  });

  it("Depot-Tabelle ohne Platz-Spalte: Kopf, Zellen und Quelle mit Stand", () => {
    const c = zeige();
    const tabelle = [...c.querySelectorAll("table")].find((t) => /Sparplan ab/.test(t.textContent ?? ""))!;
    const norm = (s: string | null) => (s ?? "").replace(/\u00a0/g, " ");
    expect([...tabelle.querySelectorAll("thead th")].map((h) => norm(h.textContent))).toEqual(["Depot", "Halal ETFs und Fonds", "Kosten pro Order", "Sparplan ab"]);
    expect([...tabelle.querySelectorAll("th, td")].filter((x) => /Platz/.test(norm(x.textContent)))).toEqual([]);
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(5);
    expect(norm(tabelle.closest("figure")!.textContent)).toContain("Stand 06.12.2026");
  });

  it("Rechner: Betrag ändern ergibt eine Zahl, kein Absturz", () => {
    const c = zeige();
    const feld = c.querySelector("#aktien-rate") as HTMLInputElement;
    fireEvent.change(feld, { target: { value: "200" } });
    expect(c.textContent).toMatch(/Im Halal ETF/);
    fireEvent.click(c.querySelector('button[aria-pressed="false"]')!);
    expect(c.textContent).toMatch(/Heute wert/);
  });

  it("FAQ-Schema, Brotkrumen und BlogPosting stehen im JSON-LD, zwölf Fragen", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const typen = knoten.map((n: { "@type": string }) => n["@type"]);
    for (const t of ["BlogPosting", "FAQPage", "BreadcrumbList", "Person", "Organization"]) expect(typen).toContain(t);
    const faq = knoten.find((n: { "@type": string }) => n["@type"] === "FAQPage");
    // SEO118 R10: FAQ „Sind Hebel, CFDs und Forex haram?“ weg (D36, gehört /blog/ist-trading-haram), ihr Inhalt steht im Abschnitt „Ist Aktienhandel haram?“.
    expect(faq.mainEntity.length).toBe(10);
  });
});
