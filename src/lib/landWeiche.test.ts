import { describe, expect, it } from "vitest";
import { landZiel } from "./landWeiche";

describe("Weiche zum Land (VG21)", () => {
  it("Deutschland und jede Länderadresse bleiben, wie sie sind", () => {
    for (const p of ["/vergleich/depot", "/vergleiche", "/out/norisbank", "/out/scalable"]) expect(landZiel(p, "de")).toBeNull();
    for (const p of ["/at/vergleich/depot", "/at/vergleiche", "/ch/vergleich/depot"]) expect(landZiel(p, "at")).toBeNull();
  });
  it("Österreich: Vergleiche und Übersicht gehen in die Österreich-Fassung", () => {
    expect(landZiel("/vergleich/depot", "at")).toBe("/at/vergleich/depot");
    expect(landZiel("/vergleich/girokonto/", "at")).toBe("/at/vergleich/girokonto");
    expect(landZiel("/vergleich/krypto", "at")).toBe("/at/vergleich/krypto");
    expect(landZiel("/vergleich/edelmetalle", "at")).toBe("/at/vergleich/edelmetalle");
    expect(landZiel("/vergleich/etf-sparplan", "at")).toBe("/at/vergleich/etf-sparplan");
    expect(landZiel("/vergleiche", "at")).toBe("/at/vergleiche");
  });
  it("Seiten ohne Länderliste bleiben deutsch", () => {
    for (const p of ["/vergleich/steuersoftware", "/vergleich/screening-apps", "/vergleich/geschaeftskonto", "/vergleich/start", "/", "/gratis/x", "/blog/x", "/check", "/check/geschaeftskonto", "/guide"]) {
      expect(landZiel(p, "at"), p).toBeNull();
    }
  });
  // VG27 (Elias VG26-01 „wenn du auf Österreich klickst, ein neues Freebie erscheint“, VG19-05 „Österreicher sofort erkennen“).
  it("Österreich: die Freebies KONTO und BROKER gehen still in ihre Österreich-Fassung, die Schweiz nie, andere Freebies bleiben", () => {
    expect(landZiel("/vorlagen/girokonto-bonus", "at")).toBe("/at/vorlagen/girokonto-bonus");
    expect(landZiel("/vorlagen/broker-vergleich/", "at")).toBe("/at/vorlagen/broker-vergleich");
    expect(landZiel("/vorlagen/girokonto-bonus", "ch")).toBeNull();
    expect(landZiel("/vorlagen/girokonto-bonus", "de")).toBeNull();
    expect(landZiel("/at/vorlagen/broker-vergleich", "at")).toBeNull();
    expect(landZiel("/vorlagen/geschaeftskonto-vergleich", "at")).toBeNull();
  });
  it("deutsche /out-Links der Vergleiche gehen in den Vergleich des Landes", () => {
    expect(landZiel("/out/norisbank", "at")).toBe("/at/vergleich/girokonto");
    expect(landZiel("/out/scalable", "at")).toBe("/at/vergleich/depot");
    expect(landZiel("/out/kraken", "at")).toBe("/at/vergleich/krypto");
    expect(landZiel("/out/bbbank-bettersmart", "at")).toBe("/at/vergleich/girokonto");
  });
  it("Österreich-Links, Halal-Aktien-App, Steuer, Geschäftskonto und Unbekanntes bleiben unverändert", () => {
    for (const k of ["zoya", "wiso-steuer", "smartsteuer", "vivid-business", "tide", "accountable", "n26-business", "traders-place-at", "scalable-at", "flatex-at", "unbekannt", "constructor", "__proto__", "toString"]) {
      expect(landZiel(`/out/${k}`, "at"), k).toBeNull();
    }
  });
  it("bunq vom Geschäftskonto aus bleibt bunq", () => {
    expect(landZiel("/out/bunq", "at", "/vergleich/geschaeftskonto")).toBeNull();
    expect(landZiel("/out/bunq", "at", "/check/geschaeftskonto")).toBeNull();
    expect(landZiel("/out/bunq", "at", "/vergleich/girokonto")).toBe("/at/vergleich/girokonto");
  });
  it("Schweiz (VW6, Elias 16.12.2026): Depot, Girokonto und Übersicht gehen in die Schweiz-Fassung, alles ohne fertige Liste bleibt deutsch", () => {
    expect(landZiel("/vergleich/depot", "ch")).toBe("/ch/vergleich/depot");
    expect(landZiel("/vergleich/girokonto", "ch")).toBe("/ch/vergleich/girokonto");
    expect(landZiel("/vergleiche", "ch")).toBe("/ch/vergleiche");
    expect(landZiel("/out/norisbank", "ch")).toBe("/ch/vergleich/girokonto");
    for (const p of ["/vergleich/krypto", "/vergleich/edelmetalle", "/vergleich/etf-sparplan", "/out/kraken", "/", "/links"]) expect(landZiel(p, "ch"), p).toBeNull();
  });
});
