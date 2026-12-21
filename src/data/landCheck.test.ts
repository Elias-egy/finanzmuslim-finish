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

  it("Platz 1 kommt aus der Rangfolge der Liste (Formel), nie fest eingetragen; der Partnerlink zählt nicht (Regel 20)", () => {
    for (const [a, pfad, kat] of [
      [konto, "/vergleich/girokonto", "girokonto"],
      [depot, "/vergleich/depot", "depot"],
      [gold, "/vergleich/edelmetalle", "edelmetall"],
    ] as const) {
      const e = landErgebnis(a, "homepage", "a", "at")!;
      expect(e, pfad).not.toBeNull();
      const liste = landVergleich("at", pfad)!;
      const fest = festeOrdnung(liste.anbieter, kat, rangfolge(liste.anbieter, kat, { anteilN: liste.anteilN, land: "at" }));
      // Der Check nennt den ersten Eintrag der Reihenfolge der Seite (Formel, Regel 20), mit oder ohne Partnerlink; Platz 1 der Seite geht vor, wenn er geeignet ist
      // (Zins belegt, nicht abgeraten). Ohne aktiven Partnerlink (Smartbroker+ in Österreich) führt der Knopf als normaler Link auf die Website.
      const geeignet = [...liste.anbieter]
        .sort((x, y) => fest.platz.get(x.id)! - fest.platz.get(y.id)!)
        .filter((a) => !a.abgeraten && a.werte.zinsfreiAbStart === "gut" && a.domain);
      const erwartet = geeignet.find((a) => a.id === fest.siegerId) ?? geeignet[0];
      expect(e.anbieter.id).toBe(erwartet.id);
      expect(e.anbieter.id).toMatch(/-at$/);
      const ziel = (x: { out: string; domain?: string }, z?: string) =>
        x.out ? `/out/${x.out}?src=fchpat${z ?? ""}a` : `https://${x.domain}`;
      if (e.anbieter.out) {
        expect(e.anbieter.out).toMatch(/-at$/);
        expect(findPartnerLink(e.anbieter.out)?.aktiv).toBe(true);
        expect(findPartnerLink(e.anbieter.out)?.land).toBe("at");
      }
      expect(e.partner).toBe(Boolean(e.anbieter.out));
      expect(e.link).toBe(ziel(e.anbieter));
      expect(e.auchGut ? (e.auchGut.anbieter.out ? findPartnerLink(e.auchGut.anbieter.out)?.aktiv : true) : true).toBe(true);
      expect(e.auchGut?.anbieter.id).not.toBe(e.anbieter.id);
      if (e.auchGut) expect(e.auchGut.link).toBe(ziel(e.auchGut.anbieter, "z"));
    }
  });

  it("Kandidaten haben aktive Partnerlinks oder keinen (dann normaler Link, Regel 20); zurückgestellte Partner (Smartbroker+) führen nie über /out/; Scalable AT ist seit VW5 (15.12.2026) freigegeben, keine Prozent-Felder", () => {
    for (const k of ["/vergleich/girokonto", "/vergleich/depot", "/vergleich/edelmetalle"]) {
      const art = k.includes("giro") ? konto : k.includes("edel") ? gold : depot;
      const w = landKandidaten("at", { pfad: k, kategorie: k.includes("giro") ? "girokonto" : k.includes("edel") ? "edelmetall" : "depot", wort: "", vergleichText: "", knopf: "" } as never);
      expect(w.length).toBeGreaterThan(0);
      for (const { a, out } of w) {
        if (out) expect(out).toMatch(/-at$/);
        expect(/smartbroker/.test(out)).toBe(false);
        if (!out) expect(a.domain, a.id).toBeTruthy();
      }
      // Wer keinen aktiven Partnerlink hat, bleibt Kandidat: der Partnerlink ist kein Filter.
      expect(w.some((x) => !x.out) || k !== "/vergleich/depot").toBe(true);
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
