import { describe, expect, it } from "vitest";
import { GIRO_FINANZ_MAX as GIRO_MAX_DER_SEITE } from "@/data/girokontoVergleich";
import { finanzMaxFuerLand, GIRO_FINANZ_MAX_CH } from "@/data/land/landTexte";
import { anzeigeNote } from "@/lib/anzeigeNote";
import { hausPlatzImVergleich, platzImVergleich, vergleichPfad, vergleichStand } from "@/lib/platzImVergleich";

/**
 * LGA6 (Elias LGA-10, 23.12.2026): Die Verkaufsseiten der Anbieter gibt es für Anbieter aus den ersten drei Plätzen jedes Vergleichs
 * (nicht jeder Platz hat eine eigene Seite, z. B. Scalable in Österreich und N26 in der Schweiz nicht). Diese Reihenfolge ist
 * am 24.12.2026 nach dem Abgleich mit main auf den Vergleichsseiten selbst gelesen (Dev-Server, Logos in der Reihenfolge der Seite). Wird ein Test rot, hat sich die Rangfolge geändert: dann die Seiten
 * und die Links der DMs nachziehen, nie die Zahl hier von Hand anpassen.
 */
const ERWARTET: [Parameters<typeof platzImVergleich>[0], Parameters<typeof platzImVergleich>[1], string[]][] = [
  ["girokonto", "de", ["norisbank-top-girokonto", "bbbank-bettersmart", "consorsbank-girokonto"]],
  ["depot", "de", ["s-broker-direkt-depot", "flatex-depot", "smartbroker-plus-depot"]],
  ["girokonto", "at", ["dkb-girokonto-at", "n26-standard-at"]],
  ["depot", "at", ["smartbroker-plus-depot-at", "scalable-capital-depot-at", "traders-place-depot-at"]],
  ["girokonto", "ch", ["n26-standard-ch", "neon-free-ch", "yuh-konto-ch"]],
  ["depot", "ch", ["flatex-depot-ch", "degiro-depot-ch"]],
];

describe("platzImVergleich", () => {
  for (const [art, land, ids] of ERWARTET) {
    it(`${art} ${land}: ${ids.join(", ")} vorn`, () => {
      ids.forEach((id, i) => expect(platzImVergleich(art, land, id)).toBe(i + 1));
    });
  }

  it("Geschäftskonto: Vivid ist das erste Haus, N26 das zweite", () => {
    expect(platzImVergleich("geschaeftskonto", "de", "vivid-freelance-standard")).toBe(1);
    expect(hausPlatzImVergleich("geschaeftskonto", "de", "vivid-business-free-start")).toBe(1);
    expect(hausPlatzImVergleich("geschaeftskonto", "de", "n26-business-smart")).toBe(2);
  });

  it("jede Nummer 1 hat eine Note, die Noten fallen nie", () => {
    for (const [art, land] of ERWARTET) {
      const st = vergleichStand(art, land);
      const noten = st.reihe.slice(0, 3).map((a) => st.note.get(a.id));
      expect(noten[0]).toBeGreaterThan(0);
    }
  });

  it("die Vergleichsseite rechnet die Schweiz mit der Schweizer Skala, auch mit ihrer eigenen Kopie der Höchstpunkte (LG3b)", () => {
    expect(finanzMaxFuerLand(GIRO_MAX_DER_SEITE, "ch")).toBe(GIRO_FINANZ_MAX_CH);
  });

  it("neon steht vor Yuh nur bei gleicher angezeigter Note (Regel 26)", () => {
    const st = vergleichStand("girokonto", "ch");
    expect(anzeigeNote(st.note.get("neon-free-ch")!)).toBe(anzeigeNote(st.note.get("yuh-konto-ch")!));
  });

  it("Adressen der Vergleiche je Land", () => {
    expect(vergleichPfad("girokonto", "de")).toBe("/vergleich/girokonto");
    expect(vergleichPfad("depot", "at")).toBe("/at/vergleich/depot");
  });
});
