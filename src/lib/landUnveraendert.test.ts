import { describe, expect, it } from "vitest";
import live from "@/lib/fixtures/vergleicheLiveLaender.json";
import { rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";

/**
 * Prüfung des Release-Kandidaten SEO116 (08.12.2026): Rangfolge und Noten aller Österreich-Vergleiche (und der Schweiz) sind genau die, die live auf
 * finanzmuslim.com stehen. `vergleicheLiveLaender.json` ist die Ausgabe von `rangfolge()` auf dem Stand origin/main (93cbf8ab, vor Methodik 2 und Release 2):
 * je Anbieter [id, Platz, Note, Halal-Teil, Kosten-Teil]. Die Methodik Dezember 2026 gilt nur für Deutschland (Regel 23 in `src/lib/rangfolge.ts`).
 */
type Bild = Array<[string, number, number, number, number | null]>;
type Aufnahme = Record<string, { gerankt: Bild; nichtBewertet: string[]; abgeraten: string[] }>;

const LAENDER: Array<[string, RangKategorie, Record<string, number>]> = [
  ["/vergleich/depot", "depot", DEPOT_FINANZ_MAX],
  ["/vergleich/etf-sparplan", "depot", DEPOT_FINANZ_MAX],
  ["/vergleich/girokonto", "girokonto", GIRO_FINANZ_MAX],
  ["/vergleich/edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX],
  ["/vergleich/krypto", "krypto", KRYPTO_FINANZ_MAX],
];

const jetzt = (): Aufnahme => {
  const a: Aufnahme = {};
  for (const land of ["at", "ch"] as const)
    for (const [pfad, kategorie, max] of LAENDER) {
      const l = landVergleich(land, pfad);
      if (!l || l.anbieter.length === 0) continue;
      const r = rangfolge(l.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, land), anteilN: l.anteilN });
      a[`${land} ${pfad}`] = {
        gerankt: r.gerankt.map((b) => [b.anbieter.id, b.platz, b.note, b.halal, b.kosten] as Bild[number]),
        nichtBewertet: r.nichtBewertet.map((n) => n.anbieter.id),
        abgeraten: r.abgeraten.map((x) => x.anbieter.id),
      };
    }
  return a;
};

describe("Österreich und Schweiz: Rangfolge und Noten wie live (origin/main)", () => {
  const alt = live as unknown as Aufnahme;
  const neu = jetzt();
  it("die Aufnahme deckt alle Österreich-Vergleiche ab (Depot, ETF-Sparplan, Girokonto, Edelmetalle, Krypto)", () => {
    for (const p of ["depot", "etf-sparplan", "girokonto", "edelmetalle", "krypto"]) expect(Object.keys(alt), p).toContain(`at /vergleich/${p}`);
    expect(Object.keys(neu)).toEqual(Object.keys(alt));
  });
  for (const name of Object.keys(alt)) {
    it(`${name}: Platz, Note, Halal-Teil und Kosten-Teil je Anbieter wie live`, () => {
      expect(neu[name]).toEqual(alt[name]);
    });
  }
  it("Österreich Depot live: Smartbroker+ 4,63 auf 1, Traders Place 4,39 auf 2", () => {
    const g = alt["at /vergleich/depot"].gerankt;
    expect(g.slice(0, 2).map((x) => [x[0], x[1], x[2]])).toEqual([
      ["smartbroker-plus-depot-at", 1, 4.63],
      ["traders-place-depot-at", 2, 4.39],
    ]);
  });
});
