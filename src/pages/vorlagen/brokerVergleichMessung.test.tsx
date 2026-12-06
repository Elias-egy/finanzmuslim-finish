import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const ereignis = vi.fn();
vi.mock("@/lib/messung", () => ({ ereignis: (...a: unknown[]) => ereignis(...a) }));

// IntersectionObserver von Hand: der Test sagt, wann der letzte Abschnitt ins Bild kommt.
let melden: ((e: { isIntersecting: boolean }[]) => void) | null = null;
class Beobachter {
  constructor(cb: (e: { isIntersecting: boolean }[]) => void) {
    melden = cb;
  }
  observe() {}
  disconnect() {}
}

const { default: BrokerVergleich } = await import("./BrokerVergleich");
const { depotAnzeige } = await import("@/data/anzeige/depot");
const { DEPOT_FINANZ_MAX } = await import("@/data/brokerVergleich");
const { werteAus } = await import("@/lib/vergleichAssistent");

const zeige = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/vorlagen/broker-vergleich"]}>
        <BrokerVergleich />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("Broker-Freebie: Seite und Messung", () => {
  beforeEach(() => {
    ereignis.mockClear();
    melden = null;
    vi.stubGlobal("IntersectionObserver", Beobachter);
  });
  afterEach(() => vi.unstubAllGlobals());

  it("zählt freebie_ende, wenn die zwei Regeln ins Bild kommen", () => {
    zeige();
    expect(ereignis).not.toHaveBeenCalledWith("freebie_ende", expect.anything());
    melden?.([{ isIntersecting: true }]);
    expect(ereignis).toHaveBeenCalledWith("freebie_ende", expect.objectContaining({ wort: "broker-vergleich" }));
  });

  it("führt mit dem Vergleich ein und gibt am Ende die freie Wahl: S Broker, Smartbroker+, flatex wie im Depot-Vergleich (GB1, VG23)", () => {
    const { container } = zeige();
    // VG27: Oben steht nur die Länderwahl (Elias VG26-01), kein Anbieter-Knopf.
    expect([...container.querySelectorAll("[data-broker-versprechen] a")].filter((a) => !a.closest('nav[aria-label="Land wählen"]'))).toEqual([]);
    const wahl = container.querySelector("[data-broker-wahl]")!;
    const karten = [...wahl.querySelectorAll("[data-broker-karte]")].map((k) => k.getAttribute("data-broker-karte"));
    expect(karten).toEqual(["s-broker", "smartbroker", "flatex"]);
    expect(wahl.querySelector('[data-broker-karte="s-broker"] a')!.getAttribute("href")).toBe("/out/s-broker?src=bvsbd");
    expect(wahl.querySelector('[data-broker-karte="flatex"] a')!.getAttribute("href")).toBe("/out/flatex?src=bvfx");
    // Elias 03.12.2026: „Scalable nicht“, keine Honorable Mention mehr, kein Scalable-Link und kein Name auf der Seite.
    expect(wahl.querySelector("[data-broker-weitere]")).toBeNull();
    expect(container.querySelector('a[href*="scalable"]')).toBeNull();
    expect(container.textContent).not.toMatch(/Scalable|Honorable/i);
  });

  it("zeigt die Order als Grundpreis ohne „ab“, der flatex-Satz zum Kreditrahmen ist weg (VG27)", () => {
    const { container } = zeige();
    const zeile = [...container.querySelectorAll("tr")].find((t) => t.textContent?.startsWith("Order ab"))!;
    expect([...zeile.querySelectorAll("td")].map((t) => t.textContent)).toEqual(["0,95 €", "1 €", "5,90 €"]);
    expect(container.querySelector("[data-broker-regeln]")!.textContent).not.toMatch(/Kreditrahmen/);
    expect(container.querySelector("[data-broker-regeln]")!.textContent).toMatch(/Einen Wertpapierkredit beantragst du nicht\./);
  });

  it("zeigt dieselben drei Anbieter in derselben Reihenfolge wie der Depot-Vergleich, S Broker zuerst, und verlinkt direkt auf /vergleich/depot (VG23)", () => {
    const { container } = zeige();
    const plaetze = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] })
      .passt.filter((t) => !t.kredit && t.anbieter.link)
      .slice(0, 3);
    const kopf = [...container.querySelectorAll("[data-broker-tabelle] thead th")].slice(1).map((t) => t.textContent ?? "");
    expect(kopf).toHaveLength(3);
    plaetze.forEach((t, i) => {
      expect(kopf[i]).toContain(t.anbieter.name);
      expect(kopf[i]).toContain(`Nr. ${i + 1}`);
    });
    expect(plaetze[0].anbieter.name).toBe("S Broker");
    const karten = [...container.querySelectorAll("[data-broker-karte]")].map((k) => k.getAttribute("data-broker-karte"));
    expect(karten).toEqual(plaetze.map((t) => t.anbieter.link!.replace("/out/", "")));
    const ganz = container.querySelector("[data-broker-ganzer-vergleich] a")!;
    expect(ganz.getAttribute("href")).toBe("/vergleich/depot");
    expect(/^\/(wissen|vergleich\/depot-)/.test(ganz.getAttribute("href")!)).toBe(false);
  });

  it("hat den Test für Unsichere ganz unten", () => {
    const { container } = zeige();
    expect(container.querySelector("[data-broker-test] a")!.getAttribute("href")).toContain("/check?quelle=broker-vergleich");
    screen.getByText("Noch unsicher, welcher?");
  });
});
