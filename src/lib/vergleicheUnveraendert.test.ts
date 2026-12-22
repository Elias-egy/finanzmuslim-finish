import { describe, expect, it } from "vitest";
import { writeFileSync } from "node:fs";
import vorher from "@/lib/fixtures/vergleicheVorRelease2.json";
import { ANTEIL_N, depotHalal, rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { steuerAnzeige } from "@/data/anzeige/steuer";
import { screenerAnzeige } from "@/data/anzeige/screener";
import { etfSparplanDepots } from "@/data/abgeleiteteVergleiche";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GESCHAEFT_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import { landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/**
 * Release 2 der Methodik (08.12.2026, SEO115-16) ändert nur den Depot-Vergleich Deutschland und den ETF-Sparplan-Vergleich Deutschland. Österreich, Schweiz,
 * Girokonto, Geschäftskonto, Krypto, Edelmetalle, Steuersoftware und Halal-Aktien-Apps behalten Note und Reihenfolge. `vergleicheVorRelease2.json` ist die
 * Momentaufnahme dieser Listen vor der Änderung (Stand nach dem Zusammenführen von seo115-methodik2 und seo115-flatex, vor der neuen Rechnung).
 */
type Bild = Array<[string, number, number, number, number | null]>;
type Aufnahme = Record<string, { gerankt: Bild; nichtBewertet: string[]; abgeraten: string[] }>;

const bild = (liste: readonly RohAnbieter[], kategorie: RangKategorie, opt: Parameters<typeof rangfolge>[2]) => {
  const r = rangfolge(liste, kategorie, opt);
  return {
    gerankt: r.gerankt.map((b) => [b.anbieter.id, b.platz, b.note, b.halal, b.kosten] as Bild[number]),
    nichtBewertet: r.nichtBewertet.map((n) => n.anbieter.id),
    abgeraten: r.abgeraten.map((a) => a.anbieter.id),
  };
};

const FAELLE: Array<[string, readonly RohAnbieter[], RangKategorie, Record<string, number>]> = [
  ["DE Girokonto", girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX],
  ["DE Edelmetall", edelmetallAnzeige, "edelmetall", EDELMETALL_FINANZ_MAX],
  ["DE Geschäftskonto", geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX],
  ["DE Krypto", kryptoAnzeige, "krypto", KRYPTO_FINANZ_MAX],
  ["DE Steuer", steuerAnzeige, "steuer", {}],
  ["DE Screener", screenerAnzeige, "screener", {}],
];

const LAENDER: Array<[string, RangKategorie, Record<string, number>]> = [
  ["/vergleich/depot", "depot", DEPOT_FINANZ_MAX],
  ["/vergleich/etf-sparplan", "depot", DEPOT_FINANZ_MAX],
  ["/vergleich/girokonto", "girokonto", GIRO_FINANZ_MAX],
  ["/vergleich/edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX],
  ["/vergleich/krypto", "krypto", KRYPTO_FINANZ_MAX],
];

const aufnehmen = (): Aufnahme => {
  const a: Aufnahme = {};
  for (const [name, liste, kategorie, max] of FAELLE) a[name] = bild(liste, kategorie, { finanzMax: max });
  for (const land of ["at", "ch"] as const) {
    for (const [pfad, kategorie, max] of LAENDER) {
      const l = landVergleich(land, pfad);
      if (!l || l.anbieter.length === 0) continue;
      a[`${land.toUpperCase()} ${pfad}`] = bild(l.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, land), anteilN: l.anteilN, ...(land === "at" ? { land: "at" as const } : {}) });
    }
  }
  return a;
};

describe("Release 2: alle Vergleiche außer Depot Deutschland und ETF-Sparplan Deutschland bleiben wie vorher", () => {
  if (process.env.VERGLEICHE_AUFNEHMEN) {
    it("Momentaufnahme schreiben", () => {
      writeFileSync(process.env.VERGLEICHE_AUFNEHMEN as string, JSON.stringify(aufnehmen()));
    });
    return;
  }
  const jetzt = aufnehmen();
  const alt = vorher as unknown as Aufnahme;
  it("die Momentaufnahme deckt Österreich, die Schweiz und alle Vergleiche Deutschlands ab", () => {
    expect(Object.keys(alt).length).toBeGreaterThanOrEqual(12);
    expect(Object.keys(jetzt)).toEqual(Object.keys(alt));
  });
  // Österreich und die Schweiz rechnen seit der Prüfung SEO116 (08.12.2026) wie live auf origin/main, ohne Methodik 2 und Release 2; das hält `landUnveraendert.test.ts`
  // gegen `vergleicheLiveLaender.json`. Die Momentaufnahme oben zeigt für sie noch den Stand mit Methodik 2 und wird für sie nicht mehr verlangt.
  for (const name of Object.keys(alt).filter((n) => n !== "DE Edelmetall" && !/^(AT|CH) /.test(n))) {
    it(`${name}: Platz, Note, Halal-Teil und Kosten-Teil je Anbieter unverändert`, () => {
      expect(jetzt[name]).toEqual(alt[name]);
    });
  }
  it("DE Edelmetall: ohne Trading 212 (vorher Platz 1), Halal-Teil je Anbieter nur aus den Metallen (Regel 26, SN2-01); den Kosten-Teil ändert Regel 24 (Handelsplätze, Service und Sitz mit Anbieter-Beleg, SEO117-05)", () => {
    const vorn = alt["DE Edelmetall"].gerankt;
    expect(vorn[0][0]).toBe("trading-212-depot");
    expect(vorn[0][1]).toBe(1);
    const jetztIds = jetzt["DE Edelmetall"].gerankt.map((g) => g[0]).sort();
    expect(jetztIds).toEqual(vorn.slice(1).map((g) => g[0]).sort());
    // Regel 26 (22.12.2026): Der Halal-Teil zählt nur noch die Metalle, nicht mehr zur Hälfte alle Halal-Anlagen des Depots. Er ist so hoch, wie die Metalle allein ihn ergeben.
    for (const g of jetzt["DE Edelmetall"].gerankt) {
      const a = edelmetallAnzeige.find((x) => x.id === g[0])!;
      expect(g[3], `${g[0]} Halal-Teil`).toBe(Math.round(depotHalal(a, { halalEdelmetalle: ANTEIL_N.halalEdelmetalle }, false, true).halal * 100) / 100);
    }
    expect(jetzt["DE Edelmetall"].nichtBewertet).toEqual(alt["DE Edelmetall"].nichtBewertet);
    expect(jetzt["DE Edelmetall"].abgeraten).toEqual(alt["DE Edelmetall"].abgeraten);
  });
  it("der Depot-Vergleich Deutschland, der ETF-Sparplan und der Edelmetall-Vergleich Deutschland haben Trading 212 nicht mehr, Österreich seit SEO117 und die Schweiz seit VW6-02 (Elias 16.12.2026) auch nicht", () => {
    expect(depotAnzeige.some((a) => a.id === "trading-212-depot")).toBe(false);
    expect(etfSparplanDepots.some((a) => a.id === "trading-212-depot")).toBe(false);
    expect(alt["DE Edelmetall"].gerankt.some((g) => g[0] === "trading-212-depot")).toBe(true);
    expect(jetzt["DE Edelmetall"].gerankt.some((g) => g[0] === "trading-212-depot")).toBe(false);
    expect(edelmetallAnzeige.some((a) => a.id === "trading-212-depot")).toBe(false);
    expect(Object.entries(jetzt).some(([k, v]) => k.startsWith("AT") && v.gerankt.some((g) => g[0].startsWith("trading-212")))).toBe(false);
    expect(Object.entries(jetzt).some(([k, v]) => k.startsWith("CH") && v.gerankt.some((g) => g[0].startsWith("trading-212")))).toBe(false);
  });
});
