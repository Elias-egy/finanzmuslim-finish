import { describe, expect, it } from "vitest";
import { rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { depotRechenweg, LAENDER_METHODIK, ordernStufe } from "@/lib/depotMethodik";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";
import { depotAnzeige } from "@/data/anzeige/depot";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * LG3e (Elias 22.12.2026, Vault raw/2026-12-22-elias-lg3e-02-methodik-nach-elias-prioritaeten-nicht-staendig-wechseln.md und
 * raw/2026-12-22-elias-lg3e-01-easybank-gleichstand-vorn-trade-republic-zu-weit-vorn.md): Methodik der Länderlisten (Regel 25) und Gleichstand mit Partnerlink.
 * Deutschland rechnet unverändert; das belegen `vergleicheUnveraendert.test.ts` (gegen live) und die Fälle unten.
 */
const lauf = (land: "at" | "ch", pfad: string, kategorie: RangKategorie, max: Record<string, number>, liste?: readonly RohAnbieter[]) => {
  const l = landVergleich(land, pfad)!;
  return rangfolge(liste ?? l.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, land), anteilN: l.anteilN, land, partnerAktiv: aktiverLandPartner(land), reife: true });
};
const bild = (r: ReturnType<typeof rangfolge>) => r.gerankt.map((b) => [b.anbieter.id, b.platz, b.note] as const);

describe("Methodik der Länderlisten (Regel 25)", () => {
  it("die vier Werte stehen fest: Halal 60 %, ETF 1,5, Order bis 6 € 3 von 6, Steuerabführung halbes Gewicht", () => {
    expect(LAENDER_METHODIK).toEqual({ halalAnteil: 0.6, etfGewicht: 1.5, orderBis6: 3, kapestGewicht: 4.5 });
    expect(ordernStufe(5.9, true)).toBe(3);
    expect(ordernStufe(6, true)).toBe(3);
    expect(ordernStufe(6.01, true)).toBe(1);
    expect(ordernStufe(4, true)).toBe(4);
    expect(ordernStufe(0, true)).toBe(6);
  });

  it("Deutschland ohne Länder-Option: Order bis 6 € bleibt 1 von 6, und `partnerAktiv` ohne `land` ändert nichts", () => {
    expect(ordernStufe(5.9)).toBe(1);
    const ohne = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    const mit = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX, partnerAktiv: () => true });
    expect(mit.gerankt.map((b) => [b.anbieter.id, b.platz, b.note, b.halal, b.kosten])).toEqual(ohne.gerankt.map((b) => [b.anbieter.id, b.platz, b.note, b.halal, b.kosten]));
    // Eine deutsche Zeile rechnet im Rechenweg mit denselben Gewichten wie vor LG3e: 50 zu 50, ETF 1, Steuer 9.
    const w = depotRechenweg(depotAnzeige[0]);
    expect(w.note).toBeCloseTo(0.5 * w.halal.teil + 0.5 * w.kosten.teil, 10);
    expect(w.zeilen.find((z) => z.kriterium === "Steuer wird abgeführt")!.max).toBe(9);
    expect(w.zeilen.find((z) => z.kriterium === "Halal-ETF oder Halal-Fonds")!.max).toBe(12);
  });

  it("Depot Österreich: Smartbroker+ 4,73, Scalable 4,64 (6 von 6, Comgest und Franklin halb, Mail 23.12.), Traders Place 4,56 (6 von 6, Franklin halb), flatex 4,45, Trade Republic 4,25", () => {
    const g = lauf("at", "/vergleich/depot", "depot", DEPOT_FINANZ_MAX).gerankt;
    expect(g.slice(0, 5).map((b) => [b.anbieter.id, b.platz, b.note])).toEqual([
      ["smartbroker-plus-depot-at", 1, 4.73],
      ["scalable-capital-depot-at", 2, 4.64],
      ["traders-place-depot-at", 3, 4.56],
      ["flatex-depot-at", 4, 4.45],
      ["trade-republic-depot-at", 5, 4.25],
    ]);
    const tp = g.find((b) => b.anbieter.id === "traders-place-depot-at")!;
    expect(tp.anbieter.werte.halalEtfsFonds).toBe("6 von 6");
    expect(tp.anbieter.halalAnlagenPunkte?.halalEtfsFonds).toBe(5.5);
  });

  it("Gold Österreich: Scalable 4,82, flatex 4,79, Smartbroker+ 4,71, Traders Place 4,66, Bitpanda 4,64 (Halal-Teil nur die Metalle, Regel 26)", () => {
    const g = lauf("at", "/vergleich/edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX).gerankt;
    expect(g.slice(0, 5).map((b) => [b.anbieter.id, b.note])).toEqual([
      ["scalable-capital-depot-gold-at", 4.82],
      ["flatex-depot-gold-at", 4.79],
      ["smartbroker-plus-depot-gold-at", 4.71],
      ["traders-place-depot-gold-at", 4.66],
      ["bitpanda-depot-gold-at", 4.64],
    ]);
  });

  it("Schweiz: flatex 1 (4,79), DEGIRO 2 (3,97) im Depot, flatex 4,76 im Gold; die Steuerzeile fehlt (keine KESt)", () => {
    expect(bild(lauf("ch", "/vergleich/depot", "depot", DEPOT_FINANZ_MAX))).toEqual([
      ["flatex-depot-ch", 1, 4.79],
      ["degiro-depot-ch", 2, 3.97],
    ]);
    expect(bild(lauf("ch", "/vergleich/edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX))).toEqual([["flatex-depot-gold-ch", 1, 4.76]]);
  });

  it("Ein Partnerlink ist nie ein Kriterium: ohne Links dieselben Noten und dieselbe Reihenfolge, wenn keine angezeigte Note gleich ist", () => {
    const l = landVergleich("at", "/vergleich/depot")!;
    const ohneLinks = l.anbieter.map(({ link: _l, ...rest }) => rest as RohAnbieter);
    const mit = lauf("at", "/vergleich/depot", "depot", DEPOT_FINANZ_MAX);
    const ohne = lauf("at", "/vergleich/depot", "depot", DEPOT_FINANZ_MAX, ohneLinks);
    expect(bild(ohne)).toEqual(bild(mit));
  });
});

describe("Gleichstand in Länderlisten: bei gleicher angezeigter Note der Anbieter mit aktivem Partnerlink vorn (Elias 22.12.2026)", () => {
  const basis = landVergleich("at", "/vergleich/depot")!.anbieter.find((a) => a.id === "traders-place-depot-at")!;
  /** Zwei Anbieter mit gleicher angezeigter Note (4,5), A mit der etwas höheren genauen Note, B mit aktivem Partnerlink (`/out/flatex-at`). */
  const a: RohAnbieter = { ...basis, id: "a-depot-at", name: "Anbieter A", link: undefined };
  const b: RohAnbieter = { ...basis, id: "b-depot-at", name: "Anbieter B", link: "/out/flatex-at", halalAnlagenPunkte: { ...basis.halalAnlagenPunkte, halalEtfsFonds: 5.4 } };
  const optionen = (extra: Record<string, unknown>) => {
    const l = landVergleich("at", "/vergleich/depot")!;
    return { finanzMax: finanzMaxFuerLand(DEPOT_FINANZ_MAX, "at"), anteilN: l.anteilN, ...extra };
  };

  it("ohne aktiven Partnerlink entscheidet die genaue Note: A vor B", () => {
    const r = rangfolge([a, b], "depot", optionen({ land: "at" }));
    expect(r.gerankt.map((x) => x.anbieter.id)).toEqual(["a-depot-at", "b-depot-at"]);
    expect(r.gerankt[0].noteExakt).toBeGreaterThan(r.gerankt[1].noteExakt);
    expect(anzeigeNote(r.gerankt[0].note)).toBe(anzeigeNote(r.gerankt[1].note));
  });

  it("mit aktivem Partnerlink bei B steht B vorn, die Noten bleiben dieselben", () => {
    const ohne = rangfolge([a, b], "depot", optionen({ land: "at" }));
    const mit = rangfolge([a, b], "depot", optionen({ land: "at", partnerAktiv: aktiverLandPartner("at") }));
    expect(mit.gerankt.map((x) => [x.anbieter.id, x.platz])).toEqual([["b-depot-at", 1], ["a-depot-at", 2]]);
    const noten = (r: typeof mit) => Object.fromEntries(r.gerankt.map((x) => [x.anbieter.id, [x.note, x.noteExakt, x.halal, x.kosten]]));
    expect(noten(mit)).toEqual(noten(ohne));
  });

  it("bei verschiedener angezeigter Note hilft der Partnerlink nicht", () => {
    const schwach: RohAnbieter = { ...b, halalAnlagenPunkte: { ...basis.halalAnlagenPunkte, halalEtfsFonds: 2 } };
    const r = rangfolge([a, schwach], "depot", optionen({ land: "at", partnerAktiv: aktiverLandPartner("at") }));
    expect(r.gerankt.map((x) => x.anbieter.id)).toEqual(["a-depot-at", "b-depot-at"]);
  });

  it("zählt nur ein aktiver Eintrag des Landes: Kurzname ohne Ländersuffix oder unbekannt zählt nicht", () => {
    const im = aktiverLandPartner("at");
    expect(im({ ...basis, link: "/out/flatex-at" })).toBe(true);
    expect(im({ ...basis, link: "/out/flatex" })).toBe(false);
    expect(im({ ...basis, link: "/out/gibt-es-nicht-at" })).toBe(false);
    expect(im({ ...basis, link: undefined })).toBe(false);
    expect(aktiverLandPartner("ch")({ ...basis, link: "/out/flatex-at" })).toBe(false);
  });

  it("ohne `land` (Deutschland, alter Kern) dreht `partnerAktiv` allein die Reihenfolge nie", () => {
    const mit = rangfolge([a, b], "depot", optionen({ partnerAktiv: () => true }));
    const ohne = rangfolge([a, b], "depot", optionen({}));
    expect(mit.gerankt.map((x) => x.anbieter.id)).toEqual(ohne.gerankt.map((x) => x.anbieter.id));
  });
});
