import { describe, expect, it } from "vitest";
import { festeOrdnung } from "./landRangfolge";
import { rangfolge } from "./rangfolge";
import { OESTERREICH } from "@/data/land/oesterreich";
import { SCHWEIZ } from "@/data/land/schweiz";
import { DEPOT_FINANZ_MAX, EDELMETALL_FINANZ_MAX, GIRO_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { idZurueckgestellt } from "@/data/land/zurueckgestellt";
import { anzeigeNote } from "./anzeigeNote";
import type { RohAnbieter } from "@/data/vergleichHelfer";

const depot = (id: string, link: boolean, zins: "gut" | "teils" | null = "gut", punkte = 16): RohAnbieter => ({
  id,
  name: id,
  produkt: "Depot",
  ...(link ? { link: `/out/${id}-at` } : {}),
  werte: { zinsfreiAbStart: zins },
  finanzPunkte: { depotgebuehr: punkte },
});

/**
 * Rangfolge der Länderlisten seit 07.12.2026 (Elias SEO115-07, Regel 20 in `rangfolge.ts`): Die Reihenfolge ist die der Formel. Kein Partnerlink zählt für
 * Platz 1, Platz 2 oder bei gleicher Note, die feste `reihenfolge` der Länderdaten wird nicht mehr gelesen. Ersetzt die Tests DACH1, VG16, VG18 und
 * VG19 (Link auf Platz 1 und 2, Ausnahme Österreich).
 */
describe("Rangfolge der Länderlisten nach Formel (Regel 20)", () => {
  it("folgt der Formel, nicht der Eingabe und nicht dem Link: Platz 1 und 2 brauchen keinen Partnerlink", () => {
    // a: bessere Kosten, ohne Link. b und c: schlechtere Kosten, mit Link.
    const liste = [depot("c", true, "gut", 10), depot("b", true, "gut", 12), depot("a", false, "gut", 16)];
    const o = festeOrdnung(liste, "depot", rangfolge(liste, "depot"));
    expect([...o.platz.entries()]).toEqual([["a", 1], ["b", 2], ["c", 3]]);
    // Nummer 1 ist a, auch ohne Partnerlink.
    expect(o.siegerId).toBe("a");
  });

  it("gleiche Note: der Link entscheidet nicht, die Reihenfolge ist dieselbe mit und ohne Partnerlink", () => {
    const mit = [depot("a", false), depot("b", true), depot("c", true)];
    const ohne = mit.map(({ link: _l, ...x }) => x as RohAnbieter);
    const alle = mit.map((x) => ({ ...x, link: `/out/${x.id}-at` }));
    const platz = (l: RohAnbieter[]) => [...festeOrdnung(l, "depot", rangfolge(l, "depot")).platz.entries()];
    expect(platz(mit)).toEqual(platz(ohne));
    expect(platz(alle)).toEqual(platz(ohne));
  });

  it("ohne Link bei allen: die Nummer 1 gibt es trotzdem, der Kasten braucht keinen Partnerlink", () => {
    const liste = [depot("a", false), depot("b", false)];
    const o = festeOrdnung(liste, "depot", rangfolge(liste, "depot"));
    expect(o.siegerId).toBe("a");
    expect(o.platz.get("a")).toBe(1);
  });

  it("ein Anbieter mit abschaltbaren Zinsen wird nie Platz 1 (Regel 6 bleibt für die Halal-Merkmale)", () => {
    const liste = [depot("a", true, "teils"), depot("b", true)];
    const o = festeOrdnung(liste, "depot", rangfolge(liste, "depot"));
    expect(o.siegerId).toBe("b");
  });

  it("zeigt die Note nur, wenn sie in der Reihenfolge absteigt", () => {
    const gut = depot("a", true, "gut", 20);
    const schwach = depot("b", true, "gut", 10);
    const r = rangfolge([gut, schwach], "depot");
    expect(festeOrdnung([gut, schwach], "depot", r).noteZeigen).toBe(true);
    // Die Ordnung ist die der Formel; die Rangliste bestimmt sie, nicht die Eingabereihenfolge.
    expect(festeOrdnung([schwach, gut], "depot", r).platz.get("a")).toBe(1);
  });

  it("nicht bewertete Einträge stehen hinter den gerankten, in der Reihenfolge der Liste", () => {
    const offen: RohAnbieter = { id: "offen", name: "offen", produkt: "Konto", werte: { zinsfreiAbStart: "gut" } };
    const liste = [offen, depot("a", false)];
    const r = rangfolge(liste, "depot");
    const o = festeOrdnung(liste, "depot", { ...r, gerankt: r.gerankt.filter((b) => b.anbieter.id === "a") });
    expect([...o.platz.entries()]).toEqual([["a", 1], ["offen", 2]]);
  });

  /* Gleiche Reihenfolge wie die Rangliste: jede Liste Österreichs und der Schweiz, auch die Entwürfe. */
  const LISTEN = [
    ["depot", "depot", DEPOT_FINANZ_MAX],
    ["girokonto", "girokonto", GIRO_FINANZ_MAX],
    ["krypto", "krypto", KRYPTO_FINANZ_MAX],
    ["edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX],
    ["etf-sparplan", "depot", DEPOT_FINANZ_MAX],
  ] as const;
  for (const [land, daten] of [["at", OESTERREICH], ["ch", SCHWEIZ]] as const) {
    for (const [schluessel, kategorie, max] of LISTEN) {
      const l = (daten as Record<string, (typeof OESTERREICH)["depot"] | undefined>)[schluessel];
      if (!l || l.anbieter.length === 0) continue;
      it(`${land.toUpperCase()} ${schluessel}: die Ordnung ist die der Rangfolge, Plätze ohne Lücke, Nummer 1 ohne Einschränkung, die Note fällt, wo sie gezeigt wird`, () => {
        const anbieter = l.anbieter.filter((a) => !idZurueckgestellt(a.id));
        const rang = rangfolge(anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, land), anteilN: l.anteilN });
        const o = festeOrdnung(anbieter, kategorie, rang);
        const nachPlatz = [...anbieter].sort((p, q) => o.platz.get(p.id)! - o.platz.get(q.id)!);
        // Die gerankten stehen in der Reihenfolge von `rangfolge()`, danach der Rest.
        expect(nachPlatz.slice(0, rang.gerankt.length).map((a) => a.id)).toEqual(rang.gerankt.map((b) => b.anbieter.id));
        expect(nachPlatz.map((a) => o.platz.get(a.id))).toEqual(nachPlatz.map((_, i) => i + 1));
        // Die Nummer 1 ist Platz 1 und hat keine Einschränkung; ein Partnerlink wird dafür nicht gelesen.
        if (o.siegerId) {
          expect(o.siegerId).toBe(nachPlatz[0].id);
          expect(rang.gerankt[0].uneingeschraenkt).toBe(true);
        }
        if (o.noteZeigen) {
          const note = new Map(rang.gerankt.map((b) => [b.anbieter.id, anzeigeNote(b.note)]));
          nachPlatz.forEach((a, i) => i > 0 && expect(note.get(a.id)!, `${a.id} steigt nicht`).toBeLessThanOrEqual(note.get(nachPlatz[i - 1].id)!));
        }
      });
    }
  }

  it("Österreich Depot: die Plätze 1 bis 4 sind die der Formel (Beleg Vault data/seo/seo115/rangfolge-vorher-nachher.md), unabhängig von den Partnerlinks", () => {
    const d = OESTERREICH.depot;
    const anbieter = d.anbieter.filter((a) => !idZurueckgestellt(a.id));
    const rang = rangfolge(anbieter, "depot", { finanzMax: finanzMaxFuerLand(DEPOT_FINANZ_MAX, "at"), anteilN: d.anteilN });
    const o = festeOrdnung(anbieter, "depot", rang);
    const ohne = anbieter.map(({ link: _l, ...x }) => x as RohAnbieter);
    const o2 = festeOrdnung(ohne, "depot", rangfolge(ohne, "depot", { finanzMax: finanzMaxFuerLand(DEPOT_FINANZ_MAX, "at"), anteilN: d.anteilN }));
    expect([...o2.platz.entries()]).toEqual([...o.platz.entries()]);
    expect(o2.siegerId).toBe(o.siegerId);
  });

  it("Schweiz: Depot und Edelmetalle haben eine Nummer 1 nach Formel, auch ohne Partnerlink; Privatkonto führt, wer ohne Einschränkung vorn steht", () => {
    for (const [schluessel, kategorie, max] of [["depot", "depot", DEPOT_FINANZ_MAX], ["edelmetalle", "edelmetall", EDELMETALL_FINANZ_MAX], ["girokonto", "girokonto", GIRO_FINANZ_MAX]] as const) {
      const l = SCHWEIZ[schluessel];
      const rang = rangfolge(l.anbieter, kategorie, { finanzMax: finanzMaxFuerLand(max, "ch"), anteilN: l.anteilN });
      const o = festeOrdnung(l.anbieter, kategorie, rang);
      const ersterFrei = rang.gerankt.find((b) => b.uneingeschraenkt);
      expect(o.siegerId, schluessel).toBe(rang.gerankt[0].uneingeschraenkt ? rang.gerankt[0].anbieter.id : null);
      if (ersterFrei) expect(rang.gerankt[0].anbieter.id, schluessel).toBe(ersterFrei.anbieter.id);
    }
  });
});
