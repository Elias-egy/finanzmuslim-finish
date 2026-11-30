import { describe, expect, it } from "vitest";
import { depotAnzeige } from "@/data/anzeige/depot";
import { findPartnerLink } from "@/data/partnerLinks";
import { istGueltigeQuelle } from "@/lib/attribution";
import { DEZEMBER, NR1, NR2, SB_SRC } from "@/data/sparkassenBroker";

describe("/sparkassen-broker", () => {
  it("nimmt jeden Wert aus dem Depot-Vergleich, „mind.“ bleibt stehen", () => {
    const w = depotAnzeige.find((a) => a.id === NR1.id)!.werte as Record<string, unknown>;
    expect(NR1.halal[0].wert).toBe(String(w.halalEtfsFonds));
    expect(NR1.halal.map((z) => z.wert)).toEqual([w.halalEtfsFonds, w.halalSukuk, w.halalEdelmetalle].map(String));
  });

  it("beide Depots sind laut Anbieter-Beleg ohne Zinsen nutzbar und haben einen Satz dazu", () => {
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

  it("zeigt Platz und Note der Dezember-Rechnung (Artefakt 982fab93 V5): S Broker Platz 1", () => {
    expect(NR1.platz).toBe(1);
    expect(NR1.noteWert).toBe(DEZEMBER["s-broker-direkt-depot"].noteWert);
    expect(NR2.noteWert).toBe(DEZEMBER["smartbroker-plus-depot"].noteWert);
    expect(NR1.noteWert! > NR2.noteWert!).toBe(true);
  });
});
