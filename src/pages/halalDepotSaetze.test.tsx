import "@/test/landDaten";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import { DERIVATE, KAUF_FINANZEN, KAUF_GESCHAEFT, KREDIT_MARGIN, ZINS_RIBA, ZINS_SPENDEN } from "@/data/halalDepotSaetze";

// SEO96 (01.12.2026), Elias VG19-04 (Vault raw/2026-12-01-elias-vg19-04-intern-durchgang-fakten-sterne-reiter-geld.md): unter dem Depot-Vergleich
// „Jetzt nur noch das mit Halal und so, ne?“ und „Unten den Blog, das macht dann die SEO Session.“ Der Halal-Teil unter dem deutschen und dem
// österreichischen Depot-Vergleich trägt dieselben belegten Sätze; fällt einer weg, schlägt dieser Test an.
describe("Halal-Teil unter dem Depot-Vergleich (DE und AT)", () => {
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

  const SAETZE = [ZINS_RIBA, ZINS_SPENDEN, KAUF_GESCHAEFT, KAUF_FINANZEN, KREDIT_MARGIN, DERIVATE];

  for (const pfad of ["/vergleich/depot", "/at/vergleich/depot"]) {
    it(`${pfad}: alle belegten Halal-Sätze stehen im Text, vor den Kosten`, () => {
      const { container } = render(
        <MemoryRouter initialEntries={[pfad]}>
          <VergleichDepot />
        </MemoryRouter>,
      );
      const text = (container.textContent ?? "").replace(/\s+/g, " ");
      for (const satz of SAETZE) expect(text).toContain(satz);
      const h3 = [...container.querySelectorAll("h3")].map((h) => h.textContent?.trim());
      expect(h3).toContain("Was kaufst du im Depot?");
      expect(h3).toContain("Finger weg von Optionen und Futures");
      // Der Halal-Teil steht vor dem Abschnitt zu den Kosten (Reihenfolge der H2 im Text, ohne Inhaltsverzeichnis).
      const h2 = [...container.querySelectorAll("h2")].map((h) => h.textContent?.trim() ?? "");
      const halal = h2.findIndex((t) => /^Worauf achte/.test(t));
      const kosten = h2.findIndex((t) => /Kosten/.test(t));
      expect(halal).toBeGreaterThan(-1);
      expect(halal).toBeLessThan(kosten);
    });
  }

  it("kein öffentlicher Satz, dass Hebel oder Derivate kein Minuspunkt sind (Regelbuch vergleiche-und-rangfolge, Nie 30.11.)", () => {
    for (const pfad of ["/vergleich/depot", "/at/vergleich/depot"]) {
      const { container, unmount } = render(
        <MemoryRouter initialEntries={[pfad]}>
          <VergleichDepot />
        </MemoryRouter>,
      );
      expect(container.textContent ?? "").not.toMatch(/(Hebel|Derivat|Optionen|Futures)[^.]{0,80}kein Minuspunkt/i);
      unmount();
    }
  });
});
