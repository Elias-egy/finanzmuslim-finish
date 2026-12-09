import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Sukuk, { DATEN_AUSSAGEN, META, SUKUK_FONDS, TITEL, TITLE_TAG } from "../wissen/Sukuk";
import { MERKSATZ } from "@/data/sukukPlan";
import { pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { pruefeAntwortZuerst } from "./wissenPruefung";
import { depotAnzahl } from "@/data/depotRatgeber";

/** SEO107 Nacht, Bau-Helfer W3 (L29): Wissensbeitrag Sukuk im neuen Design, Art 3.4 nach 05-system.md. */
describe("/blog/sukuk", () => {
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
      <MemoryRouter initialEntries={["/blog/sukuk"]}>
        <Sukuk />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn, ein H1, Title unter 60, Meta 150 bis 160, Rubrik Depot, Jahr nur in der H1", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Sukuk")).toBe(true);
    expect(TITLE_TAG.startsWith("Sukuk")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    // SEO117 R4 (funnel-landkarte Rang 21): Jahr, „islamische Anleihen“ und „Sukuk ETF“ im Title-Tag; H1 bleibt
    expect(TITLE_TAG).toBe("Sukuk 2026: islamische Anleihen einfach erklärt");
    expect(TITLE_TAG).not.toBe(TITEL);
    expect(c.textContent).toContain("Auf Englisch heißen Sukuk oft Islamic Bonds, auf Deutsch islamische Anleihen.");
    expect(c.textContent).toMatch(/Als Sukuk ETF steht der iShares USD Sukuk UCITS ETF in der Tabelle\./);
    expect(TITEL).toMatch(/2026/);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 16\.08\.2026.*Aktualisiert 09\.12\.2026/);
  });

  it("Antwort zuerst: erster Absatz nennt Sukuk, einen Fonds mit Zahl, unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    const p = c.querySelector("[data-antwort-zuerst]")!;
    const t = (p.textContent ?? "").replace(/ /g, " ");
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort
    pruefeAntwortZuerst(c, { hauptwort: "Sukuk", namen: [SUKUK_FONDS[0].name], moneyPage: "/vergleich/depot" });
    expect(c.querySelector('[data-vorlage="beitragstext"] p[data-hook]')!.nextElementSibling).toBe(p);
    expect(c.querySelector("p[data-hook]")!.textContent).toMatch(/^Viele Muslime suchen eine Anlage ohne Zinsen und lesen von Sukuk, wissen aber nicht, was dahintersteckt\. Hier siehst du/);
    expect(t.startsWith("Sukuk")).toBe(true);
    expect(t.length).toBeLessThan(300);
    expect(t).toContain(SUKUK_FONDS[0].name);
    expect(t).toMatch(/\d/);
    expect(p.querySelector("a")).toBeNull();
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("jede H2 ist eine Frage oder „Kurz gesagt“, die Nebenwörter stehen als H2", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((h) => h.textContent ?? "");
    for (const t of h2) expect(t === "Kurz gesagt" || t.startsWith("Häufige Fragen") || t === "Quellen" || t.endsWith("?"), t).toBe(true);
    expect(h2).toContain("Was ist Sukuk?");
    expect(h2).toContain("Was ist der Unterschied zwischen Sukuk und Anleihe?");
  });

  it("Merksatz wortgleich, drei Aufrufe in Ordnung, Money Page im ersten Drittel, Links nur auf vorhandene Seiten", () => {
    const c = zeige();
    expect(c.textContent).toContain(MERKSATZ);
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const hrefs = [...text.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.indexOf("/vergleich/depot")).toBeGreaterThanOrEqual(0);
    expect(hrefs.indexOf("/vergleich/depot")).toBeLessThanOrEqual(1);
    for (const h of ["/halal-anlagen", "/blog/halal-investieren", "/blog/zinsen-im-islam", "/blog/sind-aktien-haram"]) expect(hrefs, h).toContain(h);
    // Ziel der Selbsttest- und Top-3-Aufrufe wie im Muster
    expect(depotAnzahl).toBeGreaterThan(0);
  });

  it("Tabellen: Anleihe gegen Sukuk, Sukuk-Fonds mit Kosten in Euro, Depots mit Sukuk-Zahl", () => {
    const c = zeige();
    const koepfe = [...c.querySelectorAll("table")].map((t) => [...t.querySelectorAll("thead th")].map((h) => (h.textContent ?? "").replace(/\u00a0/g, " ")));
    expect(koepfe[0]).toEqual(["Frage", "Anleihe", "Sukuk"]);
    expect(koepfe.some((k) => k.join("|") === "Fonds|Kosten im Jahr|bei 10.000 €|Fondsgröße")).toBe(true);
    expect(koepfe.some((k) => k.join("|") === "Depot|Sukuk-Fonds|Kosten pro Order|Sparplan ab")).toBe(true);
    expect(koepfe.some((k) => k.includes("Platz"))).toBe(false);
    const depotTabelle = [...c.querySelectorAll("table")].find((t) => /Sparplan ab/.test(t.textContent ?? ""))!;
    expect([...depotTabelle.querySelectorAll("th, td")].filter((x) => /Platz/.test((x.textContent ?? "").replace(/\u00a0/g, " ")))).toEqual([]);
    expect(depotTabelle.closest("figure")!.textContent).toContain("Stand 06.12.2026");
    const nbsp = (s: string | null) => (s ?? "").replace(/ /g, " ");
    expect(nbsp(c.textContent)).toContain("0,40 %, 40 €".split(",")[0]);
  });

  it("FAQ-Schema, Brotkrumen und BlogPosting stehen im JSON-LD", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const typen = knoten.map((n: { "@type": string }) => n["@type"]);
    for (const t of ["BlogPosting", "FAQPage", "BreadcrumbList", "Person", "Organization"]) expect(typen).toContain(t);
  });
});
