import { afterEach, describe, expect, it } from "vitest";
import { HALAL_EXTRA } from "@/data/halalExtra";
import { VL_ANGEBOT, VL_PUNKTE, vlAngebotFuer, type VlAngebot } from "@/data/vlAngebot";
import { brokerVergleich } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { DEPOT_FINANZ_MAX } from "@/data/finanzMax";
import { rangfolge } from "@/lib/rangfolge";

/**
 * Vermögenswirksame Leistungen (Elias, 08.12.2026, SEO115-16): +0,5 auf die Note für jedes Depot mit belegtem Angebot. Stand 08.12.2026 ist kein Depot belegt, die
 * Liste ist leer; dieser Test hält den Mechanismus und die Regeln für jeden künftigen Eintrag fest.
 */
const BELEG: VlAngebot = {
  angebot: "Vermögenswirksame Leistungen im Depot",
  beleg: { url: "https://example.org/vl", stand: "08.12.2026", zitat: "Vermögenswirksame Leistungen sind möglich." },
};
const eintragen = (id: string) => ((VL_ANGEBOT as Record<string, VlAngebot>)[id] = BELEG);
const entfernen = (id: string) => delete (VL_ANGEBOT as Record<string, VlAngebot>)[id];

describe("Vermögenswirksame Leistungen (VL)", () => {
  afterEach(() => {
    entfernen("s-broker-direkt-depot");
    entfernen("flatex-depot");
    entfernen("traders-place-depot");
  });

  it("Stand 08.12.2026 ist die Liste leer: kein Depot bekommt das Extra", () => {
    expect(Object.keys(VL_ANGEBOT)).toEqual([]);
    expect(VL_PUNKTE).toBe(0.5);
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    for (const b of r.gerankt) expect(b.vl, b.anbieter.id).toBeUndefined();
  });

  it("jeder künftige Eintrag hat Adresse, Stand und wörtliches Zitat und gehört zu einem Depot der Daten", () => {
    for (const [id, e] of Object.entries(VL_ANGEBOT)) {
      expect(brokerVergleich.some((a) => a.id === id), id).toBe(true);
      expect(e.beleg.url, id).toMatch(/^https:\/\//);
      expect(e.beleg.stand, id).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
      expect(e.beleg.zitat.trim().length, id).toBeGreaterThan(10);
    }
  });

  it("kein Depot steht im Halal-Extra und im VL-Angebot zugleich, sonst bekäme es 1,0 statt 0,5", () => {
    for (const id of Object.keys(HALAL_EXTRA)) expect(vlAngebotFuer(id), id).toBeUndefined();
  });

  it("ein belegtes Angebot hebt die Note um 0,5, angezeigt höchstens 5,0, geordnet wird nach der ungekappten Note", () => {
    const vorher = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    const note = (id: string) => vorher.gerankt.find((b) => b.anbieter.id === id)!;
    eintragen("flatex-depot");
    eintragen("s-broker-direkt-depot");
    const nachher = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    const neu = (id: string) => nachher.gerankt.find((b) => b.anbieter.id === id)!;
    // S Broker 4,61 und flatex 4,59 liegen mit +0,5 über 5: angezeigt 5, die Reihenfolge bleibt die der ungekappten Note.
    expect(neu("s-broker-direkt-depot").note).toBe(5);
    expect(neu("flatex-depot").note).toBe(5);
    expect(neu("s-broker-direkt-depot").noteExakt).toBeCloseTo(note("s-broker-direkt-depot").noteExakt + 0.5, 9);
    expect(neu("s-broker-direkt-depot").vl).toBe(0.5);
    expect(nachher.gerankt[0].anbieter.id).toBe("s-broker-direkt-depot");
    expect(nachher.gerankt[1].anbieter.id).toBe("flatex-depot");
    expect(nachher.gerankt[0].platz).toBe(1);
    expect(nachher.gerankt[1].platz).toBe(2);
    // Ein Depot mit niedrigerer Note rückt mit dem Extra über ein besseres ohne.
    entfernen("s-broker-direkt-depot");
    entfernen("flatex-depot");
    eintragen("traders-place-depot");
    const dritte = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    expect(dritte.gerankt[0].anbieter.id).toBe("traders-place-depot");
    // Traders Place 4,43 plus 0,5 (Anbieter-Belege vom 08.12.2026): angezeigt 4,93, genau 4,9299 und damit vor jedem Depot ohne VL.
    expect(dritte.gerankt[0].note).toBe(4.93);
  });
});
