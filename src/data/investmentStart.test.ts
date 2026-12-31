import { describe, expect, it } from "vitest";
import { findStartPartner, startPartner, startSeiteOffen } from "./investmentStart";
import { START_LINKS } from "./startLinks";
import { SCHWEIZ } from "./land/schweiz";
import { partnerLinks } from "./partnerLinks";

describe("Startseiten der Partner", () => {
  it("führt jeden aktiven Partnerlink auf eine vorhandene Startseite", () => {
    // LGC 14: norisbank hat eine eigene Seite statt einer Startseite.
    const pfade = new Set([...startPartner.map((p) => p.pfad), "/norisbank"]);
    for (const l of partnerLinks.filter((x) => x.aktiv)) expect(pfade.has(l.ziel), l.kurzname).toBe(true);
  });
});

describe("Startseiten Österreich (DACH1, Prüfung M-1 und M-2)", () => {
  it("Scalable Österreich: Zins belegt (Mail 26.11.2026), Startseite offen mit AT-Link aus cpid 6 (VW5)", () => {
    const p = startPartner.find((x) => x.kurzname === "scalable-at")!;
    expect(p.zinsBelegFehlt).toBeUndefined();
    expect(JSON.stringify(p.faqs)).toContain("Zinsen gibt es nur im separaten Tagesgeldkonto");
    expect(startSeiteOffen(p)).toBe(true);
    expect(p.link).toContain("cpid=6");
    expect(p.link).not.toContain("cpid=1&");
    const text = JSON.stringify([p.titel, p.chips, p.fakten, p.checklisteTitel, p.checkliste, p.faqs]);
    expect(text).not.toMatch(/riba-frei|zinsfrei|Halal-Depot|ohne Zinsen nutzbar/i);
  });

  it("Österreich-Startseiten nennen keine deutschen Zählungen (12 ETFs, 3 Sukuk, 7 Gold- und Silber-ETCs)", () => {
    for (const p of startPartner.filter((x) => x.kurzname.endsWith("-at"))) {
      const text = JSON.stringify([p.fakten, p.faqs, p.chips]);
      expect(text, p.kurzname).not.toMatch(/von 12|von 22|von 3\b|alle 3 Sukuk|alle 7|von 7/);
    }
  });
});

describe("Startseite DEGIRO Schweiz (VG28, vorbereitet, noch ohne Link)", () => {
  const p = startPartner.find((x) => x.kurzname === "degiro-ch")!;

  it("ist angelegt, hat noch keinen Link und bleibt über zurueckgestellt.ts aus", () => {
    expect(p.art).toBe("depot");
    expect(p.pfad).toBe("/dein-investmentstart/degiro-ch");
    expect(p.domain).toBe("degiro.ch");
    expect(START_LINKS["degiro-ch"]).toBe("");
    expect(startSeiteOffen(p)).toBe(false);
    expect(findStartPartner("degiro-ch")).toBeUndefined();
  });

  it("trägt die Pflichthinweise des DEGIRO-Vertrags im Text der Seite", () => {
    expect(p.pflichthinweis).toBe("Anzeige. Anlegen birgt Verlustrisiken. Dies ist keine Anlageberatung.");
  });

  it("sagt nur, was im Eintrag degiro-depot-ch belegt ist: kein Gold, keine Sparpläne, keine Steuerversprechen", () => {
    const w = SCHWEIZ.depot.anbieter.find((a) => a.id === "degiro-depot-ch")!.werte as Record<string, string>;
    expect(w.zinsfreiAbStart).toBe("gut");
    expect(w.kreditAbStart).toBe("gut");
    expect(w.halalEtfsFonds).toBe("9 von 10 bestätigt");
    expect(w.depotgebuehr).toBe("0 CHF");
    expect(w.orderkosten).toBe("6 CHF an der SIX");
    const text = JSON.stringify([p.titel, p.chips, p.fakten, p.checklisteTitel, p.checkliste, p.faqs]);
    expect(text).toMatch(/9 bei DEGIRO Schweiz bestätigt/);
    expect(text).toMatch(/0 CHF/);
    expect(text).toMatch(/6 CHF/);
    expect(text).not.toMatch(/Gold|Royal Mint|Sparplan|Steuer|Abgeltung|Freistellung|laut Anbieter|Dispo/i);
  });
});
