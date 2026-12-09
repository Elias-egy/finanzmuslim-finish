import { describe, expect, it } from "vitest";
import { auslandKurz, einzahlenKurz, girocardKurz, giroNoteText, giroVorn } from "./giroRatgeber";

/**
 * SEO118 Runde 13 (Elias SEO118-03): Die Tabelle im Überblick des Girokonto-Vergleichs zeigt Note, Girocard, Bargeld einzahlen und Ausland,
 * damit man sieht, warum die Plätze so stehen. Nur Anzeige: Die Reihenfolge der fünf vorn ist dieselbe wie vorher.
 */
const zeile = (id: string) => {
  const a = giroVorn.find((x) => x.id === id);
  if (!a) throw new Error(`${id} fehlt vorn`);
  return { note: giroNoteText(a), girocard: girocardKurz(a), einzahlen: einzahlenKurz(a), ausland: auslandKurz(a) };
};

describe("Girokonto-Überblick: Spalten, die die Note tragen", () => {
  it("Reihenfolge vorn bleibt", () => {
    expect(giroVorn.slice(0, 4).map((a) => a.id)).toEqual([
      "norisbank-top-girokonto",
      "bbbank-bettersmart",
      "consorsbank-girokonto",
      "trade-republic-girokonto",
    ]);
  });
  it("norisbank: Girocard 0 €, Bargeld am Automaten, Ausland 0 €", () => {
    expect(zeile("norisbank-top-girokonto")).toEqual({ note: "5,0", girocard: "0 €", einzahlen: "kostenlos am Automaten", ausland: "0 €" });
  });
  it("Trade Republic: keine Girocard, Bargeld einzahlen nicht möglich", () => {
    const z = zeile("trade-republic-girokonto");
    expect(z.girocard).toBe("keine");
    expect(z.einzahlen).toBe("nicht möglich");
  });
  it("BBBank: Bargeld in der Filiale, Consorsbank: nicht möglich", () => {
    expect(zeile("bbbank-bettersmart").einzahlen).toBe("kostenlos in der Filiale");
    expect(zeile("consorsbank-girokonto").einzahlen).toBe("nicht möglich");
  });
  it("Girocard mit Preis nennt den Monat (Prüfer A Runde 13)", () => {
    for (const a of giroVorn) {
      const g = girocardKurz(a);
      if (!["0 €", "keine", "–"].includes(g)) expect(g).toMatch(/ im Monat$/);
    }
  });
  it("Noten steigen in der Reihe nie", () => {
    const n = giroVorn.map((a) => Number(giroNoteText(a).replace(",", ".")));
    n.slice(1).forEach((x, i) => expect(x).toBeLessThanOrEqual(n[i]));
  });
});

describe("Girokonto-Überblick: DKB lesbar", () => {
  it("DKB: „1,5 % im Shop“", () => {
    expect(zeile("dkb-girokonto").einzahlen).toBe("1,5 % im Shop");
  });
});
