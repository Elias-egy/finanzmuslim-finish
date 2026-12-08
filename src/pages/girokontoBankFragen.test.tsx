import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichGirokonto from "./VergleichGirokonto";
import { giroAbgeraten, giroAnzahl, giroBankFragen, giroOhneDispo, giroReihe, giroSchufaFragen } from "@/data/giroRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";

/**
 * SEO116 (08.12.2026): Fragen zu einzelnen Banken (Lücke 1 aus dm-themen.md) und die zwei Fragen Guthabenkonto und Schufa (Lücke 10) im Girokonto-Vergleich.
 * Jede Antwort steht im ersten Satz und kommt aus denselben Daten wie die Tabelle; Banken ohne Konto im Vergleich stehen nicht da.
 */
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
    <MemoryRouter initialEntries={["/vergleich/girokonto"]}>
      <VergleichGirokonto />
    </MemoryRouter>,
  ).container;
const nb = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();

describe("Girokonto-Vergleich: Fragen zu einzelnen Banken (SEO116)", () => {
  const fragen = giroBankFragen();

  it("nur Banken mit Konto im Vergleich, ohne KT Bank, Trade Republic und Sparda; Frage endet mit „?“", () => {
    const banken = fragen.map((f) => f.bank);
    expect(banken).toEqual(expect.arrayContaining(["Targobank", "ING", "Commerzbank", "Revolut", "C24"]));
    expect(banken).not.toContain("KT Bank");
    expect(banken).not.toContain("Trade Republic");
    expect(banken.join(" ")).not.toMatch(/Sparda/);
    for (const f of fragen) {
      expect(f.frage.endsWith("?"), f.frage).toBe(true);
      expect(giroReihe.some((a) => a.id === f.konto.id), f.bank).toBe(true);
    }
  });

  it("erster Satz ist die Antwort: „Ja“ mit Platz und Zins-Satz aus den Daten, „Nein“ bei den Konten ganz hinten", () => {
    const hinten = new Set(giroAbgeraten.map((x) => x.anbieter.id));
    for (const f of fragen) {
      const erster = f.antwort[0];
      if (hinten.has(f.konto.id)) {
        expect(erster.startsWith("Nein."), f.bank).toBe(true);
        expect(f.antwort.join(" ")).toContain("ganz hinten");
        expect(f.antwort.join(" ")).not.toMatch(/Platz \d/);
      } else {
        expect(erster.startsWith("Ja,"), f.bank).toBe(true);
        expect(erster).toContain(`Platz ${giroReihe.findIndex((a) => a.id === f.konto.id) + 1} von ${giroAnzahl}`);
        expect(f.antwort).toContain(zinsHinweis("girokonto", f.konto));
        expect(erster.length).toBeLessThan(300);
      }
      const alles = f.antwort.join(" ");
      expect(alles).not.toMatch(/laut Anbieter|Bankkonto|halal|haram|[–—]/i);
    }
  });

  it("Jahrespreis nur bei festem Monatspreis, gleich 12 mal der Monatspreis", () => {
    for (const f of fragen) {
      const m = /kostet (\d+(?:,\d+)?) € im Monat, also (\d+(?:,\d+)?) € im Jahr/.exec(f.antwort.join(" "));
      if (!m) continue;
      const monat = Number(m[1].replace(",", "."));
      const jahr = Number(m[2].replace(",", "."));
      expect(Math.abs(monat * 12 - jahr), f.bank).toBeLessThan(0.001);
    }
  });

  it("auf der Seite: H2 „Was ist mit meiner Bank?“, je Bank eine H3, danach der Satz zur Nr. 1 mit Partnerlink", () => {
    const c = zeige();
    const h2 = c.querySelector("h2#fragen-zu-banken")!;
    expect(h2.textContent).toBe("Was ist mit meiner Bank?");
    for (const f of fragen) {
      const h3 = c.querySelector(`h3#${f.id}`)!;
      expect(h3.textContent).toBe(f.frage);
      expect(nb(h3.parentElement!.textContent)).toContain(f.antwort[0]);
    }
    const nr1 = giroReihe[0];
    expect(nb(c.textContent)).toContain(`Vorn in unserem Vergleich liegt ${nr1.name}`);
  });
});

describe("Girokonto-Vergleich: Guthabenkonto und Schufa (SEO116)", () => {
  it("zwei Fragen als H3 im Abschnitt „Girokonto trotz Schufa-Eintrag“, erster Satz die Antwort, Zahl ohne Dispo aus den Daten", () => {
    const c = zeige();
    const schufa = c.querySelector("h2#schufa")!;
    const fragen = giroSchufaFragen();
    expect(fragen.map((f) => f.frage)).toEqual(["Bekomme ich ein Girokonto trotz Schufa-Eintrag?", "Was ist ein Guthabenkonto?"]);
    for (const f of fragen) {
      const h3 = c.querySelector(`h3#${f.id}`)!;
      expect(h3.textContent).toBe(f.frage);
      expect(Boolean(schufa.compareDocumentPosition(h3) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
      expect(nb(h3.parentElement!.textContent)).toContain(f.antwort[0]);
    }
    expect(fragen[0].antwort[0].startsWith("Ja, ein Basiskonto.")).toBe(true);
    expect(fragen[1].antwort[0].startsWith("Ein Guthabenkonto ist")).toBe(true);
    expect(fragen[1].antwort.join(" ")).toContain(`Bei ${giroOhneDispo} der ${giroAnzahl} Girokonten`);
    const auslaender = c.querySelector("h2#auslaender")!;
    for (const f of fragen) expect(Boolean(c.querySelector(`h3#${f.id}`)!.compareDocumentPosition(auslaender) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
  });

  // SEO117 R4 (funnel-landkarte Rang 5): „konto trotz schufa“ und „bankkonto ohne schufa“ wortgleich im Abschnitt, vor dem Basiskonto
  it("SEO117 R4: Abschnitt Schufa nennt „Konto trotz Schufa“ und „Bankkonto ohne Schufa“ wortgleich vor dem Basiskonto", () => {
    const c = zeige();
    const satz = [...c.querySelectorAll("p")].find((p) => nb(p.textContent).startsWith("Dann suchst du ein Konto trotz Schufa"))!;
    expect(nb(satz.textContent)).toBe("Dann suchst du ein Konto trotz Schufa oder ein Bankkonto ohne Schufa-Abfrage. Ein Girokonto bekommst du in beiden Fällen.");
    expect(Boolean(c.querySelector("h2#schufa")!.compareDocumentPosition(satz) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    expect(Boolean(satz.compareDocumentPosition(c.querySelector("h3#basiskonto")!) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
  });
});
