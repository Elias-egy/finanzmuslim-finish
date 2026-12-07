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
    expect(c.textContent).toContain("ändert weder seine Note noch seinen Platz");
  });

  it("Fall mit Nr. 1 ohne Partnerlink: Trading 212 vorn, BBBank dahinter, S Broker (Partner) dritte Stelle; der Partner rückt nicht als eigene Karte vor", () => {
    sessionStorage.setItem("fm-vergleich-start-4", JSON.stringify({ ort: "ergebnis", antworten: { vorhaben: ["anlegen"], wichtig: ["kosten"] } }));
    const depot = bausteine.find((b) => b.id === "depot")!;
    const e = werteAus(depot.anbieter, depot.kategorie, depot.finanzMax, auswahlAus("depot", { vorhaben: ["anlegen"], wichtig: ["kosten"] } as never));
    // Voraussetzung des früheren Fehlers: Nr. 1 ohne Link, Nr. 2 ohne Link, ein Partner weiter hinten.
    expect(e.passt[0].anbieter.link).toBeFalsy();
    expect(e.passt[1].anbieter.link).toBeFalsy();
    expect(e.passt.slice(2).some((t) => t.anbieter.link)).toBe(true);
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
    // Der erste Partner der Formel (dritte Stelle) steht nicht sichtbar neben der Empfehlung, sondern wartet in der Klappe wie jeder andere.
    const ersterPartner = e.passt.find((t) => t.anbieter.link)!;
    expect(e.passt.indexOf(ersterPartner)).toBeGreaterThan(1);
    expect(a).not.toContain(ersterPartner.anbieter.name);
    expect(a).toMatch(/\d+ weitere passen auch/);
  });
});
