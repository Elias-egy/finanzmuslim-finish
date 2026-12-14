import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { beforeEach, describe, expect, it, vi } from "vitest";
import VergleichAssistent from "./VergleichAssistent";
import { auswahlAus, bausteine } from "@/data/vergleichAssistent";
import { werteAus } from "@/lib/vergleichAssistent";

/**
 * SEO115 Variante A (Elias, 07.12.2026, Regel 20): Der geführte Check ordnet nur nach Passung. Ein Partnerlink rückt keinen Anbieter vor:
 * die frühere Karte „Passt auch, mit Anleitung zum Start“ (erster Treffer mit Partnerlink vor besser passenden) gibt es nicht mehr.
 */
const ANTWORTEN = { vorhaben: ["anlegen"] };

const zeige = () => {
  sessionStorage.setItem("fm-vergleich-start-4", JSON.stringify({ ort: "ergebnis", antworten: ANTWORTEN }));
  return render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/vergleich/start"]}>
        <VergleichAssistent />
      </MemoryRouter>
    </HelmetProvider>,
  ).container;
};

describe("Geführter Check: Reihenfolge nur nach Passung (Regel 20)", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.stubGlobal("scrollTo", () => {});
  });

  it("zeigt keine Karte „Passt auch, mit Anleitung zum Start“ und kein Partner rückt vor", () => {
    const c = zeige();
    expect(c.textContent).not.toContain("mit Anleitung zum Start");
    expect(c.textContent).toContain("hat keinen Einfluss auf Note oder Platz");
  });

  it("Fall mit Kosten-Wunsch: die Karten folgen der Passung, ein Partner rückt nicht als eigene Karte vor", () => {
    sessionStorage.setItem("fm-vergleich-start-4", JSON.stringify({ ort: "ergebnis", antworten: { vorhaben: ["anlegen"], wichtig: ["kosten"] } }));
    const depot = bausteine.find((b) => b.id === "depot")!;
    const e = werteAus(depot.anbieter, depot.kategorie, depot.finanzMax, auswahlAus("depot", { vorhaben: ["anlegen"], wichtig: ["kosten"] } as never));
    // Bis Release 2 (08.12.2026) hatten hier Nr. 1 und Nr. 2 (Trading 212, BBBank) keinen Partnerlink. Trading 212 steht nicht mehr im Vergleich; die Passung ordnet allein
    // nach Formel und Wunsch, ein Partnerlink zählt nicht (Regel 20, `unabhaengig.test.ts`).
    expect(e.passt.length).toBeGreaterThan(3);
    expect(e.passt.some((t) => !t.anbieter.link)).toBe(true);
    const c = render(
      <HelmetProvider>
        <MemoryRouter initialEntries={["/vergleich/start"]}>
          <VergleichAssistent />
        </MemoryRouter>
      </HelmetProvider>,
    ).container;
    const text = c.textContent ?? "";
    expect(text).not.toContain("mit Anleitung zum Start");
    const abschnitt = [...c.querySelectorAll("section")].find((x) => x.textContent?.includes(depot.titel))!;
    const a = abschnitt.textContent ?? "";
    expect(a).toContain(e.passt[0].anbieter.name);
    // Alle weiteren Treffer warten in der Klappe, auch die Partner; der Partner an dritter Stelle steht nicht sichtbar neben der Empfehlung.
    expect(a).toMatch(/\d+ weitere passen auch/);
    expect(a).not.toContain(e.passt[3].anbieter.name);
  });
});
