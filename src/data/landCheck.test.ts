import { describe, expect, it } from "vitest";
import { findPartnerLink } from "@/data/partnerLinks";
import { naechsteFrage, fragenGesamt, ergebnisAus } from "@/data/halalFinanzCheck";
import { landErgebnis, landKandidaten, landLadenTexte, landVorteile } from "@/data/landCheck";
import { landVergleich } from "@/data/land";
import { festeOrdnung } from "@/lib/landRangfolge";
import { rangfolge } from "@/lib/rangfolge";

const konto = { ziel: "konto" as const, zahlung: "karte" as const };
const depot = { ziel: "invest" as const, hatDepot: "nein" as const, anlage: "etf" as const, praef: "mix" as const };
const gold = { ...depot, anlage: "gold" as const };

describe("Österreich-Match (VG21)", () => {
  it("Fragen: in Österreich keine Bank-Frage, in Deutschland wie bisher", () => {
    expect(naechsteFrage(konto, "a")).toBe("bank");
    expect(naechsteFrage(konto, "a", "de")).toBe("bank");
    expect(naechsteFrage(konto, "a", "at")).toBeNull();
    expect(fragenGesamt({ ...konto }, "a", "at")).toBe(fragenGesamt({ ...konto }, "a", "de") - 1);
    // Depot-Weg unverändert.
    expect(naechsteFrage({ ziel: "invest" }, "a", "at")).toBe(naechsteFrage({ ziel: "invest" }, "a", "de"));
  });

  it("Platz 1 kommt aus der Rangfolge der Liste (Formel), nie fest eingetragen, und hat einen aktiven -at-Link", () => {
    for (const [a, pfad, kat] of [
      [konto, "/vergleich/girokonto", "girokonto"],
      [depot, "/vergleich/depot", "depot"],
      [gold, "/vergleich/edelmetalle", "edelmetall"],
    ] as const) {
      const e = landErgebnis(a, "homepage", "a", "at")!;
      expect(e, pfad).not.toBeNull();
      const liste = landVergleich("at", pfad)!;
      const fest = festeOrdnung(liste.anbieter, kat, rangfolge(liste.anbieter, kat, { anteilN: liste.anteilN }));
      // Der Check nennt den ersten Eintrag der Reihenfolge der Seite (Formel, Regel 20), den er mit aktivem Partnerlink im Land verlinken kann; Platz 1 der
      // Seite geht vor, wenn er einen hat. Hat er keinen (Smartbroker+ in Österreich), rückt der nächste nach: Das ist die Grenze des Checks, nicht der Rangfolge.
      const verlinkbar = [...liste.anbieter]
        .sort((x, y) => fest.platz.get(x.id)! - fest.platz.get(y.id)!)
        .filter((a) => {
          const k = a.link?.match(/^\/out\/([^/?]+)/)?.[1];
          return Boolean(k && k.endsWith("-at") && findPartnerLink(k)?.aktiv) && !a.abgeraten && a.werte.zinsfreiAbStart === "gut";
        });
      const erwartet = verlinkbar.find((a) => a.id === fest.siegerId) ?? verlinkbar[0];
      expect(e.anbieter.id).toBe(erwartet.id);
      expect(e.anbieter.id).toMatch(/-at$/);
      expect(e.anbieter.out).toMatch(/-at$/);
      expect(findPartnerLink(e.anbieter.out)?.aktiv).toBe(true);
      expect(findPartnerLink(e.anbieter.out)?.land).toBe("at");
      expect(e.link).toBe(`/out/${e.anbieter.out}?src=fchpata`);
      expect(e.auchGut ? findPartnerLink(e.auchGut.anbieter.out)?.aktiv : true).toBe(true);
      expect(e.auchGut?.anbieter.id).not.toBe(e.anbieter.id);
      expect(e.auchGut?.link).toBe(`/out/${e.auchGut?.anbieter.out}?src=fchpatza`);
    }
  });

  it("Kandidaten haben nur aktive Links, zurückgestellte Anbieter (Scalable, Smartbroker+) fehlen, keine Prozent-Felder", () => {
    for (const k of ["/vergleich/girokonto", "/vergleich/depot", "/vergleich/edelmetalle"]) {
      const art = k.includes("giro") ? konto : k.includes("edel") ? gold : depot;
      const w = landKandidaten("at", { pfad: k, kategorie: k.includes("giro") ? "girokonto" : k.includes("edel") ? "edelmetall" : "depot", wort: "", vergleichText: "", knopf: "" } as never);
      expect(w.length).toBeGreaterThan(0);
      for (const { a, out } of w) {
        expect(out).toMatch(/-at$/);
        expect(/scalable|smartbroker/.test(out)).toBe(false);
      }
      expect(Object.keys(landErgebnis(art, "homepage", "a", "at")!)).not.toContain("passung");
    }
  });

  it("Haken nur aus den Werten der Liste", () => {
    const liste = landVergleich("at", "/vergleich/depot")!.anbieter;
    const tp = liste.find((a) => a.id === "traders-place-depot-at")!;
    const haken = landVorteile(tp, "at");
    expect(haken[0]).toBe("Eröffnung mit Wohnsitz in Österreich");
    expect(haken).toContain("Ohne Zinsen nutzbar");
    const ohneZins = landVorteile({ ...tp, werte: { ...tp.werte, zinsfreiAbStart: null, halalEtfsFonds: null } }, "at");
    expect(ohneZins).toEqual(["Eröffnung mit Wohnsitz in Österreich"]);
    for (const h of haken) expect(h).not.toMatch(/%/);
  });

  it("Ladescreen zählt bis zur Zahl der Anbieter der Liste in Österreich", () => {
    const l = landLadenTexte(konto, "at");
    expect(l.zaehlerMax).toBe(landVergleich("at", "/vergleich/girokonto")!.anbieter.length);
    expect(l.titel).toContain("Österreich");
  });

  it("deutsche Ergebnisse bleiben unverändert (norisbank bei Konto)", () => {
    const e = ergebnisAus({ ...konto, bank: { id: "keine", kind: "keine", name: "", gruppe: "keine", domain: "" } as never }, "homepage", "a");
    expect(e?.anbieter.out).toBe("norisbank");
  });
});
