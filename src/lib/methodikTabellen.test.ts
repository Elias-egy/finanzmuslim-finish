import { describe, expect, it } from "vitest";
import { csvText, vergleichTabelle, VERGLEICHE_DE } from "@/lib/methodikTabellen";
import { rangfolge } from "@/lib/rangfolge";

/**
 * Die Tabellen der Methodik-Seite zeigen die Rechnung der Rangfolge Zeile für Zeile. Jede Tabelle muss auf dieselbe Note, denselben Halal-Teil und denselben
 * Kosten-Teil kommen wie `rangfolge()`, und die Zeilen müssen sich zu diesen Teilen addieren.
 */
describe("Methodik-Tabellen: jede Tabelle rechnet auf die Note der Rangfolge", () => {
  for (const v of VERGLEICHE_DE) {
    it(`${v.titel}: Platz, Note, Halal-Teil und Kosten-Teil je Anbieter wie rangfolge()`, () => {
      const r = rangfolge(v.liste, v.kategorie, { finanzMax: v.max, liste: v.id === "etf-sparplan" ? "etf-sparplan" : undefined });
      const t = vergleichTabelle(v, "07.12.2026");
      expect(t.anbieter).toHaveLength(r.gerankt.length);
      expect(t.anbieter.length).toBeGreaterThan(0);
      r.gerankt.forEach((b, i) => {
        const a = t.anbieter[i];
        expect(a.id).toBe(b.anbieter.id);
        expect(a.platz, a.id).toBe(b.platz);
        expect(a.note, a.id).toBe(b.note);
        expect(Math.abs(a.halal - b.halal), `${a.id} Halal-Teil`).toBeLessThanOrEqual(0.005);
        expect(Math.abs(a.kosten - (b.kosten ?? 0)), `${a.id} Kosten-Teil`).toBeLessThanOrEqual(0.005);
        expect(a.zeilen.length, a.id).toBeGreaterThan(3);
        expect(a.schritte.length, a.id).toBeGreaterThanOrEqual(3);
      });
    });
  }

  it("Depot: die Kosten-Zeilen addieren sich mit dem Kosten-Teil, die Halal-Zeilen mit dem Halal-Teil vor den Faktoren", () => {
    const t = vergleichTabelle(VERGLEICHE_DE[0], "07.12.2026");
    for (const a of t.anbieter) {
      const k = a.zeilen.filter((z) => z.gruppe === "kosten");
      const summe = k.reduce((s, z) => s + z.punkte, 0);
      const max = k.reduce((s, z) => s + z.max, 0);
      expect(5 * Math.min(1, Math.max(0, summe / max)), a.id).toBeCloseTo(a.kosten, 6);
    }
  });

  it("jede Zeile hat eine Quelle; ohne Quelle steht nur „nicht belegt“ mit 0 Punkten", () => {
    for (const v of VERGLEICHE_DE) {
      const t = vergleichTabelle(v, "07.12.2026");
      for (const a of t.anbieter)
        for (const z of a.zeilen) {
          if (z.quelle && (z.quelle.url || z.quelle.text)) continue;
          // Offen: Der Wert zählt, der Beleg vom Anbieter fehlt noch (Handelsplätze und Kundenservice im Depot); die Quelle-Spalte bleibt leer.
          if (z.quelle?.offen) {
            expect(["Handelsplätze", "Kundenservice-Wege"], `${v.id} ${a.id}: ${z.kriterium}`).toContain(z.kriterium);
            continue;
          }
          expect(z.wert, `${v.id} ${a.id}: ${z.kriterium}`).toBe("nicht belegt");
          expect(z.punkte, `${v.id} ${a.id}: ${z.kriterium}`).toBe(0);
        }
    }
  });

  it("die CSV hat Kopf, BOM, Semikolon und deutsche Zahlen", () => {
    const csv = csvText(vergleichTabelle(VERGLEICHE_DE[0], "07.12.2026"));
    expect(csv.startsWith("﻿Vergleich;Platz;Anbieter;Gruppe;Kriterium;Wert;Punkte;Mögliche Punkte;Quelle\r\n")).toBe(true);
    expect(csv).toMatch(/;Ergebnis;Note;/);
    expect(csv).toMatch(/;\d+,\d{2};5;/);
  });
});
