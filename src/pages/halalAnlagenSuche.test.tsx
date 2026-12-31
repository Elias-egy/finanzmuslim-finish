import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { beitragName } from "@/data/wissenBeitraege";
import HalalAnlagen from "./HalalAnlagen";

/** Website-Plan c2-anlagen-suche: Suche direkt unter dem ersten Satz, die Absätze mit Links wortgleich unter der Liste. */
describe("Halal-Anlagen: Suche zuerst", () => {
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
    ).container;
  const vor = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("zwischen Überschrift und Suche steht genau ein Absatz", () => {
    const c = zeige();
    const h1 = c.querySelector("h1")!;
    const suche = c.querySelector('input[type="search"]')!;
    const dazwischen = [...c.querySelectorAll("p")].filter((p) => vor(h1, p) && vor(p, suche));
    expect(dazwischen).toHaveLength(1);
    expect(dazwischen[0].textContent).toMatch(/^\d+ Anlagen mit ISIN/);
  });

  it("beide Absätze stehen einmal, wortgleich und mit allen vier Links direkt unter der Liste", () => {
    const c = zeige();
    const block = c.querySelector('[data-testid="verweise-unter-liste"]')!;
    const anlagen = [...c.querySelectorAll('a[href^="/halal-anlagen/"]')];
    expect(vor(anlagen[anlagen.length - 1], block)).toBe(true);
    expect(vor(block, c.querySelector("#welche-anlagen")!)).toBe(true);
    expect([...block.querySelectorAll("p")].map((p) => p.textContent)).toEqual([
      `Du suchst einzelne Aktien? ${beitragName("/blog/halal-aktien")}. Die ganze Liste: 100 bekannte Aktien, einzeln geprüft.`,
      `Welche Halal ETFs am besten abschneiden, steht in ${beitragName("/blog/halal-etf")}. Du fängst gerade an? ${beitragName("/blog/halal-investieren")}.`,
    ]);
    expect([...block.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([
      "/blog/halal-aktien",
      "/vorlagen/top-100-halal-aktien/voll-8mq4",
      "/blog/halal-etf",
      "/blog/halal-investieren",
    ]);
    expect(c.textContent!.split("Du suchst einzelne Aktien?")).toHaveLength(2);
  });
});
