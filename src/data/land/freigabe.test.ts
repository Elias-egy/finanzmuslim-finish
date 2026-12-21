import { describe, expect, it } from "vitest";
import { LAND_LISTE } from "@/lib/land";
import { LAND_VERGLEICHE, freigegebeneLaender, hatLandVersion, landFreigegeben, landHatFreigegebenes } from "@/data/land";
import { LAND_VERGLEICH_PFADE, hatLandVersionSchlank, landFreigegebenSchlank, landHatFreigegebenesSchlank } from "./freigabe";

describe("Schlanke Freigabe gleich den Länderlisten (VG21)", () => {
  it("kennt dieselben Vergleiche wie LAND_VERGLEICHE", () => {
    expect([...LAND_VERGLEICH_PFADE].sort()).toEqual(Object.keys(LAND_VERGLEICHE).sort());
  });
  it("gibt für jedes Land und jeden Vergleich dasselbe zurück wie landFreigegeben", () => {
    for (const land of LAND_LISTE) {
      for (const pfad of LAND_VERGLEICH_PFADE) {
        expect(landFreigegebenSchlank(land, pfad), `${land} ${pfad}`).toBe(landFreigegeben(land, pfad));
        expect(landFreigegebenSchlank(land, `${land === "de" ? "" : `/${land}`}${pfad}`)).toBe(landFreigegeben(land, pfad));
      }
      expect(landHatFreigegebenesSchlank(land)).toBe(landHatFreigegebenes(land));
    }
  });
  it("freigegebeneLaender stimmt mit der Tabelle überein, die Schweiz nur bei Girokonto und Depot (VW6)", () => {
    for (const pfad of LAND_VERGLEICH_PFADE) {
      expect(LAND_LISTE.filter((l) => landFreigegebenSchlank(l, pfad))).toEqual(freigegebeneLaender(pfad));
      expect(landFreigegebenSchlank("ch", pfad)).toBe(pfad === "/vergleich/girokonto" || pfad === "/vergleich/depot");
    }
  });
  it("hatLandVersionSchlank gleich hatLandVersion", () => {
    for (const p of [...LAND_VERGLEICH_PFADE, "/vergleich/steuersoftware", "/at/vergleich/depot", "/", "/vergleiche"]) {
      expect(hatLandVersionSchlank(p)).toBe(hatLandVersion(p));
    }
  });
});
