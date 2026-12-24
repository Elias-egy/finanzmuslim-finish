import { describe, expect, it } from "vitest";
import { geschaeftFinanzPunkte, GESCHAEFT_ABZUG, GESCHAEFT_TEILER, type KostenEingabe } from "./geschaeftskontoKosten";
import type { GeschaeftMerkmale } from "./geschaeftskontoMerkmale";
import { GESCHAEFT_FINANZ_MAX } from "./finanzMax";

/* Punkte nach der Finanzfluss-Methodik (DR32) mit Kontoführung 60 (Elias DR35-03) und Unterkonten 33 (Elias DR33-03), Teiler 238. */

const summe = (p: Record<string, number>) => Math.round(Object.values(p).reduce((s, x) => s + x, 0) * 100) / 100;

const voll: KostenEingabe = {
  kontofuehrung: 0,
  freieBuchungen: "unbegrenzt",
  kostenBuchung: 0,
  debitkarte: 0,
  abheben: { euro: 0 },
  einzahlen: { euro: 0 },
  unterkonten: "unbegrenzt",
  buchhaltung: ["DATEV", "HBCI", "Lexware Office", "SevDesk", "Sonstige", "eigenes Tool"],
  einlagensicherung: "ja",
};

const alles: GeschaeftMerkmale = {
  fremdwaehrung: 0,
  freieAbhebung: true,
  gebuehrDanach: null,
  mobil: ["Apple Pay", "Google Pay"],
  rechte: true,
  nutzer: "unbegrenzt",
  ident: ["Video", "Post", "eID"],
  wechsel: true,
  service: ["Telefon", "E-Mail", "Chat", "Filiale"],
  app: 4.8,
  rating: "AAA",
};

const p = (k: Partial<KostenEingabe> = {}, m: Partial<GeschaeftMerkmale> = {}) =>
  geschaeftFinanzPunkte({ ...voll, ...k }, { ...alles, ...m }, GESCHAEFT_FINANZ_MAX);

describe("Punkte Geschäftskonto", () => {
  it("gewichtet Kontoführung mit 60 und Unterkonten mit 33, zusammen 248, Teiler 238", () => {
    expect(GESCHAEFT_FINANZ_MAX.kontofuehrung).toBe(60);
    expect(GESCHAEFT_FINANZ_MAX.unterkonten).toBe(33);
    expect(summe(GESCHAEFT_FINANZ_MAX)).toBe(248);
    expect(GESCHAEFT_TEILER).toBe(238);
  });

  it("gibt dem besten denkbaren Konto alle Punkte, nie mehr", () => {
    expect(p()).toEqual(GESCHAEFT_FINANZ_MAX);
  });

  it("stuft die Kontoführung in Siebteln ab", () => {
    expect(p({ kontofuehrung: 5 }).kontofuehrung).toBe(51.43);
    expect(p({ kontofuehrung: 9.9 }).kontofuehrung).toBe(42.86);
    expect(p({ kontofuehrung: 50 }).kontofuehrung).toBe(8.57);
    expect(p({ kontofuehrung: 60 }).kontofuehrung).toBe(0);
  });

  it("stuft die Unterkonten ab: unbegrenzt alles, ab 20 drei Viertel, ab 5 die Hälfte, ab 1 ein Viertel, keine Angabe 0", () => {
    expect([p({ unterkonten: 25 }), p({ unterkonten: 5 }), p({ unterkonten: 1 }), p({ unterkonten: 0 }), p({ unterkonten: null })].map((x) => x.unterkonten)).toEqual([
      24.75, 16.5, 8.25, 0, 0,
    ]);
  });

  it("zählt Einlagensicherung nach Länderrating, teilweise die Hälfte", () => {
    expect(p({}, { rating: "AA" }).einlagensicherung).toBe(12);
    expect(p({ einlagensicherung: "teilweise" }).einlagensicherung).toBe(9);
    expect(p({ einlagensicherung: "nein" }).einlagensicherung).toBe(0);
  });

  it("zählt kein Tagesgeld und keinen Zins mit", () => {
    expect(Object.keys(GESCHAEFT_FINANZ_MAX).join(" ")).not.toMatch(/zins|tagesgeld|rendite/i);
  });

  it("zieht für eine offene Zins-Frage nichts ab, für alle Tarife gleich (DR34)", () => {
    expect(Object.keys(GESCHAEFT_ABZUG)).toEqual(["dispoAufAntrag", "nurKreditkarte", "verzinst"]);
  });
});
