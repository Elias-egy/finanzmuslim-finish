import { describe, expect, it } from "vitest";
import { GIRO_EINLAGEN, giroEinlagenZeilen, giroOhneEinlagensicherung, giroTeilweiseGesichert } from "./giroEinlagensicherung";
import { giroReihe } from "./giroRatgeber";

/**
 * SEO117 Runde 5: Einlagensicherung je Bank im Girokonto-Vergleich. Jeder Wert hat einen Beleg (Adresse, Datum, Wortlaut), ohne Beleg steht `null`.
 * Kein Wert ist geschätzt, kein Satz sagt „laut“.
 */
describe("Girokonto: Einlagensicherung je Bank (SEO117 R5)", () => {
  it("jede Bank des Vergleichs hat eine Zeile, in der Reihenfolge des Vergleichs", () => {
    const haeuser = [...new Set(giroReihe.map((a) => a.haus ?? a.id))];
    expect(giroEinlagenZeilen.map((z) => z.a.haus ?? z.a.id)).toEqual(haeuser);
    for (const h of haeuser) expect(h in GIRO_EINLAGEN, `${h} fehlt in GIRO_EINLAGEN (Wert oder null)`).toBe(true);
  });

  it("jeder Wert hat einen Beleg mit https-Adresse, Stand und Wortlaut; kein „laut“, kein Gedankenstrich", () => {
    for (const [haus, b] of Object.entries(GIRO_EINLAGEN)) {
      if (!b) continue;
      expect(b.url, haus).toMatch(/^https:\/\//);
      expect(b.stand, haus).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
      expect(b.hinweis.length, haus).toBeGreaterThan(20);
      expect(b.wert, haus).toMatch(/^(Teilweise: )?(Deutschland|Frankreich|Litauen|Schweden|Niederlande|Spanien), bis 100\.000 €|^Keine, /);
      expect(b.wert, haus).not.toMatch(/\blaut\b| – /);
    }
  });

  it("Runde 6: Vivid und BBVA mit Beleg (E-Geld teilweise gesichert, spanischer Fonds)", () => {
    expect(GIRO_EINLAGEN.vivid?.wert).toMatch(/^Teilweise: Frankreich/);
    expect(GIRO_EINLAGEN.vivid?.hinweis).toMatch(/E-Geld-Institut/);
    expect(GIRO_EINLAGEN.bbva?.wert).toBe("Spanien, bis 100.000 €");
    expect(GIRO_EINLAGEN.bbva?.hinweis).toMatch(/BANCO BILBAO VIZCAYA ARGENTARIA/);
    expect(giroTeilweiseGesichert).toContain("Vivid");
    expect(giroOhneEinlagensicherung).not.toContain("Vivid");
  });

  it("E-Geld-Konten ohne Einlagensicherung werden genannt", () => {
    expect(giroOhneEinlagensicherung).toEqual(expect.arrayContaining(["SumUp", "Monese", "Wise"]));
  });
});
