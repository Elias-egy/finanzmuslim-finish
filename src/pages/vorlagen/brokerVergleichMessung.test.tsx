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

  it("führt mit dem Vergleich ein und gibt am Ende die freie Wahl: die ersten drei Depots in der Reihenfolge des Depot-Vergleichs, mit oder ohne Partnerweg (GB1, VG23; seit 07.12.2026 nach Formel)", () => {
    const { container } = zeige();
    // VG27: Oben steht nur die Länderwahl (Elias VG26-01), kein Anbieter-Knopf.
    expect([...container.querySelectorAll("[data-broker-versprechen] a")].filter((a) => !a.closest('nav[aria-label="Land wählen"]'))).toEqual([]);
    const wahl = container.querySelector("[data-broker-wahl]")!;
    const karten = [...wahl.querySelectorAll("[data-broker-karte]")].map((k) => k.getAttribute("data-broker-karte"));
    // Regel 20 (07.12.2026): Die Reihenfolge ist die der Formel, nicht fest, und der Partnerlink zählt nicht: Platz 1 bis 3 der Formel, auch ohne Partnerweg.
    const plaetze = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] })
      .passt.filter((t) => !t.kredit)
      .slice(0, 3);
    expect(karten).toEqual(plaetze.map((t) => (t.anbieter.link ? t.anbieter.link.replace(/^\/out\//, "").split("?")[0] : t.anbieter.id)));
    // Ein Depot ohne Partnerlink bekommt einen normalen Link: Website, neuer Tab, nofollow, kein /out/, kein Stern.
    for (const t of plaetze.filter((p) => !p.anbieter.link)) {
      const a = wahl.querySelector(`[data-broker-karte="${t.anbieter.id}"] a`)!;
      expect(a.getAttribute("href")).toBe(`https://${t.anbieter.domain}`);
      expect(a.getAttribute("rel")).toBe("nofollow noopener");
      expect(a.textContent).not.toContain("*");
    }
    expect(wahl.querySelector('[data-broker-karte="s-broker"] a')!.getAttribute("href")).toBe("/out/s-broker?src=bvsbd");
    if (karten.includes("flatex")) expect(wahl.querySelector('[data-broker-karte="flatex"] a')!.getAttribute("href")).toBe("/out/flatex?src=bvfx");
    // Elias 03.12.2026: „Scalable nicht“, keine Honorable Mention mehr, kein Scalable-Link und kein Name auf der Seite.
    expect(wahl.querySelector("[data-broker-weitere]")).toBeNull();
    expect(container.querySelector('a[href*="scalable"]')).toBeNull();
    expect(container.textContent).not.toMatch(/Scalable|Honorable/i);
  });

  it("zeigt die Order als Grundpreis ohne „ab“, der flatex-Satz zum Kreditrahmen ist weg (VG27)", () => {
    const { container } = zeige();
    const zeile = [...container.querySelectorAll("tr")].find((t) => t.textContent?.startsWith("Order ab"))!;
    const preise = [...zeile.querySelectorAll("td")].map((t) => t.textContent ?? "");
    expect(preise).toHaveLength(3);
    // Grundpreis je Order, nie „ab“ und nie ein Staffelzusatz.
    for (const p of preise) expect(p).toMatch(/^\d+(,\d+)?\s?€$/);
    expect(container.querySelector("[data-broker-regeln]")!.textContent).not.toMatch(/Kreditrahmen/);
    expect(container.querySelector("[data-broker-regeln]")!.textContent).toMatch(/Einen Wertpapierkredit beantragst du nicht\./);
  });

  it("zeigt dieselben drei Anbieter in derselben Reihenfolge wie der Depot-Vergleich, flatex zuerst (Formel seit 08.12.2026), und verlinkt direkt auf /vergleich/depot (VG23)", () => {
    const { container } = zeige();
    const plaetze = werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] })
      .passt.filter((t) => !t.kredit)
      .slice(0, 3);
    const kopf = [...container.querySelectorAll("[data-broker-tabelle] thead th")].slice(1).map((t) => t.textContent ?? "");
    expect(kopf).toHaveLength(3);
    plaetze.forEach((t, i) => {
      expect(kopf[i]).toContain(t.anbieter.name);
      expect(kopf[i]).toContain(`Nr. ${i + 1}`);
    });
    expect(plaetze[0].anbieter.name).toBe("S Broker");
    const karten = [...container.querySelectorAll("[data-broker-karte]")].map((k) => k.getAttribute("data-broker-karte"));
    expect(karten).toEqual(plaetze.map((t) => (t.anbieter.link ? t.anbieter.link.replace("/out/", "") : t.anbieter.id)));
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
