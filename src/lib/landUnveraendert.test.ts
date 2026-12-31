import { describe, expect, it } from "vitest";
import live from "@/lib/fixtures/vergleicheLiveLaender.json";
import { rangfolge, type RangKategorie } from "@/lib/rangfolge";
import { landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";

/**
 * Prüfung des Release-Kandidaten SEO116 (08.12.2026): Rangfolge und Noten der Schweiz sind genau die, die live auf finanzmuslim.com stehen.
 * `vergleicheLiveLaender.json` ist die Ausgabe von `rangfolge()` auf dem Stand origin/main (93cbf8ab, vor Methodik 2 und Release 2):
 * je Anbieter [id, Platz, Note, Halal-Teil, Kosten-Teil]. Österreich rechnet seit SEO117-02 (Elias, 08.12.2026) nach der Methodik Dezember wie Deutschland (Regel 23
 * aufgehoben, `opt.land = "at"`), ohne Trading 212; die Österreich-Werte der Datei sind der Stand live davor und stehen unten als Gegenüberstellung.
 * Die drei Schweizer Einträge der Datei sind mit VG27 (Zweig vg26-at-freebies) bewusst neu aufgenommen: flatex ohne automatischen Kredit (03.12.2026), DEGIRO-Antworten (02.12.2026),
 * Privatkonten nach Anbieterbeleg neu eingestuft (Kriterium „Kein Überzug möglich“), Zak, CIC und Bank Linth rot dazu, Cornèrtrader raus.
 * VW6F (17.12.2026): Yuh zurück in Schweizer Girokonto und Depot, Zins auf dem Hauptkonto schriftlich belegt („Guthaben werden nicht verzinst.“); Aufnahme für ch depot und ch girokonto neu.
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
      // Wie die Seite: Österreich und Schweiz rechnen mit der Methodik der Länderlisten (Regel 25, LG3e 22.12.2026).
      const r = rangfolge(l.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, land), anteilN: l.anteilN, land, partnerAktiv: aktiverLandPartner(land) });
      a[`${land} ${pfad}`] = {
        gerankt: r.gerankt.map((b) => [b.anbieter.id, b.platz, b.note, b.halal, b.kosten] as Bild[number]),
        nichtBewertet: r.nichtBewertet.map((n) => n.anbieter.id),
        abgeraten: r.abgeraten.map((x) => x.anbieter.id),
      };
    }
  return a;
};

describe("Schweiz: Rangfolge und Noten wie live (origin/main)", () => {
  const alt = live as unknown as Aufnahme;
  const neu = jetzt();
  it("die Aufnahme deckt alle Österreich- und Schweiz-Vergleiche ab (Depot, ETF-Sparplan, Girokonto, Edelmetalle, Krypto)", () => {
    for (const p of ["depot", "etf-sparplan", "girokonto", "edelmetalle", "krypto"]) expect(Object.keys(alt), p).toContain(`at /vergleich/${p}`);
    expect(Object.keys(neu)).toEqual(Object.keys(alt));
  });
  /* LG3c (Elias 21.12.2026: „Die können alle raus“): Wer in der Schweiz eine wichtige Angabe offen hat, steht nicht in der Liste (`zurueckgestellt.ts`). Die Aufnahme
     „live“ kennt sie noch; sie fallen hier heraus. Girokonto: Revolut, BCN, Bank Avera, FKB, Bank Linth, Bank CIC und Zak. Depot: Yuh, Swissquote, PostFinance, Migros Bank
     und die Zürcher Kantonalbank (Kredit ab Start ohne Beleg). */
  const RAUS_GIRO = ["revolut-standard-ch", "bcn-compte-prive-ch", "bank-avera-privatkonto-ch", "fkb-privatkonto-ch", "bank-linth-privatkonto-ch", "cic-privatkonto-ch", "zak-privatkonto-ch"];
  const RAUS_DEPOT = ["yuh-depot-ch", "swissquote-depot-ch", "postfinance-etrading-depot-ch", "migros-bank-depot-ch", "zkb-depot-ch", "interactive-brokers-depot-ch"];
  /* LG3e (22.12.2026): Das Schweizer Girokonto rechnet den Überzug wie Deutschland und Österreich (ohne Rahmen ab Start grün, Elias VG20-01 und DR33-02);
     es weicht darum bewusst von der Aufnahme ab und steht in data/vergleiche-ausbau/lg3e/ im Vault. */
  /* LG3e (22.12.2026, Regel 25): Schweizer Depot und Gold rechnen mit der Methodik der Länderlisten wie Österreich (Halal 60 %, ETF 1,5, Order bis 6 € 3 von 6); sie weichen
     bewusst von der Aufnahme ab und stehen unten mit den neuen Zahlen. Girokonto, Krypto und alles andere bleibt wie live. */
  for (const name of Object.keys(alt).filter((n) => n.startsWith("ch ") && !["ch /vergleich/depot", "ch /vergleich/girokonto", "ch /vergleich/edelmetalle", "ch /vergleich/etf-sparplan"].includes(n))) {
    it(`${name}: Platz, Note, Halal-Teil und Kosten-Teil je Anbieter wie live (ohne Trading 212, VW6-02, und ohne die zurückgestellten, LG3c)`, () => {
      /* VW6-02 (Elias 16.12.2026: „Ja, auch raus“): Trading 212 ist auch in der Schweiz aus Depot und Edelmetallen raus. Die übrigen Anbieter behalten
         Note, Halal-Teil und Kosten-Teil, nur die Plätze rücken nach (Reihenfolge gleich, Platz neu gezählt). */
      // VW6-05 (Elias 16.12.2026): neon invest ist aus dem Schweizer Depot raus, belegt ohne Halal-ETF.
      const raus = (id: string) => id.startsWith("trading-212") || id === "neon-invest-depot-ch" || RAUS_GIRO.includes(id);
      const ohne = (a: Aufnahme[string]) => a.gerankt.filter((g) => !raus(g[0]));
      const alter = ohne(alt[name]);
      expect(neu[name].gerankt.map((g) => [g[0], g[2], g[3], g[4]])).toEqual(alter.map((g) => [g[0], g[2], g[3], g[4]]));
      // Ohne die Herausgenommenen rücken die Plätze nach: Platz alt minus die Zahl der Herausgenommenen davor (geteilte Plätze bleiben geteilt).
      const nachgezaehlt = alter.map((g) => g[1] - alt[name].gerankt.filter((h) => raus(h[0]) && h[1] < g[1]).length);
      expect(neu[name].gerankt.map((g) => g[1])).toEqual(alter.length === alt[name].gerankt.length ? alter.map((g) => g[1]) : nachgezaehlt);
      expect(neu[name].nichtBewertet).toEqual(alt[name].nichtBewertet.filter((i) => !raus(i)));
      expect(neu[name].abgeraten).toEqual(alt[name].abgeraten.filter((i) => !raus(i)));
    });
  }
  it("ch /vergleich/depot: flatex 1, DEGIRO 2 (LG3d, 22.12.2026: Interactive Brokers und ZKB zurückgestellt; LG3e: Methodik der Länderlisten)", () => {
    const g = neu["ch /vergleich/depot"].gerankt;
    // Zins-Stufe zuerst (alle drei grün oder gelb abschaltbar), dann die Note absteigend.
    // LG3e (22.12.2026, Regel 25): Methodik der Länderlisten, flatex bleibt 1, DEGIRO 2; die Schweiz führt keine Steuerabführung, die Zeile fehlt in den Kosten.
    expect(g.map((x) => [x[0], x[1], x[2], x[3], x[4]])).toEqual([
      ["flatex-depot-ch", 1, 4.79, 5, 4.48],
      ["degiro-depot-ch", 2, 3.97, 4.26, 3.52],
    ]);
    for (const id of RAUS_DEPOT) expect(g.some((x) => x[0] === id), id).toBe(false);
    expect(neu["ch /vergleich/depot"].nichtBewertet).toEqual([]);
    expect(neu["ch /vergleich/depot"].abgeraten).toEqual([]);
  });
  it("ch /vergleich/edelmetalle: flatex allein, mit der Methodik der Länderlisten (Regel 25)", () => {
    expect(neu["ch /vergleich/edelmetalle"].gerankt.map((x) => [x[0], x[1], x[2], x[3], x[4]])).toEqual([["flatex-depot-gold-ch", 1, 4.76, 5, 4.41]]);
  });
  it("Österreich Depot live (vor SEO117): Smartbroker+ 4,63 auf 1, Traders Place 4,39 auf 2", () => {
    const g = alt["at /vergleich/depot"].gerankt;
    expect(g.slice(0, 2).map((x) => [x[0], x[1], x[2]])).toEqual([
      ["smartbroker-plus-depot-at", 1, 4.63],
      ["traders-place-depot-at", 2, 4.39],
    ]);
  });
});

describe("Österreich nach der Methodik Dezember wie Deutschland (Elias SEO117-02), ohne Trading 212", () => {
  const neu = jetzt();
  const ids = (name: string) => neu[name].gerankt.map((g) => g[0]);
  it("Trading 212 steht in Depot, ETF-Sparplan und Edelmetalle Österreich nicht mehr und seit VW6-02 (Elias 16.12.2026) auch in der Schweiz nicht", () => {
    for (const p of ["depot", "etf-sparplan", "edelmetalle"]) expect(ids(`at /vergleich/${p}`).some((i) => i.startsWith("trading-212")), p).toBe(false);
    for (const p of ["depot", "edelmetalle"]) expect(ids(`ch /vergleich/${p}`).some((i) => i.startsWith("trading-212")), `ch ${p}`).toBe(false);
  });
  it("Depot Österreich: Reihenfolge ist Stufe, dann angezeigte Note, dann Partnerlink, dann genaue Note; Smartbroker+ vorn, Scalable 6 von 6 auf 2 (Mail 23.12.), Traders Place auf 3 (LG3e, Methodik der Länderlisten)", () => {
    const g = neu["at /vergleich/depot"].gerankt;
    expect(g.slice(0, 5).map((x) => [x[0], x[1], x[2]])).toEqual([
      ["smartbroker-plus-depot-at", 1, 4.73],
      ["scalable-capital-depot-at", 2, 4.64],
      ["traders-place-depot-at", 3, 4.56],
      ["flatex-depot-at", 4, 4.45],
      ["trade-republic-depot-at", 5, 4.25],
    ]);
  });
  it("ETF-Sparplan Österreich: Top 5 ohne Trading 212, Smartbroker+ 4,73 vorn (Methodik der Länderlisten)", () => {
    const g = neu["at /vergleich/etf-sparplan"].gerankt;
    expect(g.slice(0, 5).map((x) => [x[0], x[1], x[2]])).toEqual([
      ["smartbroker-plus-sparplan-at", 1, 4.73],
      ["traders-place-sparplan-at", 2, 4.56],
      ["scalable-capital-sparplan-at", 3, 4.39],
      ["trade-republic-sparplan-at", 4, 4.25],
      ["bitpanda-sparplan-at", 5, 3.83],
    ]);
  });
  it("kein Quellenhinweis einer Österreich-Liste nennt Trading 212", () => {
    for (const p of ["/vergleich/depot", "/vergleich/etf-sparplan", "/vergleich/edelmetalle"]) expect(landVergleich("at", p)!.quellenHinweis, p).not.toMatch(/trading[ -]?212/i);
  });
  it("Edelmetalle Österreich: Kosten wie Regel 24, Methodik der Länderlisten (Regel 25), Halal-Teil nur die Metalle (Regel 26)", () => {
    expect(ids("at /vergleich/edelmetalle").slice(0, 5)).toEqual([
      "scalable-capital-depot-gold-at",
      "flatex-depot-gold-at",
      "smartbroker-plus-depot-gold-at",
      "traders-place-depot-gold-at",
      "bitpanda-depot-gold-at",
    ]);
  });
});
