import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import ScalableVsTradeRepublic, { DATEN_AUSSAGEN, META, scalableVorn, TITEL } from "./ScalableVsTradeRepublic";

/**
 * SEO86: Die Paarseite sagt „Scalable Capital liegt vorn“ im ersten Satz. Das stimmt nur, solange die Daten des Depot-Vergleichs es
 * tragen (mehr Halal-ETFs und mindestens gleich viele Sukuk). Kippt das, muss der Text neu gedacht werden, nicht still stehen bleiben.
 */
describe("/blog/scalable-capital-vs-trade-republic", () => {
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
      <MemoryRouter initialEntries={["/blog/scalable-capital-vs-trade-republic"]}>
        <ScalableVsTradeRepublic />
      </MemoryRouter>,
    ).container;

  it("die Daten tragen den Sieger im ersten Satz", () => {
    expect(scalableVorn).toBe(true);
  });

  // Prüfbericht Muster 1 (02.12.2026): fest geschriebene Sätze stimmen nur, solange die Daten sie tragen.
  it("die Daten tragen die fest geschriebenen Sätze (günstigste Order, nur einer fehlt, gleiche App-Noten, nur Trade Republic wöchentlich)", () => {
    expect(DATEN_AUSSAGEN).toEqual({ sbOrderAmGuenstigsten: true, sbFehltEiner: true, appsGleich: true, nurTrWoechentlich: true });
  });

  it("der Abstand der Order steht aus den Daten gerechnet, nie als feste Zahl", () => {
    const text = zeige().textContent ?? "";
    expect(text).not.toMatch(/5 Cent weniger je Order/);
    expect(text).toMatch(/Mit 0,95 € zahlst du 4 Cent weniger als bei Scalable Capital und 5 Cent weniger als bei Trade Republic/);
    expect(text).toMatch(/dazwischen liegt ein Cent je Order/);
  });

  it("kein Platzhalter-Bild und keine Unterzeile ohne Bild bei Trade Republic", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/Bild folgt/);
    const abschnitt = c.querySelector("#trade-republic")!.closest("section")!;
    expect(abschnitt.querySelector("figure, img")).toBeNull();
    expect(abschnitt.textContent ?? "").not.toMatch(/Bild aus meiner App/);
  });

  it("Partnerknöpfe tragen das Etikett Werbung direkt daneben, beide Aufrufe sagen, was sich öffnet", () => {
    const c = zeige();
    for (const a of c.querySelectorAll('section a[rel~="sponsored"]')) {
      expect(a.parentElement!.textContent ?? "").toMatch(/Werbung/);
    }
    expect(c.querySelector('[data-vorlage="aufruf-block"]')!.textContent).toMatch(/Öffnet unseren Depot-Vergleich\./);
    expect(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent).toMatch(/Öffnet unseren Depot-Vergleich\./);
  });

  it("jede Antwort bei den Fragen steht in zwei Absätzen", () => {
    const c = zeige();
    for (const h3 of c.querySelectorAll('[data-vorlage="fragen-offen"] h3')) {
      expect(h3.nextElementSibling!.querySelectorAll("p").length).toBe(2);
    }
  });

  it("Title unter 60 Zeichen, Meta 150 bis 160, genau eine H1 gleich dem Title", () => {
    expect(TITEL.length).toBeLessThan(60);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    const c = zeige();
    const h1 = c.querySelectorAll("h1");
    expect(h1.length).toBe(1);
    expect(h1[0].textContent).toBe(TITEL);
  });

  // SEO99: Der Titel ist jetzt „A vs B vs C 2026“ und steht nicht mehr als Satzanfang im ersten Absatz. Die Antwort steht im ersten Absatz
  // nach „Das Wichtigste“, und der erste Punkt von „Das Wichtigste“ nennt den Sieger mit den Zahlen.
  it("der erste Absatz nennt den Sieger und die Zahlen", () => {
    const c = zeige();
    const erster = [...c.querySelectorAll("p")].map((p) => p.textContent ?? "").find((x) => x.startsWith("Scalable Capital passt besser")) ?? "";
    expect(erster).toMatch(/^Scalable Capital passt besser, wenn du viele Halal ETFs und alle \d+ Sukuk willst/);
    expect(erster).toMatch(/\d+ der 12 Halal ETFs/);
    const punkt = c.querySelector("#das-wichtigste")!.closest("section")!.querySelector("li")!.textContent ?? "";
    expect(punkt).toMatch(/^Scalable Capital hat mehr Halal ETFs/);
    expect(punkt).toMatch(/\d+ der 12 Halal ETFs und Fonds/);
  });

  it("der Titel nennt alle drei, die Tabelle hat die drei Anbieter als Spalten, der Dritte ist hervorgehoben", () => {
    expect(TITEL).toBe("Scalable Capital vs Trade Republic vs S Broker 2026");
    const c = zeige();
    const kopf = [...c.querySelector("table")!.querySelectorAll("thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(-3)).toEqual(["Scalable Capital", "Trade Republic", "S Broker"]);
    expect(c.querySelector("thead th:last-child")!.className).toMatch(/bg-primary/);
  });

  it("ein Aufruf-Block im Text, ein Schluss-Aufruf, beide mit Ziel Depot-Vergleich", () => {
    const c = zeige();
    const im_text = c.querySelectorAll('[data-vorlage="aufruf-block"]');
    expect(im_text.length).toBe(1);
    expect(im_text[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    const schluss = c.querySelectorAll('[data-vorlage="schluss-aufruf"]');
    expect(schluss.length).toBe(1);
    expect(schluss[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(schluss[0].textContent).toMatch(/Dein nächster Schritt/);
    expect(schluss[0].textContent).toMatch(/Top 3 Depots\san/);
  });

  it("die Fragen stehen offen, mit Link im Text, und das Schema trägt den reinen Text", () => {
    const c = zeige();
    const fragen = c.querySelector('[data-vorlage="fragen-offen"]')!;
    expect(fragen.querySelectorAll("h3").length).toBeGreaterThanOrEqual(5);
    expect(fragen.querySelector("details, [aria-expanded], button")).toBeNull();
    expect(fragen.querySelector('a[href="/blog/halal-etf"]')?.textContent).toBe("Beste Halal ETFs 2026");
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBe(fragen.querySelectorAll("h3").length);
    const text = faq.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text).join(" ");
    expect(text).toContain("steht unter Beste Halal ETFs 2026.");
    expect(text).not.toMatch(/[<>]|object Object/);
  });

  it("kein Gedankenstrich im Seitentext", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/[–—]/);
  });

  it("nur Scalable Capital trägt einen Partnerlink, Trade Republic führt in den Vergleich", () => {
    const c = zeige();
    const partner = [...c.querySelectorAll('a[rel~="sponsored"]')].map((a) => a.getAttribute("href"));
    expect(partner.length).toBeGreaterThan(0);
    expect(partner.some((h) => /traderepublic/i.test(h ?? ""))).toBe(false);
    expect(partner).toContain("/out/scalable");
    // SEO99: mehrere Partnerlinks im Text (Scalable Capital, S Broker), keiner für Trade Republic.
    expect(partner.length).toBeGreaterThanOrEqual(2);
  });
});
