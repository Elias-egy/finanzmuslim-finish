import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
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

  it("die vier Links auf die Beiträge stehen unter der Liste in „Mehr dazu im Blog“, jeder einmal", () => {
    const c = zeige();
    const block = c.querySelector("#halal-liste-blog")!.closest("section")!;
    const anlagen = [...c.querySelectorAll('a[href^="/halal-anlagen/"]')];
    expect(vor(anlagen[anlagen.length - 1], block)).toBe(true);
    for (const pfad of ["/blog/halal-aktien", "/vorlagen/top-100-halal-aktien/voll-8mq4", "/blog/halal-etf", "/blog/halal-investieren"])
      expect(block.querySelectorAll(`a[href="${pfad}"]`), pfad).toHaveLength(1);
  });
});
