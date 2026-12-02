import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

// SEO81 (25.11.2026, data/seo/LINKS.md „Ankertexte ohne Suchwort“): Textlinks in den Blogbeiträgen auf Depot-, Girokonto-
// und Gold-Vergleich tragen das Suchwort der Zielseite, nicht „Zum Depot-Vergleich“ oder „Der passende Vergleich“.
const seiten = import.meta.glob(["./wissen/*.tsx", "./blog/HalalEtf.tsx"], { eager: true }) as Record<
  string,
  { default: React.ComponentType }
>;

const ZIELE = Object.keys(ANKER_VERGLEICH);
const ALT = /^(Zum (Depot|Girokonto)-Vergleich|Depot-Vergleich|Girokonto-Vergleich|Gold-Vergleich|Der passende Vergleich)/;

describe("Ankertexte der Vergleichs-Links in den Beiträgen", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterAll(() => vi.unstubAllGlobals());

  it("kein Beitrag nennt die alten Ankertexte (außer den Knöpfen und den Eintrags-Links in /blog/halal-etf)", () => {
    expect(Object.keys(seiten).length).toBeGreaterThan(20);
    for (const [pfad, m] of Object.entries(seiten)) {
      const Seite = m.default;
      const { container } = render(
        <MemoryRouter>
          <Seite />
        </MemoryRouter>,
      );
      const links = [...container.querySelectorAll("a")].filter((a) => ZIELE.includes(a.getAttribute("href") ?? ""));
      // Muster (SEO99): In /blog/halal-etf trägt jeder ETF-Eintrag am Ende einen schmalen Link „Zum Depot-Vergleich →“ (data-aufruf="eintrag-depot-vergleich").
      // Das ist ein Knopf-Link wie bei Base44 („Learn more“), kein Fließtext-Link: genau einer je Eintrag, nicht mehr.
      const istEintragsLink = (a: Element) => a.getAttribute("data-aufruf") === "eintrag-depot-vergleich";
      const eintragsLinks = links.filter(istEintragsLink);
      const alte = links
        .filter((a) => !istEintragsLink(a))
        .map((a) => (a.textContent ?? "").trim())
        .filter((t) => ALT.test(t));
      if (pfad.endsWith("HalalEtf.tsx")) {
        const eintraege = container.querySelectorAll("article").length;
        expect(eintraege, `${pfad}: keine ETF-Einträge gefunden`).toBeGreaterThan(0);
        expect(eintragsLinks.length, `${pfad}: Eintrags-Links müssen eins zu eins zu den ETF-Einträgen passen`).toBe(eintraege);
        eintragsLinks.forEach((a) => expect((a.textContent ?? "").trim()).toBe("Zum Depot-Vergleich →"));
      } else {
        expect(eintragsLinks.length, `${pfad}: Eintrags-Links gibt es nur in /blog/halal-etf`).toBe(0);
      }
      // Erlaubt ist in /blog/halal-etf ein Knopf mit dem alten Text: der Schluss-Aufruf. Die Seitenkarte (R2) führt seit SEO99-13 auf die
      // Top-3-Seite und trägt einen eigenen Text. Sonst kein alter Ankertext.
      const erlaubt = pfad.endsWith("HalalEtf.tsx") ? 1 : 0;
      expect(alte.length, `${pfad}: ${alte.join(" | ")}`).toBe(erlaubt);
      cleanup();
    }
  });
});
