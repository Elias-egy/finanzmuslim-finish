import { describe, expect, it } from "vitest";
import { depotAnzeige } from "@/data/vergleichAnzeige";
import { DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import { depotNummerEinsZiel } from "@/lib/depotNummerEins";

describe("depotNummerEinsZiel", () => {
  const sieger = siegerDerSeite(depotAnzeige, "depot", DEPOT_FINANZ_MAX);
  // Regel 20 und 21 (07.12.2026): Die Nummer 1 kommt allein aus der Formel und braucht keinen Partnerlink. Ohne Link führt der Weg auf den Vergleich.
  const ziel = sieger?.link ?? "/vergleich/depot";

  it("führt auf denselben Weg wie der Kasten „Unsere Nummer 1“, ohne Partnerlink auf den Vergleich", () => {
    expect(ziel).toMatch(/^\/(out|vergleich)\//);
    expect(depotNummerEinsZiel()).toBe(ziel);
  });

  it("hängt die Klickquelle an", () => {
    expect(depotNummerEinsZiel("?src=g3c")).toBe(`${ziel}?src=g3c`);
  });
});
