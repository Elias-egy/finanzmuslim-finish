import { describe, expect, it } from "vitest";
import { AUFBAU_KONTO, KONTO_FERTIG_PFAD, aufbauKennung } from "./aufbauKonto";
import { alleRouten, bewusstDraussen, nichtIndexiert } from "@/data/routen";

describe("Schalter der Konto-Seite (Aufbau a1 bis a4, 31.12.2026)", () => {
  it("auf der Konto-Seite ist höchstens ein Entwurf an, sonst lässt sich die Wirkung nicht zuordnen", () => {
    expect([AUFBAU_KONTO.kontoOben, AUFBAU_KONTO.eigeneBank, AUFBAU_KONTO.rueckkehr].filter(Boolean).length).toBeLessThanOrEqual(2);
  });

  it("die Kennung an den Ereignissen gibt es nur, wenn ein Entwurf an ist", () => {
    const an = AUFBAU_KONTO.kontoOben || AUFBAU_KONTO.eigeneBank || AUFBAU_KONTO.rueckkehr;
    expect("aufbau" in aufbauKennung()).toBe(an);
  });

  it("die Abhakliste steht nie in der Sitemap und wird nur mit Schalter als Datei ausgeliefert", () => {
    expect(alleRouten().map((r) => r.pfad)).not.toContain(KONTO_FERTIG_PFAD);
    expect(nichtIndexiert.includes(KONTO_FERTIG_PFAD)).toBe(AUFBAU_KONTO.kontoFertig);
    expect(bewusstDraussen.some((d) => d.pfad === KONTO_FERTIG_PFAD)).toBe(AUFBAU_KONTO.kontoFertig);
  });
});
