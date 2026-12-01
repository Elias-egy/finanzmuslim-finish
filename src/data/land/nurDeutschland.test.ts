import { describe, expect, it } from "vitest";
import { depotAnzeige } from "@/data/anzeige/depot";
import { edelmetallAnzeige } from "@/data/anzeige/edelmetall";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { kryptoAnzeige } from "@/data/anzeige/krypto";
import { screenerAnzeige } from "@/data/anzeige/screener";
import { steuerAnzeige } from "@/data/anzeige/steuer";
import { etfSparplanDepots } from "@/data/abgeleiteteVergleiche";
import { BROKER_KARTEN } from "@/data/brokerFreebie";
import { BONUS_KONTEN } from "@/data/girokontoBonus";
import { findPartnerLink } from "@/data/partnerLinks";
import { NUR_DEUTSCHLAND } from "./nurDeutschland";

const kurznamen = (liste: Array<{ link?: string }>): string[] =>
  [...new Set(liste.map((a) => a.link?.match(/^\/out\/([^/?]+)/)?.[1]).filter((k): k is string => Boolean(k)))];

describe("Karte der deutschen Links (VG21)", () => {
  it("enthält jeden deutschen /out-Link der fünf Vergleiche, mit dem richtigen Ziel", () => {
    const soll: Array<[string, string[]]> = [
      ["depot", [...kurznamen(depotAnzeige), ...kurznamen(edelmetallAnzeige), ...kurznamen(etfSparplanDepots), ...BROKER_KARTEN.map((k) => k.out)]],
      ["girokonto", [...kurznamen(girokontoAnzeige), ...BONUS_KONTEN.map((k) => (k as unknown as { out: string }).out)]],
    ];
    for (const [kategorie, namen] of soll) {
      for (const k of namen) expect(NUR_DEUTSCHLAND[k], `${k} (${kategorie})`).toBe(kategorie);
    }
    for (const k of kurznamen(kryptoAnzeige)) {
      // Ein Kurzname, der schon im Depot- oder Girokonto-Vergleich steht, geht dorthin; sonst in den Krypto-Vergleich.
      expect(NUR_DEUTSCHLAND[k], `${k} (krypto)`).toBeDefined();
    }
  });
  it("jeder Eintrag ist ein aktiver deutscher Link ohne Länderendung", () => {
    for (const k of Object.keys(NUR_DEUTSCHLAND)) {
      const e = findPartnerLink(k);
      expect(e, k).toBeDefined();
      expect(e?.land ?? "de", k).toBe("de");
      expect(/-(at|ch)$/.test(k), k).toBe(false);
    }
  });
  it("kein Eintrag nur aus Screener, Steuersoftware oder Geschäftskonto", () => {
    const fuenf = new Set([
      ...kurznamen(depotAnzeige),
      ...kurznamen(girokontoAnzeige),
      ...kurznamen(kryptoAnzeige),
      ...kurznamen(edelmetallAnzeige),
      ...kurznamen(etfSparplanDepots),
      ...BROKER_KARTEN.map((k) => k.out),
      ...BONUS_KONTEN.map((k) => (k as unknown as { out: string }).out),
    ]);
    for (const k of Object.keys(NUR_DEUTSCHLAND)) expect(fuenf.has(k), `${k} steht in keinem der fünf Vergleiche`).toBe(true);
    for (const k of [...kurznamen(screenerAnzeige), ...kurznamen(steuerAnzeige), ...kurznamen(geschaeftskontoAnzeige)]) {
      if (!fuenf.has(k)) expect(NUR_DEUTSCHLAND[k], k).toBeUndefined();
    }
  });
});
