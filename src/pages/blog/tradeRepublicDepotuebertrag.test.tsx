import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradeRepublicDepotuebertrag, { ANTWORT_ZUERST, META, graph, TITEL, TITLE_TAG } from "./TradeRepublicDepotuebertrag";
import { pruefeAufrufe, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { depotAnzahl } from "@/data/depotRatgeber";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

/**
 * SEO107 Z06 (Bau-Helfer Z, 06.12.2026): Erklärer nach 05-system.md 3.4. Hauptwort „Trade Republic Depotübertrag“ (1.000 Suchen, KD 21), das Wort „depotübertrag“ allein
 * gehört /dokumente (L14). Die Seite bleibt Entwurf (noindex, nicht in der Sitemap).
 */
describe("/blog/trade-republic-depotuebertrag", () => {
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
      <MemoryRouter initialEntries={["/blog/trade-republic-depotuebertrag"]}>
        <TradeRepublicDepotuebertrag />
      </MemoryRouter>,
    ).container;

  it("Title, H1 und erster Satz beginnen mit dem Hauptwort, Meta 150 bis 160, eine H1, noindex", () => {
    const c = zeige();
    expect(TITEL).toBe("Trade Republic Depotübertrag in 5 Schritten zum neuen Depot");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    for (const t of [TITLE_TAG, TITEL, ANTWORT_ZUERST]) expect(t.startsWith("Trade Republic Depotübertrag")).toBe(true);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.querySelector('meta[name="robots"]')!.getAttribute("content")).toMatch(/noindex/);
    // Kopf: Pfad mit Rubrik „Depot“ als zweite Stufe, Autor, Datum
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Depot");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 02\.12\.2026.*Aktualisiert 06\.12\.2026/);
  });

  it("Antwort zuerst: erster Absatz unter 300 Zeichen mit Name und Zahl, danach „Kurz gesagt“ mit der Money Page im ersten Drittel", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    expect(text.querySelector("p")!.textContent).toBe(ANTWORT_ZUERST);
    expect(ANTWORT_ZUERST.length).toBeLessThan(300);
    expect(ANTWORT_ZUERST).toMatch(/Trade Republic/);
    expect(ANTWORT_ZUERST).toMatch(/drei Wochen/);
    expect(text.querySelector("h2")!.textContent).toBe("Kurz gesagt");
    const link = text.querySelector('a[href="/vergleich/depot"]')!;
    expect(link.textContent).toBe(ANKER_VERGLEICH["/vergleich/depot"]);
    const ganz = c.querySelector("main")!.textContent ?? "";
    expect(ganz.indexOf(link.textContent ?? "") / ganz.length).toBeLessThan(1 / 3);
  });

  it("Frage-H2 in der Denkordnung, Schritte als H3, die ki_frage steht als erste FAQ", () => {
    const c = zeige();
    expect([...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((h) => h.textContent)).toEqual([
      "Kurz gesagt",
      "Warum von Trade Republic wechseln?",
      "Wohin soll ich mein Trade Republic Depot als Muslim übertragen?",
      "Wie läuft der Trade Republic Depotübertrag in fünf Schritten ab?",
      "Kündigst du Trade Republic danach?",
      "Typische Fehler beim Übertrag",
      "Häufige Fragen",
      "Quellen",
    ]);
    expect([...c.querySelectorAll('[data-vorlage="beitragstext"] h3')].map((h) => h.textContent).filter((t) => /^Schritt \d/.test(t ?? "")).length).toBe(5);
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen[0]).toBe("Wie ziehe ich mein Depot von Trade Republic um?");
  });

  it("Aufrufe, Bilder, Links und Text nach der Prüfliste; Geschwister und die Grenze zu /dokumente", () => {
    const c = zeige();
    pruefeAufrufe(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const href of ["/vergleich/depot", "/blog/halal-etf", "/blog/halal-investieren", "/blog/trade-republic-halal", "/dokumente"]) expect(text.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    // Seiten ohne Route nie verlinken
    expect(text.querySelector('a[href="/blog/scalable-capital-vs-trade-republic"], a[href="/blog/s-broker-vs-trade-republic"]')).toBeNull();
    // Karte rechts und Schluss
    expect(c.querySelector('[data-vorlage="aufruf-rechts"]')).not.toBeNull();
    expect(c.querySelector('[data-vorlage="schluss-aufruf"]')).not.toBeNull();
    // Alt-Text, kein alter Baustein
    expect(c.querySelector('[data-vorlage="google-quelle-ruhig"]')).toBeNull();
    expect(text.textContent).not.toMatch(/einfach erklärt/);
  });

  it("Schema: BlogPosting, FAQPage mit der ki_frage zuerst, BreadcrumbList mit Rubrik (die Seite ist noindex, darum liest der Test das Schema aus graph())", () => {
    const knoten = graph()["@graph"] as Array<Record<string, any>>;
    expect(knoten.some((k) => k["@type"] === "BlogPosting" && k.headline === TITEL)).toBe(true);
    const faq = knoten.find((k) => k["@type"] === "FAQPage")!;
    expect(faq.mainEntity[0].name).toBe("Wie ziehe ich mein Depot von Trade Republic um?");
    const krumen = knoten.find((k) => k["@type"] === "BreadcrumbList")!;
    expect(krumen.itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Finanzmuslim Blog", "Depot", TITEL]);
    expect(depotAnzahl).toBeGreaterThan(0);
  });
});
