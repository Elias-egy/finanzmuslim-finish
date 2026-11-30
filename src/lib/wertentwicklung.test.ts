import { describe, expect, it } from "vitest";
import { halalAnlagen } from "@/data/halalAnlagen";
import { kursFuerAnlage, spanneVeraenderung, zeitraumReihe } from "@/lib/kurse";
import { EINSATZ, wertentwicklungFuer } from "./wertentwicklung";

/* SEO92, Plan Abschnitt 3.3 Punkt 5: Wertentwicklung 1, 3, 5 Jahre aus den vorhandenen Kursdaten. */
describe("Wertentwicklung 1, 3 und 5 Jahre", () => {
  it("liefert dieselbe Zahl wie Liste und Kursverlauf, aus 1.000 € wird der gerundete Wert", () => {
    const a = halalAnlagen.find((x) => x.slug === "ishares-msci-world-islamic")!;
    const kurs = kursFuerAnlage(a);
    const zeilen = wertentwicklungFuer(kurs);
    expect(zeilen.map((z) => z.label)).toEqual(["1 Jahr", "3 Jahre", "5 Jahre"]);
    for (const z of zeilen) {
      const erwartet = spanneVeraenderung(zeitraumReihe(kurs, z.key).reihe);
      expect(z.prozent).toBe(erwartet);
      expect(z.aus).toBe(Math.round(EINSATZ * (1 + (erwartet as number) / 100)));
    }
  });

  it("ohne Kursdaten oder bei zu kurzer Reihe steht null, nie eine erfundene Zahl", () => {
    expect(wertentwicklungFuer(undefined).every((z) => z.prozent === null && z.aus === null)).toBe(true);
    // Invesco MSCI ACWI Islamic ist 2026 aufgelegt: für 3 und 5 Jahre fehlt der Anfang der Reihe.
    const neu = halalAnlagen.find((x) => x.slug === "invesco-msci-acwi-islamic-m-series")!;
    const z = wertentwicklungFuer(kursFuerAnlage(neu));
    expect(z[1].prozent).toBeNull();
    expect(z[2].prozent).toBeNull();
    expect(z[2].aus).toBeNull();
  });
});
