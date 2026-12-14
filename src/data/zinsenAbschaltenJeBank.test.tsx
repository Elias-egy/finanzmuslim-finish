import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { girokontoAnzeige } from "./anzeige/girokonto";
import { istStartOderKontaktseite, zinsenAbschaltenJeBank } from "./kiFragen";
import GirokontoOhneZinsen, { kurzWerte } from "@/pages/wissen/GirokontoOhneZinsen";

/**
 * B7 (Prüfung 10 M2, S4): Tabelle „Zinsen abschalten je Bank“ auf /blog/girokonto-ohne-zinsen.
 * 1. Jede Zeile hat eine Quelle mit Datum: eine Seite oder ein Dokument der Bank (keine Start-, Kontakt- oder Chat-Seite) oder ihre schriftliche Antwort.
 * 2. Kein „Du musst nichts einstellen“, wo die Bank selbst einen Handgriff nennt (Dispo im Girokonto-Vergleich nicht „gut“, Haspa: Überziehungssperre).
 * 3. Die Tabelle führt nicht aus der Seite heraus; die Quellen stehen klein unter dem Beitrag, je Bank eine.
 * SEO108 (Elias SEO108-01: „Du könntest auch eher machen so Dispozinsen, normale Zinsen. Und dann halt an, aus.“): Die Tabelle zeigt je Bank kurze Werte, die aus dem
 * Satz der Bank gelesen werden (`kurzWerte`); der Satz selbst bleibt in den Daten und trägt die Werte.
 */
const ZEILEN = zinsenAbschaltenJeBank();

describe("Zinsen abschalten je Bank", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });

  it("erkennt Start- und Kontaktseiten", () => {
    expect(istStartOderKontaktseite("https://www.haspa.de/de/home.html")).toBe(true);
    expect(istStartOderKontaktseite("https://support.n26.com/de-de/app-und-produkte/app/wie-kontaktiere-ich-n26")).toBe(true);
    expect(istStartOderKontaktseite("https://www.norisbank.de/")).toBe(true);
    expect(istStartOderKontaktseite("https://www.ing.de/girokonto/kundenservice/")).toBe(false);
    expect(istStartOderKontaktseite("https://n26.com/de-de/tagesgeldkonto")).toBe(false);
  });

  it("jede Zeile hat eine Quelle mit Datum, keine Start- oder Kontaktseite", () => {
    expect(ZEILEN.length).toBeGreaterThanOrEqual(6);
    for (const z of ZEILEN) {
      expect(z.quelle.titel, z.bank).toMatch(new RegExp(z.bank === "Hamburger Sparkasse" ? "Hamburger Sparkasse" : z.bank));
      expect(z.quelle.stand, z.bank).toMatch(/^\d{2}\.\d{2}\.20\d{2}$/);
      if (z.quelle.url) expect(istStartOderKontaktseite(z.quelle.url), `${z.bank}: ${z.quelle.url}`).toBe(false);
      else expect(z.quelle.titel, z.bank).toMatch(/schriftlich/);
    }
  });

  it("N26 mit der Seite zum Tagesgeldkonto, Hamburger Sparkasse nach ihrer schriftlichen Antwort", () => {
    const n26 = ZEILEN.find((z) => z.bank === "N26")!;
    expect(n26.quelle.url).toBe("https://n26.com/de-de/tagesgeldkonto");
    const haspa = ZEILEN.find((z) => z.bank === "Hamburger Sparkasse");
    if (haspa) {
      expect(haspa.satz).toContain("Überziehungssperre");
      expect(haspa.satz).not.toContain("Du musst nichts einstellen");
    }
  });

  it("kein „Du musst nichts einstellen“, wo der Dispo nicht ab Start ausgeschlossen ist", () => {
    for (const z of ZEILEN) {
      const konto = girokontoAnzeige.find((a) => a.name === z.bank && a.werte.zinsfreiAbStart === "gut");
      if (konto?.werte.keinDispoAbStart !== "gut") expect(z.satz, z.bank).not.toContain("Du musst nichts einstellen");
    }
  });

  it("die Seite zeigt die Tabelle ohne Links und die Quellen je Bank unter dem Beitrag", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/blog/girokonto-ohne-zinsen"]}>
        <GirokontoOhneZinsen />
      </MemoryRouter>,
    );
    const h = [...container.querySelectorAll("h2")].find((e) => e.textContent?.includes("Zinsen abschalten"))!;
    const tabelle = h.parentElement!.querySelector("table") ?? container.querySelector("table")!;
    expect(tabelle).not.toBeNull();
    expect(tabelle.querySelectorAll("a").length).toBe(0);
    for (const z of ZEILEN) for (const w of kurzWerte(z)) expect(tabelle.textContent, `${z.bank}: ${w}`).toContain(w);
    const quellen = container.querySelector("#quellen-zinsen-je-bank")!;
    expect(quellen).not.toBeNull();
    for (const z of ZEILEN) expect(quellen.textContent).toContain(`${z.quelle.titel}, ${z.quelle.stand}`);
    // Die Quellen stehen nach den häufigen Fragen, also unter dem Beitrag.
    const faq = container.querySelector("#faq")!;
    expect(faq.compareDocumentPosition(quellen) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
