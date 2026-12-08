import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichEdelmetalle from "./VergleichEdelmetalle";

/**
 * SEO117 Runde 5: Title und H1 des Edelmetall-Vergleichs tragen das Checker-Zielwort „gold etc“ (3.600 Suchen) hinter „Edelmetalle kaufen“.
 * „goldsparplan“ und „goldsparplan vergleich“ gehören /blog/goldsparplan (Prüfung SEO117 R1 MUSS 1) und stehen weder im Title noch in der H1 noch als Überschrift.
 */
describe("Edelmetalle: Title und H1 mit Gold-ETC, ohne Goldsparplan (SEO117 R5)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
  });
  afterEach(cleanup);

  it("Title unter 60 Zeichen, Title und H1 mit „Gold-ETC“, ohne „Goldsparplan“", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/vergleich/edelmetalle"]}>
        <VergleichEdelmetalle />
      </MemoryRouter>,
    );
    const titel = document.title;
    const h1 = container.querySelector("h1")?.textContent ?? "";
    expect(titel.length).toBeLessThan(60);
    for (const t of [titel, h1]) {
      expect(t.toLowerCase().startsWith("edelmetalle kaufen 2026"), t).toBe(true);
      expect(t, t).toContain("Gold-ETC");
      expect(t.toLowerCase(), t).not.toContain("goldsparplan");
    }
    const ueberschriften = [...container.querySelectorAll("h2, h3")].map((h) => (h.textContent ?? "").toLowerCase());
    expect(ueberschriften.filter((h) => h.includes("goldsparplan"))).toEqual([]);
    // Hinweis Helfer B2 (bau-runde5b2.md): „sonst meist Abgeltungsteuer“ ohne Beleg, VIII R 7/17 betraf selbst einen anderen Gold-ETC.
    expect(container.textContent ?? "").not.toMatch(/Abgeltungsteuer|steuerlich der Unterschied/);
  });
});
