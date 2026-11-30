import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { anzahlOhneZinsen } from "@/data/vergleichHelfer";
import { depotFragen } from "@/data/depotRatgeber";
import { giroFragen } from "@/data/giroRatgeber";

// SEO90 (30.11.2026): Die drei Vergleiche tragen das Hauptwort mit den meisten Suchen vorn (Ahrefs 25./26.11.: „depot vergleich“ 3.700 gegen „bestes depot“ 700,
// „girokonto vergleich“ 14.000, „geschäftskonto vergleich“ 15.000). SEO81 (25.11.) hatte das Depot auf „bestes depot“ umgestellt, das war überholt.
// Title: Hauptwort, Jahr, „für Muslime“, „| finanzmuslim“, unter 60 Zeichen, nie ein Doppelpunkt (Regelbuch seo-und-blog, Nie). Meta 150 bis 160 Zeichen.
describe("Vergleiche: Kopf, Meta, Das Wichtigste, Autor, Schema, FAQ im Quelltext", () => {
  beforeAll(() => {
    // jsdom kennt keine Beobachter; die Tabelle braucht sie nur für die Scroll-Stelle.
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

  const zeige = (Seite: () => JSX.Element, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    );
  const meta = () => document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";
  const webPage = () =>
    [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => JSON.parse(s.textContent ?? "[]"))
      .find((k) => k["@type"] === "WebPage");

  const SEITEN = [
    { name: "Depot", Seite: VergleichDepot, pfad: "/vergleich/depot", h1: "Depot-Vergleich 2026", title: "Depot Vergleich 2026 für Muslime | finanzmuslim", anzeige: depotAnzeige },
    { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/vergleich/girokonto", h1: "Girokonto-Vergleich 2026", title: "Girokonto Vergleich 2026 für Muslime | finanzmuslim", anzeige: girokontoAnzeige },
    { name: "Geschäftskonto", Seite: VergleichGeschaeftskonto, pfad: "/vergleich/geschaeftskonto", h1: "Geschäftskonto-Vergleich 2026", title: "Geschäftskonto Vergleich 2026 für Muslime | finanzmuslim", anzeige: geschaeftskontoAnzeige },
  ];

  for (const { name, Seite, pfad, h1, title, anzeige } of SEITEN) {
    describe(name, () => {
      it("Title beginnt mit dem Hauptwort, endet mit der Marke, hat unter 60 Zeichen und keinen Doppelpunkt; H1 ist das Hauptwort mit Jahr", () => {
        const { container } = zeige(Seite, pfad);
        expect(container.querySelector("h1")?.textContent).toBe(h1);
        expect(document.title).toBe(title);
        expect(document.title.length).toBeLessThan(60);
        expect(document.title).not.toContain(":");
      });

      it("Meta beginnt mit dem Hauptwort, hat 150 bis 160 Zeichen und trägt die Zahlen aus den Daten", () => {
        zeige(Seite, pfad);
        const m = meta();
        expect(m.startsWith(title.split(" | ")[0])).toBe(true);
        expect(m.length).toBeGreaterThanOrEqual(150);
        expect(m.length).toBeLessThanOrEqual(160);
        expect(m).toContain(`${anzeige.length} `);
        expect(m).toContain(`${anzahlOhneZinsen(anzeige)} `);
        expect(m).not.toMatch(/[–—]/);
      });

      it("Das Wichtigste steht gleich unter dem Titel, ohne Knopf, und alle Sätze enthalten keinen Gedankenstrich", () => {
        const { container } = zeige(Seite, pfad);
        const block = container.querySelector("#das-wichtigste")?.closest("section");
        expect(block).not.toBeNull();
        expect(block!.querySelectorAll("li").length).toBeGreaterThanOrEqual(3);
        expect(block!.querySelectorAll("li").length).toBeLessThanOrEqual(5);
        expect(block!.querySelector("a, button")).toBeNull();
        expect(block!.textContent).not.toMatch(/[–—]/);
        const h1El = container.querySelector("h1")!;
        expect(h1El.compareDocumentPosition(block!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      });

      it("Autorenkasten mit Link zu LinkedIn, Veröffentlicht und Aktualisiert; Schema mit Autor, datePublished und dateModified", () => {
        const { container } = zeige(Seite, pfad);
        expect(container.querySelector('a[href="https://www.linkedin.com/in/elias-el-gendy"]')).not.toBeNull();
        expect(container.textContent).toMatch(/Veröffentlicht am: \d{1,2}\. \w+ 2026/);
        expect(container.textContent).toMatch(/Aktualisiert am: \d{1,2}\. \w+ 2026/);
        const k = webPage();
        expect(k?.datePublished).toMatch(/^2026-\d\d-\d\d$/);
        expect(k?.dateModified).toMatch(/^2026-\d\d-\d\d$/);
        expect(k?.author?.["@type"]).toBe("Person");
        expect(k?.author?.name).toBe("Elias El-Gendy");
      });

      it("Schema: headline im WebPage-Knoten ist die H1 (falls gesetzt)", () => {
        const { container } = zeige(Seite, pfad);
        const k = webPage();
        if (k?.headline) expect(k.headline).toBe(container.querySelector("h1")?.textContent);
      });

      it("jede FAQ-Antwort steht im Quelltext (nicht nur im Schema), höchstens 10 Fragen", () => {
        const { container } = zeige(Seite, pfad);
        const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
          .flatMap((s) => JSON.parse(s.textContent ?? "[]"))
          .find((k) => k["@type"] === "FAQPage");
        const fragen = faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
        expect(fragen.length).toBeGreaterThan(0);
        expect(fragen.length).toBeLessThanOrEqual(10);
        const sichtbar = (container.textContent ?? "").replace(/\s+/g, " ");
        for (const f of fragen) expect(sichtbar, f.name).toContain(f.acceptedAnswer.text.replace(/\s+/g, " "));
      });
    });
  }

  it("Depot: dieselbe Zahl „ohne Zinsen nutzbar“ in Kopf, Meta und Ratgeber", () => {
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    const n = anzahlOhneZinsen(depotAnzeige);
    expect(meta()).toContain(`${n} davon ohne Zinsen nutzbar`);
    expect(container.textContent).toContain(`${n} der ${depotAnzeige.length} Depots kannst du ohne Zinsen nutzen`);
    expect(depotFragen().map((f) => f.antwort).join(" ")).toContain(`${n} ohne Zinsen nutzen`);
  });

  it("Girokonto: Kennzahl, Text, FAQ und Meta zählen dasselbe (SEO90: 50 gegen 51 der 57)", () => {
    const { container } = zeige(VergleichGirokonto, "/vergleich/girokonto");
    const n = anzahlOhneZinsen(girokontoAnzeige);
    const text = (container.textContent ?? "").replace(/\s+/g, " ");
    expect(meta()).toContain(`${n} ohne Zinsen nutzbar`);
    expect(text).toContain(`${n} der ${girokontoAnzeige.length} Konten kannst du ohne Zinsen nutzen`);
    expect(text).toMatch(new RegExp(`${n} ?Ohne Zinsen nutzbar`));
    expect(giroFragen().map((f) => f.antwort).join(" ")).toContain(`${n} ohne Zinsen nutzen`);
    expect(text).not.toMatch(new RegExp(`${n - 1} ?Ohne Zinsen nutzbar`));
  });

  it("Depot: der Monatsstempel der Unterzeile folgt dem Datenstand, das Hauptwort steht vorn", () => {
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    expect(container.textContent).toMatch(/Das beste Depot für Muslime \d{2}\/2026/);
  });
});
