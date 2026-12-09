import { describe, expect, it } from "vitest";
import { OESTERREICH } from "@/data/land/oesterreich";

/**
 * SEO118 Runde 10, C (Punkt 3): die Meta der österreichischen ETF-Sparplan-Seite sagt „ohne Zinsen nutzbar“ für alle Depots der Liste. Das stimmt nur, solange
 * jedes Depot dort `zinsfreiAbStart` „gut“ mit Quelle trägt (wie in Deutschland: Anbieter mit nicht abschaltbarem Zins zählen nicht). Kommt ein Depot ohne
 * „gut“ dazu, muss der Satz aus den Daten zählen („n von N“), nicht mehr „alle“ sagen.
 */
describe("AT ETF-Sparplan: „ohne Zinsen nutzbar“ in der Meta", () => {
  const liste = OESTERREICH["etf-sparplan"];

  it("jedes Depot der Liste trägt zinsfreiAbStart „gut“ mit Quelle", () => {
    expect(liste.anbieter.length).toBeGreaterThan(0);
    for (const a of liste.anbieter) {
      expect(a.werte.zinsfreiAbStart, a.id).toBe("gut");
      expect(a.quellen?.zinsfreiAbStart?.url, a.id).toMatch(/^https:\/\//);
    }
  });

  it("die Meta sagt nur dann „ohne Zinsen nutzbar“ ohne Zahl, wenn alle Depots es sind", () => {
    const alleGut = liste.anbieter.every((a) => a.werte.zinsfreiAbStart === "gut");
    if (/ohne Zinsen nutzbar/.test(liste.seoText ?? "") && !/\d+ (von|der) \d+/.test(liste.seoText ?? "")) expect(alleGut).toBe(true);
  });
});
