import { cleanup, fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalAnlagen from "./HalalAnlagen";
import { halalAnlagen } from "@/data/halalAnlagen";
import { inGruppen } from "@/lib/anlageGruppen";
import { suchname } from "@/data/anlageSuchname";
import { seoTitel, h1Text } from "@/data/anlageSeo";
import { beitragName } from "@/data/wissenBeitraege";

/* SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 5 Schritt 3. */
describe("Hub /halal-anlagen", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    vi.spyOn(console, "warn").mockImplementation(() => {});
  });
  afterEach(() => cleanup());

  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/halal-anlagen"]}>
        <HalalAnlagen />
      </MemoryRouter>,
    );

  it("Title und H1 bleiben, wie sie sind: Für „halal anlagen“ liefert Ahrefs keine Messung (Plan Abschnitt 6)", () => {
    const { container } = zeige();
    expect(document.title).toBe(`Halal Anlagen Datenbank: ${halalAnlagen.length} Anlagen mit Nachweis`);
    expect(container.querySelector("h1")?.textContent).toBe("Halal Anlagen Datenbank");
  });

  it("H2 „Welche Anlagen kann ich als Muslim kaufen?“ nennt die Zahl je Gruppe aus den Daten, die Summe ist die Gesamtzahl", () => {
    const { container } = zeige();
    const h2 = [...container.querySelectorAll("h2")].find((h) => h.textContent === "Welche Anlagen kann ich als Muslim kaufen?")!;
    expect(h2).toBeDefined();
    const abschnitt = h2.closest("section")!;
    expect(abschnitt.textContent).toContain(`Hier stehen ${halalAnlagen.length} Anlagen`);
    const zeilen = [...abschnitt.querySelectorAll('[data-testid="anlagen-je-gruppe"] li')].map((li) => li.textContent);
    const erwartet = inGruppen(halalAnlagen).map(({ gruppe, anlagen }) => `${gruppe.titel}${anlagen.length}`);
    expect(zeilen).toEqual(erwartet);
    expect(inGruppen(halalAnlagen).reduce((n, g) => n + g.anlagen.length, 0)).toBe(halalAnlagen.length);
  });

  /** LGC 13 (31.12.2026): Der Name auf der Karte und eine mit Leerzeichen kopierte ISIN fanden vorher nichts. */
  it("Suche findet den sichtbaren Namen und eine kopierte ISIN mit Leerzeichen", () => {
    const { container } = zeige();
    const feld = container.querySelector("input")!;
    const treffer = (text: string) => {
      fireEvent.change(feld, { target: { value: text } });
      return [...container.querySelectorAll('a[href="/halal-anlagen/ishares-msci-world-islamic"]')].length;
    };
    expect(treffer("iShares MSCI World Islamic UCITS ETF")).toBeGreaterThan(0);
    expect(treffer("IE00 B27Y CN58")).toBeGreaterThan(0);
    expect(treffer("IE00 B27Y CN59")).toBe(0);
  });

  it("Ankertext der Links auf die Einzelseiten ist der Suchname", () => {
    const { container } = zeige();
    for (const a of halalAnlagen) {
      const texte = [...container.querySelectorAll(`a[href="/halal-anlagen/${a.slug}"]`)].map((l) => l.textContent ?? "");
      expect(texte.some((t) => t.includes(suchname(a))), a.slug).toBe(true);
    }
    // Suchname ist dieselbe Schreibweise wie vorn im Title der Einzelseite
    for (const a of halalAnlagen.filter((x) => seoTitel(x).includes(" halal?") && !seoTitel(x).startsWith("Ist "))) {
      expect(seoTitel(a).startsWith(suchname(a)), a.slug).toBe(true);
      expect(h1Text(a).length, a.slug).toBeGreaterThan(0);
    }
  });

  /* SEO118 R11 B1 (Guide D29, D30): Die Datenbank ist Zubringer, nicht Konkurrent; sie verlinkt die Beiträge, die „halal etf“ und
     „halal investieren“ tragen, mit dem Namen der Zielseite (Regel 27). SN4g-05 (Elias 25.12.2026: „Das ist doch kein Blog … Das alles
     kann eher unter der Seite, aber nicht oben“): die Links stehen unten in „Mehr dazu im Blog“, oben nur Titel, Satz und Suche. */
  it("unten in „Mehr dazu im Blog“ führen Links auf /blog/halal-etf und /blog/halal-investieren mit dem Namen der Zielseite, oben keine", () => {
    const { container } = zeige();
    const kopf = container.querySelector("h1")!.closest("section")!;
    expect(kopf.querySelectorAll("a[href^='/blog/']").length).toBe(0);
    const unten = container.querySelector("#halal-liste-blog")!.closest("section")!;
    for (const pfad of ["/blog/halal-etf", "/blog/halal-investieren", "/blog/halal-aktien"]) {
      const link = unten.querySelector(`a[href="${pfad}"]`);
      expect(link, pfad).not.toBeNull();
      expect(link!.querySelector("span")!.textContent).toBe(beitragName(pfad));
    }
  });

  it("jedes Bild trägt width und height", () => {
    const { container } = zeige();
    const bilder = [...container.querySelectorAll("img")];
    expect(bilder.length).toBeGreaterThan(0);
    for (const b of bilder) {
      expect(b.getAttribute("width"), b.outerHTML).toMatch(/^\d+$/);
      expect(b.getAttribute("height"), b.outerHTML).toMatch(/^\d+$/);
    }
  });
});
