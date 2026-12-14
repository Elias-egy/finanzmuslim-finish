import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichDepot from "./VergleichDepot";
import HalalEtf from "./blog/HalalEtf";
import { halalAnlagen } from "@/data/halalAnlagen";
import { h1Text, seoTitel } from "@/data/anlageSeo";
import { suchname } from "@/data/anlageSuchname";

/* SEO92, Plan 2026-11-30-seo89-anlagen-seiten-strategie.md Abschnitt 3.4 (Guide D36: ein Produktname gehört genau einer Seite). */
describe("Namensbesitz der Anlagen-Namen", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => cleanup());

  const zeige = (Seite: () => JSX.Element, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    );
  const RM = "/halal-anlagen/royal-mint-responsibly-sourced-physical-gold";

  it("Edelmetalle: der Kasten „Unser Favorit für Gold“ steht nicht mehr über der Liste (Elias VG21-03), der Name der Anlage bleibt als Link im Text", () => {
    const { container } = zeige(VergleichEdelmetalle, "/vergleich/edelmetalle");
    const h2 = [...container.querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).not.toContain("Unser Favorit für Gold");
    expect(h2).not.toContain("Royal Mint Gold-ETC");
    expect(container.querySelector("#nummer-eins-gold")).toBeNull();
    expect(container.textContent).not.toContain("Unser Favorit für Gold");
    expect(container.textContent).not.toContain("Kosten, Kurs und Zertifikat ansehen");
    expect([...container.querySelectorAll(`a[href="${RM}"]`)].length).toBeGreaterThan(0);
  });

  it("Edelmetalle: die Anlagen im Text sind mit Namen verlinkt (Royal Mint, Invesco, WisdomTree, Silber, Platin, Palladium)", () => {
    const { container } = zeige(VergleichEdelmetalle, "/vergleich/edelmetalle");
    const ziele = new Map([...container.querySelectorAll('a[href^="/halal-anlagen/"]')].map((a) => [a.getAttribute("href")!, a.textContent ?? ""]));
    for (const slug of [
      "invesco-physical-gold-etc",
      "wisdomtree-physical-gold",
      "wisdomtree-physical-silver",
      "wisdomtree-physical-platinum",
      "wisdomtree-physical-palladium",
    ]) {
      expect(ziele.has(`/halal-anlagen/${slug}`), slug).toBe(true);
    }
    expect([...container.querySelectorAll(`a[href="${RM}"]`)].some((a) => a.textContent === "Royal-Mint-ETC")).toBe(true);
    // Der Text der Tabellenzelle bleibt wörtlich wie in den Daten
    expect(container.textContent).toContain("Royal Mint (lieferbar), Invesco, WisdomTree, alle mit jährlichem Zertifikat");
  });

  it("Depot: Royal Mint Gold ist im Kriterientext mit Namen verlinkt, der Satz entspricht der Rechnung", () => {
    const { container } = zeige(VergleichDepot, "/vergleich/depot");
    const link = container.querySelector(`a[href="${RM}"]`);
    expect(link?.textContent).toBe("Royal Mint Gold");
    expect(container.textContent).toContain("Jede Anlage zählt einen Punkt, Royal Mint Gold 1,75 Punkte.");
  });

  it("Blog halal-etf: keine H3 eines ETF ist gleich dem Title, der H1 oder dem Suchnamen der Einzelseite", () => {
    const { container } = zeige(HalalEtf, "/blog/halal-etf");
    const h3 = [...container.querySelectorAll("h3")].map((h) => h.textContent ?? "");
    expect(h3.length).toBeGreaterThanOrEqual(8);
    const verboten = new Set<string>();
    for (const a of halalAnlagen) {
      verboten.add(seoTitel(a));
      verboten.add(h1Text(a));
      verboten.add(suchname(a));
      verboten.add(a.name);
    }
    for (const t of h3) expect(verboten.has(t), t).toBe(false);
    // Elias, 03.11.2026 (Regelbuch seo-und-blog): Überschriften ohne Doppelpunkt
    for (const t of h3.filter((x) => /^\d+\./.test(x))) expect(t).not.toContain(":");
  });

  it("HSBC-Seiten tragen „HSBC“ vorn, die MSCI-Index-Namen gehören den iShares-Seiten", () => {
    for (const a of halalAnlagen.filter((x) => x.slug.startsWith("hsbc-"))) {
      expect(seoTitel(a).startsWith("HSBC "), a.slug).toBe(true);
      expect(h1Text(a).startsWith("HSBC "), a.slug).toBe(true);
    }
    for (const slug of ["ishares-msci-world-islamic", "ishares-msci-usa-islamic", "ishares-msci-emerging-markets-islamic"]) {
      const a = halalAnlagen.find((x) => x.slug === slug)!;
      expect(seoTitel(a).startsWith("iShares MSCI "), slug).toBe(true);
    }
  });
});
