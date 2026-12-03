import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { ANKER_VERGLEICH } from "@/data/ankertexte";

// SEO81 (25.11.2026, data/seo/LINKS.md „Ankertexte ohne Suchwort“): Textlinks in den Blogbeiträgen auf Depot-, Girokonto-
// und Gold-Vergleich tragen das Suchwort der Zielseite, nicht „Zum Depot-Vergleich“ oder „Der passende Vergleich“.
const seiten = import.meta.glob(["./wissen/*.tsx", "./blog/HalalEtf.tsx", "./blog/BestesBankkontoFuerMuslime.tsx"], { eager: true }) as Record<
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

  it("kein Beitrag nennt die alten Ankertexte (außer dem Schluss-Knopf in /blog/halal-etf)", () => {
    expect(Object.keys(seiten).length).toBeGreaterThan(20);
    for (const [pfad, m] of Object.entries(seiten)) {
      const Seite = m.default;
      const { container } = render(
        <MemoryRouter>
          <Seite />
        </MemoryRouter>,
      );
      const links = [...container.querySelectorAll("a")].filter((a) => ZIELE.includes(a.getAttribute("href") ?? ""));
      // Seit SEO100 (Prüfliste B15): die Einträge in /blog/halal-etf tragen wie bei Base44 keinen Link zum Depot-Vergleich mehr (vorher
      // „Zum Depot-Vergleich →“, data-aufruf="eintrag-depot-vergleich"). Nirgends gibt es diese Eintrags-Links.
      const istEintragsLink = (a: Element) => a.getAttribute("data-aufruf") === "eintrag-depot-vergleich";
      expect(links.filter(istEintragsLink).length, `${pfad}: Eintrags-Links gibt es nicht mehr`).toBe(0);
      const alte = links.map((a) => (a.textContent ?? "").trim()).filter((t) => ALT.test(t));
      const istBestenliste = pfad.endsWith("HalalEtf.tsx") || pfad.endsWith("BestesBankkontoFuerMuslime.tsx");
      if (istBestenliste) {
        expect(container.querySelectorAll("article").length, `${pfad}: keine ETF-Einträge gefunden`).toBeGreaterThan(0);
      }
      // Erlaubt ist in /blog/halal-etf ein Knopf mit dem alten Text: der Schluss-Aufruf („Zum Depot-Vergleich für Muslime“). Der Aufruf C3
      // und die Karte links führen auf die Top-3-Seite. Sonst kein alter Ankertext.
      const erlaubt = istBestenliste ? 1 : 0;
      expect(alte.length, `${pfad}: ${alte.join(" | ")}`).toBe(erlaubt);
      cleanup();
    }
  });
});
