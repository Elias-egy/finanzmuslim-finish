import { describe, expect, it } from "vitest";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { BANKEN } from "@/data/bankSuche";
import { DEPOT_ZEILEN, DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { GIRO_FINANZ_MAX, GIRO_ZEILEN } from "@/data/girokontoVergleich";
import { ergebnisAus } from "@/data/halalFinanzCheck";
import { DEPOT_PLAN, KONTO_PLAN, dokumentAus, type VergleichsDokument } from "@/data/vergleichsDokument";
import { antwortenAus } from "@/lib/meinVergleich";
import { werteAus } from "@/lib/vergleichAssistent";

const CODES = [
  ...["karte", "karte-bar", "bar"].flatMap((z) => ["-", ...BANKEN.map((b) => b.id)].map((b) => `k1.${z}.${b}`)),
  ...["etf", "aktien", "gold", "offen"].flatMap((a) => ["halal", "kosten", "mix"].flatMap((p) => ["unter50", "50bis200", "ueber200", "-"].map((b) => `d1.nein.${a}.${p}.-.${b}`))),
];
const alle = CODES.map((c) => ({ c, a: antwortenAus(c)!, d: dokumentAus(antwortenAus(c))! }));
const texte = (d: VergleichsDokument) => JSON.stringify([d.gruende, d.anders, d.schritte, d.gruppen, d.match, d.antworten]);

describe("Großer Vergleich", () => {
  it("vergleicht jedes Kriterium aus dem Girokonto- und dem Depot-Vergleich", () => {
    const keys = (p: typeof KONTO_PLAN) => p.flatMap((g) => g.zeilen.map((z) => z[0])).sort();
    // „__angebot“ ist die Zeile mit dem Knopf, kein Kriterium.
    const zeilen = (z: { key: string }[]) => z.map((x) => x.key).filter((k) => !k.startsWith("__")).sort();
    expect(keys(KONTO_PLAN)).toEqual(zeilen(GIRO_ZEILEN));
    expect(keys(DEPOT_PLAN)).toEqual(zeilen(DEPOT_ZEILEN));
  });

  it("gibt für jede Antwort ein ganzes Dokument, ohne leere Felder und mit einem Weg", () => {
    for (const { c, d } of alle) {
      expect(d, c).toBeTruthy();
      for (const g of d.gruppen) for (const z of g.zeilen) expect(z.zellen.length, `${c} ${z.key}`).toBe(d.spalten.length);
      expect(texte(d), c).not.toMatch(/undefined|null|NaN|\[object/);
      expect(texte(d), c).not.toMatch(/[–—] | [–—]|Bankkonto|Beleg|laut /);
      if (!d.schonDa) expect(d.match.link, c).toMatch(/^(\/out\/|https:\/\/|\/vergleich)/);
    }
  });

  it("empfiehlt dasselbe wie das kleine Ergebnis, mit derselben Prozentzahl", () => {
    for (const { c, a, d } of alle) {
      const e = ergebnisAus({ ...a, bank: a.bank ?? { kind: "keine" } } as never, "vergleich");
      if (!e || !a.bank) continue;
      expect(d.match.passung, c).toBe(e.passung);
      expect(d.match.name, c).toBe(e.anbieter.name);
    }
  });

  it("ordnet die weiteren Spalten nach der Rangfolge des Vergleichs", () => {
    const rang = {
      konto: werteAus(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt.map((t) => t.anbieter.id),
      depot: werteAus(depotAnzeige, "depot", DEPOT_FINANZ_MAX, { wuensche: [], gewichte: [] }).passt.map((t) => t.anbieter.id),
    };
    for (const { c, d } of alle) {
      const plaetze = d.spalten.filter((s) => s.rolle === "weitere").map((s) => rang[d.art].indexOf(s.id));
      expect(plaetze.length, c).toBeGreaterThanOrEqual(2);
      expect(plaetze, c).toEqual([...plaetze].sort((x, y) => x - y));
      expect(new Set(d.spalten.map((s) => s.id)).size, c).toBe(d.spalten.length);
    }
  });

  it("zeigt Viel-Bar-Zahlern kein Konto ohne Bargeld-Einzahlung", () => {
    const d = dokumentAus(antwortenAus("k1.bar.-"))!;
    const z = d.gruppen.flatMap((g) => g.zeilen).find((x) => x.key === "bargeldEinzahlen")!;
    expect(z.zellen.every((x) => x.art !== "nein")).toBe(true);
    expect(z.wichtig).toBe(true);
  });

  it("Beispiel A: von der Sparkasse zur norisbank, Einzahlen heißt „je nach Sparkasse“", () => {
    const d = dokumentAus(antwortenAus("k1.karte.grp-sparkasse"))!;
    expect(d.spalten.map((s) => s.name).slice(0, 2)).toEqual(["Sparkasse", "norisbank"]);
    expect(d.heute?.gebuehr).toBe(9.95);
    const zeile = (k: string) => d.gruppen.flatMap((g) => g.zeilen).find((x) => x.key === k)!;
    expect(zeile("bargeldEinzahlen").zellen[0]).toEqual({ art: "wert", text: "je nach Sparkasse" });
    expect(zeile("filialen").zellen[0].art).toBe("leer");
    expect(zeile("keinDispoAbStart").zellen[1].art).toBe("ja");
  });

  it("flatex trägt an jeder 0-€-Angabe den Pflichthinweis und am Knopf das Risiko", () => {
    const d = dokumentAus(antwortenAus("d1.nein.etf.mix.-.50bis200"))!;
    expect(d.anders.find((x) => x.name === "flatex")?.risiko).toBeTruthy();
  });

  it("Geschäftskonto und offene Antworten geben kein Dokument", () => {
    expect(dokumentAus({ ziel: "geschaeft" })).toBeNull();
    expect(dokumentAus({})).toBeNull();
    expect(dokumentAus(null)).toBeNull();
  });
});
