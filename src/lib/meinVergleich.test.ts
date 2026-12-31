import { beforeEach, describe, expect, it, vi } from "vitest";
import { CHECK_AUSBAU, checkAusbau } from "@/config/checkAusbau";
import { bankNachId, freieWahl, wahlVon } from "@/data/bankSuche";
import type { Antworten } from "@/data/halalFinanzCheck";
import { nimmCodeAusAdresse } from "@/lib/vergleichAdresse";
import { CODE_OHNE_ANTWORTEN, VERGLEICH_SCHLUESSEL, antwortenAus, codeAus, vergleichLesen, vergleichLink, vergleichMerken, vergleichVergessen } from "@/lib/meinVergleich";
import { VERGLEICH_MAIL_LINK, vergleichAnfordern, vergleichDaten } from "@/lib/vergleichMail";

/** Großer Vergleich zum Selbsttest: Welche Daten das Gerät verlassen dürfen, hält dieser Test fest. */
const KONTO: Antworten = { ziel: "konto", zahlung: "karte", bank: wahlVon(bankNachId("grp-sparkasse")!) };
const DEPOT: Antworten = { ziel: "invest", hatDepot: "nein", anlage: "etf", praef: "mix", betrag: "50bis200" };

beforeEach(() => window.localStorage.clear());

describe("Code", () => {
  it("führt hin und zurück zu denselben Antworten", () => {
    expect(codeAus(KONTO)).toBe("k1.karte.grp-sparkasse");
    expect(antwortenAus("k1.karte.grp-sparkasse")).toMatchObject({ ziel: "konto", zahlung: "karte", bank: { id: "grp-sparkasse" } });
    expect(codeAus(DEPOT)).toBe("d1.nein.etf.mix.-.50bis200");
    expect(codeAus(antwortenAus(codeAus(DEPOT))!)).toBe(codeAus(DEPOT));
  });
  it("nimmt einen frei getippten Banknamen nie auf", () => {
    const code = codeAus({ ...KONTO, bank: freieWahl("Meine Dorfbank Yilmaz") });
    expect(code).toBe("k1.karte.-");
  });
  it("lehnt Fremdes ab", () => {
    for (const x of ["", null, "x", "k1.gibtsnicht.-", "d1.nein.etf", "k1.karte.<script>"]) expect(antwortenAus(x)).toBeNull();
    for (const c of Object.values(CODE_OHNE_ANTWORTEN)) expect(antwortenAus(c)).not.toBeNull();
  });
});

describe("Link", () => {
  it("trägt den Code nur hinter dem Rautezeichen, das nie an einen Server geht", () => {
    const u = new URL(vergleichLink("k1.karte.grp-sparkasse"));
    expect(u.pathname + u.search).toBe("/check/vergleich");
    expect(u.hash).toBe("#v=k1.karte.grp-sparkasse");
  });
  it("verschwindet vor dem Start der Messung aus der Adresse", () => {
    window.history.replaceState(null, "", "/check/vergleich#v=k1.karte.grp-sparkasse");
    nimmCodeAusAdresse();
    expect(window.location.href).not.toContain("sparkasse");
    expect(window.history.state.usr.code).toBe("k1.karte.grp-sparkasse");
    window.history.replaceState(null, "", "/blog#v=k1.karte.-");
    nimmCodeAusAdresse();
    expect(window.location.hash).toBe("#v=k1.karte.-");
    window.history.replaceState(null, "", "/");
  });
});

describe("Gerät", () => {
  it("speichert nur Code, Tag und Häkchen und löscht alles auf Wunsch", () => {
    expect(vergleichLesen()).toBeNull();
    vergleichMerken("k1.karte.-", ["ausweis"], new Date("2026-12-31T10:00:00Z"));
    expect(JSON.parse(window.localStorage.getItem(VERGLEICH_SCHLUESSEL)!)).toEqual([{ code: "k1.karte.-", seit: "2026-12-31", erledigt: ["ausweis"] }]);
    expect(vergleichMerken("k1.bar.-").erledigt).toEqual([]);
    vergleichVergessen();
    expect(window.localStorage.getItem(VERGLEICH_SCHLUESSEL)).toBeNull();
  });
});

describe("Beide Tests auf einem Gerät", () => {
  it("merkt sich Girokonto und Depot getrennt, je Art nur den neuesten", () => {
    vergleichMerken("k1.karte.-", ["ausweis"]);
    vergleichMerken(codeAus(DEPOT)!);
    expect(vergleichLesen("konto")).toMatchObject({ code: "k1.karte.-", erledigt: ["ausweis"] });
    expect(vergleichLesen("depot")?.code).toBe(codeAus(DEPOT));
    expect(vergleichLesen()?.code).toBe(codeAus(DEPOT));
    vergleichMerken("k1.bar.-");
    expect(JSON.parse(window.localStorage.getItem(VERGLEICH_SCHLUESSEL)!)).toHaveLength(2);
    vergleichVergessen();
    expect([vergleichLesen("konto"), vergleichLesen("depot")]).toEqual([null, null]);
  });
});

describe("Mail", () => {
  const daten = vergleichDaten({ email: " Test@Example.com ", vorname: "Elif", art: "konto", firma: "" });
  it("trägt keine Antwort, keine Bank und keinen Code", () => {
    expect(daten.freebie).toBe("vergleich-girokonto");
    expect(Object.keys(daten).sort()).toEqual(["einwilligung", "email", "firma", "freebie", "quelle", "sprache", "vorname"]);
    expect(JSON.stringify(daten).toLowerCase()).not.toMatch(/sparkasse|norisbank|karte|k1\./);
    for (const l of Object.values(VERGLEICH_MAIL_LINK)) expect(l).not.toMatch(/#|norisbank|\/out\//);
  });
  it("sendet nichts, solange der Schalter aus ist", async () => {
    const senden = vi.fn(async () => undefined);
    expect(await vergleichAnfordern(daten, false, senden)).toBe(false);
    expect(senden).not.toHaveBeenCalled();
    expect(await vergleichAnfordern(daten, true, senden)).toBe(true);
    expect(senden).toHaveBeenCalledTimes(1);
  });
});

describe("Schalter", () => {
  it("Start und kurzes Ergebnis sind an, der große Vergleich mit Mail noch aus; ?neu=1 wirkt nur in der Entwicklung und nie auf den Versand", () => {
    expect(CHECK_AUSBAU).toEqual({ start: true, kurz: true, weiter: false, wege: false, dokument: false, mail: false });
    expect(checkAusbau("neu=1", false)).toEqual(CHECK_AUSBAU);
    expect(checkAusbau("neu=1", true)).toEqual({ start: true, kurz: true, weiter: true, wege: true, dokument: true, mail: false });
  });
});
