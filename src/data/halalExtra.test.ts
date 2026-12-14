import { describe, expect, it } from "vitest";
import { rangfolge } from "@/lib/rangfolge";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { DEPOT_FINANZ_MAX, GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { HALAL_EXTRA, HALAL_EXTRA_PUNKTE, halalExtraFuer } from "./halalExtra";
import { sortiertSatz, reihenfolgeAntwort, reihenfolgeAntwortGeschaeft } from "./reihenfolgeText";

/** VL1 (06.12.2026, Elias NP3-06 und VL1-02): Halal-Extra, Regel 19 der Rangfolge. */
describe("Halal-Extra", () => {
  it("jeder Eintrag hat einen Beleg mit Adresse und Datum", () => {
    for (const [id, e] of Object.entries(HALAL_EXTRA)) {
      expect(e.beleg.url, id).toMatch(/^https:\/\//);
      expect(e.beleg.stand, id).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
      expect(e.beleg.hinweis.length, id).toBeGreaterThan(20);
    }
  });

  it("gilt nur im Depot-, Girokonto- und Geschäftskonto-Vergleich", () => {
    expect(halalExtraFuer("girokonto", "kt-bank-girokonto")).toBe(HALAL_EXTRA_PUNKTE);
    expect(halalExtraFuer("edelmetall", "kt-bank-girokonto")).toBe(0);
    expect(halalExtraFuer("girokonto", "norisbank-top-girokonto")).toBe(0);
  });

  it("comdirect und finvesto bekommen kein Extra, solange kein Halal-ETF VL-fähig ist (FNZ, 06.12.2026)", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt;
    for (const id of ["comdirect-depot", "comdirect-pure-depot", "finvesto-depot"]) expect(r.find((b) => b.anbieter.id === id)?.halalExtra).toBeUndefined();
  });

  it("die KT Bank zahlt uns nichts und bekommt das Extra im Girokonto genauso", () => {
    const r = rangfolge(girokontoAnzeige, "girokonto", { finanzMax: GIRO_FINANZ_MAX }).gerankt;
    const kt = r.find((b) => b.anbieter.id === "kt-bank-girokonto")!;
    expect(kt.halalExtra).toBe(0.5);
    expect(kt.anbieter.link ?? null).toBeFalsy();
  });

  it("der geführte Test rechnet ohne Extra", () => {
    const r = rangfolge(girokontoAnzeige, "girokonto", { finanzMax: GIRO_FINANZ_MAX, anteilN: { halalEtfsFonds: 12 } }).gerankt;
    expect(r.every((b) => b.halalExtra === undefined)).toBe(true);
  });

  it("die Texte für den Leser nennen das Extra offen", () => {
    expect(sortiertSatz("Girokonto")).toContain("Halal-Extra");
    expect(sortiertSatz("Depot")).not.toContain("Halal-Extra");
    expect(reihenfolgeAntwort("Konto")).toContain("KT Bank");
    expect(reihenfolgeAntwortGeschaeft()).toContain("KT Bank");
  });
});
