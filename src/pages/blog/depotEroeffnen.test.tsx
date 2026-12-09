import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import DepotEroeffnen, { DATEN_AUSSAGEN, META, SCHRITTE, TITEL, TITLE_TAG, VORN } from "./DepotEroeffnen";
import VergleichDepot from "../VergleichDepot";
import { nbsp, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { pruefeAntwortZuerst } from "./wissenPruefung";
import { DEPOT_HALAL_SATZ, depotAnzahl, depotOhneZinsen, depotReihe } from "@/data/depotRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { FLATEX_RISIKO } from "@/data/flatexHinweise";
import { topDrei } from "@/components/blog/bausteine2";
import { beitragName } from "@/data/wissenBeitraege";

/** SEO117 R5 (08.12.2026): /blog/depot-eroeffnen, Hauptwort „depot eröffnen“ (Semrush 2.400), Spur Muslime. */
describe("/blog/depot-eroeffnen", () => {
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
      <MemoryRouter initialEntries={["/blog/depot-eroeffnen"]}>
        <DepotEroeffnen />
      </MemoryRouter>,
    ).container;
  const knoten = () =>
    [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Kopf: Title, H1 und erster Satz beginnen mit dem Hauptwort, Jahr, Title unter 60, Meta 150 bis 160, H1 gleich Name im Register", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Depot eröffnen 2026:")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(META.startsWith("Depot eröffnen")).toBe(true);
    expect(beitragName("/blog/depot-eroeffnen")).toBe(TITEL);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort, ohne „Depot eröffnen:“ vorn
    pruefeAntwortZuerst(c, { hauptwort: "Depot eröffnen", namen: [], moneyPage: "/vergleich/depot" });
    expect(nbsp(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime wollen ein Depot eröffnen und fürchten, dass beim Antrag etwas Zinsen bringt\. Hier siehst du/);
    expect(c.querySelector("p[data-antwort-zuerst]")!.textContent).toMatch(/^Ein Depot eröffnen geht online: /);
    // Muslim-Antwort gleich danach mit Zahl und Nr. 1 aus den Daten
    expect(nbsp(c.textContent)).toContain(`${depotOhneZinsen} der ${depotAnzahl} Depots in unserem Vergleich kannst du ohne Zinsen nutzen, vorn liegt ${topDrei()[0].anbieter.name}.`);
  });

  it("Abschnitte: Kurz gesagt mit Zahlen, Tabelle der ersten 5 mit Zins-Satz je Depot, fünf Schritte, Auslassen-Tabelle, Fragen, Quellen", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Depot eröffnen",
      "Depot eröffnen als Muslim: Worauf kommt es an?",
      "Was brauchst du, um ein Depot zu eröffnen?",
      "Wie kann ich ein Depot online eröffnen?",
      "Was lässt du bei der Eröffnung aus?",
      "Was kostet es, ein Depot zu eröffnen?",
      "Nach der Eröffnung: dein erster Sparplan",
      "Fazit",
      "Häufige Fragen zur Depoteröffnung",
      "Quellen",
    ]);
    for (const li of c.querySelectorAll('[data-liste="kurz-gesagt"] li')) expect(li.textContent).toMatch(/\d/);
    const tab = c.querySelector('[data-liste="depot-eroeffnen-vorn"]')!;
    expect([...tab.querySelectorAll("tbody tr")].map((z) => nbsp(z.querySelector("th")!.textContent))).toEqual(depotReihe.slice(0, 5).map((a) => a.name));
    for (const a of VORN) expect(nbsp(tab.textContent), a.id).toContain(zinsHinweis("depot", a)!);
    expect(c.querySelectorAll('[data-liste="schritte"] li').length).toBe(5);
    expect(SCHRITTE.length).toBe(5);
    const aus = c.querySelector('[data-liste="auslassen"]')!;
    // Namen mit Partnerlink tragen das Sternchen
    expect([...aus.querySelectorAll("tbody tr")].map((z) => nbsp(z.querySelector("th")!.textContent).replace(/\*$/, ""))).toEqual([...VORN.map((a) => a.name), "Trade Republic"]);
    // Halal nur mit dem schon geprüften Satz, kein neuer
    expect(nbsp(c.textContent)).toContain(DEPOT_HALAL_SATZ);
    // HowTo, FAQ und Video im Schema
    const typen = knoten().map((x: { "@type": string }) => x?.["@type"]);
    for (const t of ["BlogPosting", "HowTo", "FAQPage", "VideoObject"]) expect(typen, t).toContain(t);
  });

  it("flatex: Risikohinweis in Textgröße am Abschnitt, kein „am besten für“, keine Wertung", () => {
    const c = zeige();
    const r = [...c.querySelectorAll("[data-flatex-risiko]")];
    expect(r.length).toBeGreaterThan(0);
    for (const x of r) expect(x.textContent).toBe(FLATEX_RISIKO);
    expect(nbsp(c.textContent)).not.toMatch(/am besten für/i);
  });

  it("Aufrufe, Links, Bilder und Text nach der Prüfliste; Links zum Kinderdepot und zur Halal-Seite mit Namen", () => {
    const c = zeige();
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    expect([...c.querySelectorAll('a[href="/blog/kinderdepot"]')].some((a) => a.textContent === beitragName("/blog/kinderdepot"))).toBe(true);
    expect(c.querySelector('a[href="/blog/trade-republic-halal"]')!.textContent).toBe(beitragName("/blog/trade-republic-halal"));
    // keine H2/H3 mit Wörtern anderer Seiten (Kannibalisierung): „vergleich“, „für anfänger“, „islamisches Konto“
    for (const h of c.querySelectorAll("h2, h3")) expect(h.textContent).not.toMatch(/Vergleich|Anfänger|islamisches Konto/);
  });

  it("Kannibalisierung: /vergleich/depot verlinkt mit dem Namen dieser Seite und trägt das Hauptwort in keiner Überschrift", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/vergleich/depot"]}>
        <VergleichDepot />
      </MemoryRouter>,
    );
    const link = container.querySelector('a[href="/blog/depot-eroeffnen"]')!;
    expect(link.textContent).toBe(TITEL);
    expect([...container.querySelectorAll("h2, h3")].some((h) => /^Depot eröffnen/i.test(h.textContent ?? ""))).toBe(false);
  });
});
