import { describe, expect, it } from "vitest";
import tabelle from "@/lib/fixtures/rechnerTabelle20261208.json";
import { brokerVergleich } from "@/data/brokerVergleich";
import { depotAnzeige } from "@/data/anzeige/depot";
import { DEPOT_FINANZ_MAX } from "@/data/finanzMax";
import { depotRechenweg, KOSTEN_GEWICHT, ORDER_STUFEN, ZUSATZ_GEWICHT } from "@/lib/depotMethodik";
import { rangfolge } from "@/lib/rangfolge";
import { DEPOT_ZUSATZ } from "@/data/depotMethodikDaten";

/**
 * Methodik Dezember 2026 (Elias, 08.12.2026, SEO115-16): Die Note jedes Depots ist dieselbe wie im Methodik-Rechner mit Elias' Einstellungen.
 * Die Tabelle `rechnerTabelle20261208.json` ist die Ausgabe der Rechenformel des Rechners (Vault data/seo/seo116/rechner-lauf.js) über die
 * eingebetteten Daten der 70 Depots, Einstellungen aus data/seo/seo115/rechner/elias-einstellungen-2026-12-08.json.
 */
type Zeile = { id: string; name: string; produkt: string; stufe: number; note: number; halal: number; kosten: number; exakt: number };
const TABELLE = tabelle as Zeile[];
const ABWEICHUNG = 0.005;

describe("Methodik Dezember 2026: jede Note gleich der Rechner-Note", () => {
  it("die Tabelle hat 70 Depots, alle in den Daten", () => {
    expect(TABELLE).toHaveLength(70);
    for (const z of TABELLE) expect(brokerVergleich.some((a) => a.id === z.id), z.id).toBe(true);
  });

  it("Note, Halal-Teil und Kosten-Teil jedes Depots weichen höchstens 0,005 vom Rechner ab", () => {
    const abweichungen: string[] = [];
    for (const z of TABELLE) {
      const a = brokerVergleich.find((x) => x.id === z.id)!;
      const w = depotRechenweg(a);
      const r = (x: number) => Math.round(x * 100) / 100;
      if (Math.abs(r(Math.min(5, w.noteExakt)) - z.note) > ABWEICHUNG) abweichungen.push(`${z.id} Note ${r(w.noteExakt)} statt ${z.note}`);
      if (Math.abs(r(w.halal.teil) - z.halal) > ABWEICHUNG) abweichungen.push(`${z.id} Halal ${r(w.halal.teil)} statt ${z.halal}`);
      if (Math.abs(r(w.kosten.teil) - z.kosten) > ABWEICHUNG) abweichungen.push(`${z.id} Kosten ${r(w.kosten.teil)} statt ${z.kosten}`);
      if (Math.abs(w.noteExakt - z.exakt) > 1e-6) abweichungen.push(`${z.id} genaue Note ${w.noteExakt} statt ${z.exakt}`);
    }
    expect(abweichungen).toEqual([]);
  });

  it("rangfolge() gibt im Depot-Vergleich jedem Depot die Rechner-Note", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    expect(r.gerankt.length + r.nichtBewertet.length + r.abgeraten.length).toBe(depotAnzeige.length);
    for (const b of r.gerankt) {
      const z = TABELLE.find((x) => x.id === b.anbieter.id)!;
      expect(Math.abs(b.note - z.note), b.anbieter.id).toBeLessThanOrEqual(ABWEICHUNG);
    }
  });

  it("die Reihenfolge ist Stufe, dann genaue Note, dann Name; sonst nichts entscheidet", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX });
    const erwartet = TABELLE.filter((z) => depotAnzeige.some((a) => a.id === z.id)).map((z) => z.id);
    // Die Tabelle ist nach Stufe und genauer Note sortiert; Platz 1 bekommt der erste ohne Einschränkung (hier derselbe).
    expect(r.gerankt.map((b) => b.anbieter.id)).toEqual(erwartet);
  });

  it("Erwartung laut Elias: S Broker 1, flatex 2, Smartbroker+ 4,52, dahinter Traders Place, Scalable Capital vor Consorsbank", () => {
    const ids = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt.map((b) => b.anbieter.id);
    expect(ids.slice(0, 2)).toEqual(["s-broker-direkt-depot", "flatex-depot"]);
    const n = (id: string) => rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt.find((b) => b.anbieter.id === id)!.note;
    expect(n("smartbroker-plus-depot")).toBe(4.52);
    expect(ids.indexOf("smartbroker-plus-depot")).toBeLessThan(ids.indexOf("traders-place-depot"));
    expect(ids.indexOf("scalable-capital-free-broker")).toBeLessThan(ids.indexOf("consorsbank-depot"));
  });

  it("gleiche genaue Note: Reihenfolge nach Name, die Plätze laufen fortlaufend (Smartbroker+ 3, Traders Place 4), nie geteilt", () => {
    const r = rangfolge(depotAnzeige, "depot", { finanzMax: DEPOT_FINANZ_MAX }).gerankt;
    const sb = r.find((b) => b.anbieter.id === "smartbroker-plus-depot")!;
    const tp = r.find((b) => b.anbieter.id === "traders-place-depot")!;
    expect(Math.abs(sb.noteExakt - tp.noteExakt)).toBeLessThan(1e-9);
    expect([sb.platz, tp.platz]).toEqual([3, 4]);
    r.forEach((b, i) => expect(b.platz, b.anbieter.id).toBe(i + 1));
  });

  it("Handelsplätze, Service und Sitz: ohne Anbieter-Beleg bleibt die Quelle-Spalte leer oder nennt den Anbieter, nie Finanzfluss", () => {
    for (const a of depotAnzeige) {
      for (const z of depotRechenweg(a).zeilen.filter((x) => ["Handelsplätze", "Kundenservice-Wege", "Sitz der depotführenden Bank in Deutschland"].includes(x.kriterium))) {
        expect(JSON.stringify(z.quelle), `${a.id} ${z.kriterium}`).not.toMatch(/Finanzfluss|finanzfluss/);
        expect(z.quelle?.url, `${a.id} ${z.kriterium}`).toBeUndefined();
      }
    }
  });

  it("Weg für die Anbieter-Belege: Wert, Anteil, Adresse und Stand des Anbieters ersetzen den alten Wert, Note und Quelle folgen", () => {
    const a = depotAnzeige.find((x) => x.id === "bison-broker")!;
    const vorher = depotRechenweg(a);
    const mit = depotRechenweg(a, {
      "bison-broker": {
        handelsplaetze: { wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", anteil: 0.5, url: "https://example.org/handelsplaetze ; https://example.org/zwei", stand: "08.12.2026" },
        kundenservice: { wert: "Telefon, E-Mail", anteil: 0.8, url: "https://example.org/kontakt", stand: "08.12.2026" },
      },
    });
    const zeile = (w: typeof vorher, k: string) => w.zeilen.find((z) => z.kriterium === k)!;
    expect(zeile(mit, "Handelsplätze")).toMatchObject({ wert: "Deutschland 5, Europa 0, USA 0, Sonstige 0", punkte: 1.5, quelle: { url: "https://example.org/handelsplaetze", stand: "08.12.2026" } });
    expect(zeile(mit, "Kundenservice-Wege")).toMatchObject({ wert: "Telefon, E-Mail", punkte: 4, quelle: { url: "https://example.org/kontakt", stand: "08.12.2026" } });
    expect(zeile(mit, "Sitz der depotführenden Bank in Deutschland")).toEqual(zeile(vorher, "Sitz der depotführenden Bank in Deutschland"));
    const delta = (1.5 - zeile(vorher, "Handelsplätze").punkte + (4 - zeile(vorher, "Kundenservice-Wege").punkte)) / mit.kosten.max;
    expect(mit.kosten.teil - vorher.kosten.teil).toBeCloseTo(5 * delta, 9);
  });

  it("die Gewichte sind die aus dem Rechner", () => {
    expect(KOSTEN_GEWICHT).toEqual({ depotgebuehr: 16, orderPauschal: 7.5, orderProzent: 3, etfSparplanPauschal: 4, etfSparplanProzent: 6, kapest: 9 });
    expect(ZUSATZ_GEWICHT).toEqual({ handelsplaetze: 3, kundenservice: 5, sitz: 1 });
    expect(ORDER_STUFEN).toEqual([[0, 6], [1, 5], [4, 4], [6, 1]]);
  });

  it("jedes Depot der Daten hat Zusatzwerte", () => {
    for (const a of brokerVergleich) expect(DEPOT_ZUSATZ[a.id], a.id).toBeDefined();
  });
});
