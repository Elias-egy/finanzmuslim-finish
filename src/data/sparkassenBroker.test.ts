import { describe, expect, it } from "vitest";
import { depotAnzeige } from "@/data/anzeige/depot";
import { findPartnerLink } from "@/data/partnerLinks";
import { istGueltigeQuelle } from "@/lib/attribution";
import { rangfolge } from "@/lib/rangfolge";
import { DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { NR1, NR2, SB_SRC } from "@/data/sparkassenBroker";

describe("/sparkassen-broker", () => {
  it("nimmt jeden Wert aus dem Depot-Vergleich, „mind.“ bleibt stehen", () => {
    const w = depotAnzeige.find((a) => a.id === NR1.id)!.werte as Record<string, unknown>;
    expect(NR1.halal[0].wert).toBe(String(w.halalEtfsFonds));
    expect(NR1.halal.map((z) => z.wert)).toEqual([w.halalEtfsFonds, w.halalSukuk, w.halalEdelmetalle].map(String));
  });

  it("beide Depots sind ohne Zinsen nutzbar und haben einen Satz dazu", () => {
    for (const d of [NR1, NR2]) {
      expect(depotAnzeige.find((a) => a.id === d.id)!.werte.zinsfreiAbStart).toBe("gut");
      expect(d.zinsen.length).toBeGreaterThan(10);
    }
  });

  it("Knöpfe laufen über aktive Partnerwege, jede Stelle wird gezählt", () => {
    for (const d of [NR1, NR2]) {
      expect(findPartnerLink(d.out)?.aktiv).toBe(true);
      expect(depotAnzeige.find((a) => a.id === d.id)!.link).toBe(`/out/${d.out}`);
    }
    for (const s of Object.values(SB_SRC)) expect(istGueltigeQuelle(s)).toBe(true);
  });

  it("zeigt die Anlagen aus der Datenbank", () => {
    expect(NR1.anlagen.length).toBeGreaterThan(0);
  });

  it("zeigt Platz und Note aus dem Depot-Vergleich (VG18: kein eigener Dezember-Block mehr), S Broker Platz 1", () => {
    // Release 2 (08.12.2026, Regel 22): S Broker steht mit der genauen Note nach Elias' Gewichten auf Platz 1; die Seite liest den Platz aus dem Vergleich.
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    expect(NR1.platz).toBe(r.gerankt.find((b) => b.anbieter.id === "s-broker-direkt-depot")?.platz);
    expect(NR1.platz).toBe(1);
    expect(NR1.noteWert).toBe(r.gerankt.find((b) => b.anbieter.id === "s-broker-direkt-depot")!.note);
    expect(NR2.noteWert).toBe(r.gerankt.find((b) => b.anbieter.id === "smartbroker-plus-depot")!.note);
    expect(NR1.noteWert! >= NR2.noteWert!).toBe(true);
  });
});
