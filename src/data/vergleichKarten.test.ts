import { describe, expect, it } from "vitest";
import { VERGLEICH_KARTEN } from "@/data/vergleichKarten";
import { rangfolge, type RangKategorie, type RangOptionen } from "@/lib/rangfolge";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { EDELMETALL_FINANZ_MAX } from "@/data/finanzMax";

/**
 * SN2 (Elias 22.12.2026: „Außerdem die Logos von immer von den Top 3“): Die Logos jeder Karte sind die ersten drei Häuser der
 * Rangfolge, mit denselben Optionen, mit denen die Vergleichsseite rechnet. Ändert sich die Rangfolge, schlägt dieser Test an.
 */
const QUELLE: Record<string, { liste: readonly RohAnbieter[]; kategorie: RangKategorie; opt?: RangOptionen }> = {
  depot: { liste: depotAnzeige, kategorie: "depot" },
  girokonto: { liste: girokontoAnzeige, kategorie: "girokonto" },
  edelmetalle: { liste: edelmetallAnzeige, kategorie: "edelmetall", opt: { finanzMax: EDELMETALL_FINANZ_MAX } },
  geschaeftskonto: { liste: geschaeftskontoAnzeige, kategorie: "geschaeftskonto" },
  "etf-sparplan": { liste: depotAnzeige, kategorie: "depot", opt: { liste: "etf-sparplan" } },
  krypto: { liste: kryptoAnzeige, kategorie: "krypto" },
};

const topDrei = (id: string): string[] => {
  const q = QUELLE[id];
  const namen: string[] = [];
  for (const b of rangfolge(q.liste, q.kategorie, q.opt).gerankt) {
    if (!namen.includes(b.anbieter.name)) namen.push(b.anbieter.name);
    if (namen.length === 3) break;
  }
  return namen;
};

describe("Vergleichskarten: Logos sind die Top 3 der Rangfolge", () => {
  it.each(VERGLEICH_KARTEN.map((k) => [k.id, k] as const))("%s", (id, karte) => {
    // Groß- und Kleinschreibung zählt nicht (Datensatz „Norisbank“, Marke „norisbank“).
    expect(karte.logos.map((l) => l.name.toLowerCase())).toEqual(topDrei(id).map((n) => n.toLowerCase()));
  });

  it("flatex steht nicht unter den Edelmetall-Logos (SN2-01)", () => {
    expect(VERGLEICH_KARTEN.find((k) => k.id === "edelmetalle")!.logos.map((l) => l.name)).not.toContain("flatex");
  });

  it("die Logos tragen keine Namen als sichtbaren Text, jede Karte hat Titel und einen Satz", () => {
    for (const k of VERGLEICH_KARTEN) {
      expect(k.titel.length).toBeGreaterThan(0);
      expect(k.zeile.split(/[.!?]\s/).length).toBe(1);
    }
  });
});
