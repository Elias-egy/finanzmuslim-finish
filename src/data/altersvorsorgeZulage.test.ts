import { describe, expect, it } from "vitest";
import { BERUFSEINSTEIGER_BONUS, GRUNDZULAGE, kapital, renditeImJahr, zulage } from "./altersvorsorgeZulage";

/** Rechenfälle aus den Fragen und Antworten des Bundesfinanzministeriums (Stand 25.11.2026), jeweils mit der Zeile, die sie trägt. */
describe("Zulage im Altersvorsorgedepot (BMF)", () => {
  it("bis 360 € im Jahr 50 Cent je Euro: 30 € im Monat geben 180 €", () => {
    const z = zulage({ monat: 30, kinder: 0, unter25: false });
    expect(z.grund).toBe(180);
    expect(z.laufendJahr).toBe(180);
  });

  it("von 361 bis 1.800 € 25 Cent je Euro: 150 € im Monat geben die höchste Grundzulage von 540 €", () => {
    const z = zulage({ monat: 150, kinder: 0, unter25: false });
    expect(z.grund).toBe(540);
    expect(z.grund).toBe(GRUNDZULAGE.hoechstens);
    expect(zulage({ monat: 100, kinder: 0, unter25: false }).grund).toBe(180 + 0.25 * (1200 - 360));
  });

  it("über 1.800 € Eigenbeitrag steigt die Zulage nicht mehr", () => {
    expect(zulage({ monat: 400, kinder: 0, unter25: false }).grund).toBe(540);
  });

  it("Kinderzulage 1 € je Euro bis 300 € Eigenbeitrag, höchstens 300 € je Kind", () => {
    const z = zulage({ monat: 25, kinder: 1, unter25: false });
    expect(z.grund).toBe(150);
    expect(z.kind).toBe(300);
    expect(zulage({ monat: 25, kinder: 2, unter25: false }).kind).toBe(600);
    expect(zulage({ monat: 100, kinder: 1, unter25: false }).kind).toBe(300);
    expect(zulage({ monat: 10, kinder: 1, unter25: false }).kind).toBe(120);
  });

  it("Berufseinsteigerbonus einmalig 200 € vor dem 25. Geburtstag", () => {
    expect(zulage({ monat: 30, kinder: 0, unter25: true }).bonus).toBe(BERUFSEINSTEIGER_BONUS);
    expect(zulage({ monat: 30, kinder: 0, unter25: false }).bonus).toBe(0);
  });

  it("unter 120 € im Jahr gibt es keine Zulage, ab 10 € im Monat schon", () => {
    expect(zulage({ monat: 9, kinder: 1, unter25: true })).toMatchObject({ erreicht: false, laufendJahr: 0, bonus: 0 });
    expect(zulage({ monat: 10, kinder: 0, unter25: false })).toMatchObject({ erreicht: true, grund: 60 });
  });
});

describe("Kapital mit angenommener Rendite", () => {
  it("ohne Rendite ist es die Summe aus Eigenbeitrag, Zulage und Bonus", () => {
    const k = kapital({ monat: 100, kinder: 0, unter25: true, jahre: 10, rendite: 0 });
    expect(k.eigen).toBe(12000);
    expect(k.zulagen).toBe(3900 + 200);
    expect(k.gesamt).toBe(12000 + 4100);
    expect(k.ertrag).toBe(0);
  });

  it("mit 5 % im Jahr liegt das Kapital über der Summe der Einzahlungen und die Teile ergeben das Ganze", () => {
    const k = kapital({ monat: 100, kinder: 0, unter25: false, jahre: 30, rendite: 5 });
    expect(k.gesamt).toBeGreaterThan(k.eigen + k.zulagen);
    expect(Math.round(k.eigen + k.zulagen + k.ertrag)).toBe(Math.round(k.gesamt));
    // 100 € plus 32,50 € Zulage im Monat (390 € im Jahr), 30 Jahre, 5 % im Jahr: rund 109.000 €
    expect(k.gesamt).toBeGreaterThan(100000);
    expect(k.gesamt).toBeLessThan(120000);
  });

  it("Rendite im Jahr aus dem Wert über fünf Jahre", () => {
    expect(renditeImJahr("+75,47 %", 5)).toBe(11.9);
    expect(renditeImJahr("-10,00 %", 1)).toBe(-10);
    expect(renditeImJahr("keine", 5)).toBeNull();
  });
});
