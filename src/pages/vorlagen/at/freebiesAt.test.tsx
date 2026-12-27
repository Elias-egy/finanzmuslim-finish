import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

vi.mock("@/lib/messung", () => ({ ereignis: () => {} }));

const { default: BrokerVergleichAt } = await import("./BrokerVergleichAt");
const { default: GirokontoBonusAt } = await import("./GirokontoBonusAt");
const { default: BrokerVergleich } = await import("../BrokerVergleich");
const { default: GirokontoBonus } = await import("../GirokontoBonus");
const { AT_BROKER, AT_KONTEN } = await import("@/data/land/freebieAt");

const zeige = (pfad: string, seite: ReactNode) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[pfad]}>{seite}</MemoryRouter>
    </HelmetProvider>,
  );

class Leer {
  observe() {}
  unobserve() {}
  disconnect() {}
}

/**
 * VG26/VG27 (Elias 06.12.2026): Österreich-Fassungen der Freebies KONTO und BROKER, 1:1 im Stil, ohne Selbsttest, echte Top 3
 * des Österreich-Vergleichs (VG26-02), Länderwahl oben rechts auch auf den deutschen Fassungen (VG26-01).
 */
describe("Freebies Österreich (VG26/VG27)", () => {
  beforeEach(() => {
    vi.stubGlobal("IntersectionObserver", Leer);
    vi.stubGlobal("ResizeObserver", Leer);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("Broker: die echte Top 3 des Österreich-Depot-Vergleichs, auch ohne Partnerlink", () => {
    expect(AT_BROKER.map((k) => k.id)).toEqual(["smartbroker-plus-depot-at", "scalable-capital-depot-at", "traders-place-depot-at"]);
  });

  it("Broker: Knopf zum Anbieter nur mit Partnerweg, sonst in den Vergleich; kein Selbsttest, kein Kreditrahmen", () => {
    const { container } = zeige("/at/vorlagen/broker-vergleich", <BrokerVergleichAt />);
    const hrefs = [...container.querySelectorAll("[data-broker-karte] a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/out/smartbroker-at?src=atbv1", "/out/scalable-at?src=atbv2", "/out/traders-place-at?src=atbv3"]);
    expect(container.textContent).not.toContain("Smartbroker+ im Vergleich ansehen");
    expect(container.textContent).not.toMatch(/Kreditrahmen|Match|Selbsttest/);
    expect(container.querySelector("[data-broker-regeln]")!.textContent).toContain("Einen Wertpapierkredit beantragst du nicht.");
    // LG3e (24.12.2026): Das Freebie rechnet wie die Seite; seit Scalables Beleg vom 23.12. steht flatex auf 4, sein Hinweis fällt mit ihm aus den Top 3.
    expect(container.querySelector("[data-flatex-risiko]")).toBeNull();
    expect(container.querySelector('nav[aria-label="Land wählen"]')).not.toBeNull();
    expect(container.querySelector('a[href="/check"], a[href^="/check?"]')).toBeNull();
  });

  it("Konto: Top 3 des Österreich-Girokonto-Vergleichs, Länderwahl oben", () => {
    expect(AT_KONTEN.map((k) => k.id)).toEqual(["dkb-girokonto-at", "n26-standard-at", "trade-republic-girokonto-at"]);
    const { container } = zeige("/at/vorlagen/girokonto-bonus", <GirokontoBonusAt />);
    expect(container.querySelector('nav[aria-label="Land wählen"]')).not.toBeNull();
    expect(container.textContent).not.toMatch(/Match/);
  });

  it("deutsche Freebies tragen die Länderwahl oben rechts im Kopf", () => {
    for (const [pfad, seite] of [
      ["/vorlagen/broker-vergleich", <BrokerVergleich key="b" />],
      ["/vorlagen/girokonto-bonus", <GirokontoBonus key="g" />],
    ] as const) {
      const { container, unmount } = zeige(pfad, seite);
      const kopf = container.querySelector("header")!;
      const wahl = kopf.querySelector('nav[aria-label="Land wählen"]');
      expect(wahl, pfad).not.toBeNull();
      expect(wahl!.querySelector('a[href="/at' + pfad + '"]'), pfad).not.toBeNull();
      unmount();
    }
  });
});
