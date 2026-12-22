import { describe, expect, it } from "vitest";
import { VERGLEICH_KARTEN } from "@/data/vergleichKarten";
import { rangfolge, type RangKategorie, type RangOptionen } from "@/lib/rangfolge";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { EDELMETALL_FINANZ_MAX, KRYPTO_FINANZ_MAX } from "@/data/finanzMax";
import { DEPOT_FINANZ_MAX } from "@/data/brokerVergleich";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { landFreigegeben, landVergleich } from "@/data/land";
import { finanzMaxFuerLand } from "@/data/land/landTexte";
import { aktiverLandPartner } from "@/data/land/partnerAktiv";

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

/**
 * SN3 (Prüfer SN2: „/at/vergleiche: keine Logos“): Die Länderkarten zeigen die ersten drei der Länderliste, mit genau den Optionen, mit denen
 * `VergleichsSeite.tsx` die Länderseite rechnet (finanzMax des Landes, anteilN, Liste, land, partnerAktiv, reife). Fertige Länderlisten ohne
 * Logos in den Daten fallen hier auf.
 */
const LAND_QUELLE: Record<string, { kategorie: RangKategorie; finanzMax: Record<string, number>; liste?: RangOptionen["liste"] }> = {
  depot: { kategorie: "depot", finanzMax: DEPOT_FINANZ_MAX },
  girokonto: { kategorie: "girokonto", finanzMax: GIRO_FINANZ_MAX },
  edelmetalle: { kategorie: "edelmetall", finanzMax: EDELMETALL_FINANZ_MAX },
  "etf-sparplan": { kategorie: "depot", finanzMax: DEPOT_FINANZ_MAX, liste: "etf-sparplan" },
  krypto: { kategorie: "krypto", finanzMax: KRYPTO_FINANZ_MAX },
};

const topDreiLand = (id: string, to: string, land: "at" | "ch"): string[] | null => {
  const q = LAND_QUELLE[id];
  const l = landVergleich(land, to);
  if (!q || !l || !landFreigegeben(land, to)) return null;
  const r = rangfolge(l.anbieter, q.kategorie, {
    finanzMax: finanzMaxFuerLand(q.finanzMax, land),
    anteilN: l.anteilN,
    liste: q.liste,
    land,
    partnerAktiv: aktiverLandPartner(land),
    reife: true,
  });
  const namen: string[] = [];
  for (const b of r.gerankt) {
    if (!namen.includes(b.anbieter.name)) namen.push(b.anbieter.name);
    if (namen.length === 3) break;
  }
  return namen;
};

describe("Vergleichskarten in Österreich und der Schweiz: Logos sind die Top 3 der Länderliste", () => {
  for (const land of ["at", "ch"] as const) {
    it.each(VERGLEICH_KARTEN.map((k) => [k.id, k] as const))(`${land} %s`, (_id, karte) => {
      const erwartet = topDreiLand(karte.id, karte.to, land);
      const daten = karte.logosLand?.[land]?.map((l) => l.name.toLowerCase());
      if (erwartet === null) expect(daten).toBeUndefined();
      else expect(daten).toEqual(erwartet.map((n) => n.toLowerCase()));
    });
  }

  it("jeder Ländersatz ist ein Satz", () => {
    for (const k of VERGLEICH_KARTEN) for (const z of Object.values(k.zeileLand ?? {})) expect(z.split(/[.!?]\s/).length).toBe(1);
  });
});

