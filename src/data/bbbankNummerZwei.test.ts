import { describe, expect, it } from "vitest";
import { werteAus } from "@/lib/vergleichAssistent";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { istGueltigeQuelle, istHerkunft } from "@/lib/attribution";
import { outZiel } from "@/lib/partnerSprung";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { BBBANK_PRAEMIE } from "@/data/girokontoBonus";
import {
  BB_GRUPPEN,
  BB_ID,
  BB_KURZ,
  BB_NOTE,
  BB_OUT,
  BB_PASST,
  BB_PASST_NICHT,
  BB_PLATZ,
  BB_PRAEMIE_ZEILE,
  BB_SCHRITTE,
  BB_SRC,
  KONTEN_IM_VERGLEICH,
  bbKnopf,
  bbWerte,
} from "./bbbankNummerZwei";

const alleTexte = [
  ...BB_KURZ,
  BB_PRAEMIE_ZEILE,
  BB_PASST_NICHT,
  ...BB_PASST.flatMap((p) => [p.wenn, p.dann]),
  ...BB_GRUPPEN.flatMap((g) => [g.titel, ...g.zeilen.flatMap((z) => [z.titel, z.wert ?? "", z.zusatz ?? ""])]),
  ...BB_SCHRITTE.flatMap((s) => [s.titel, s.text]),
];

describe("/bbbank: Warum die BBBank meine Nummer 2 ist", () => {
  it("die BBBank BetterSmart ist Platz 2 im Girokonto-Vergleich, sonst stimmt der Titel nicht mehr", () => {
    expect(BB_PLATZ).toBe(2);
    expect(KONTEN_IM_VERGLEICH).toBe(girokontoAnzeige.length);
    expect(BB_NOTE).toMatch(/^Sehr gut \(\d,\d\)$/);
  });

  it("Werte der Seite stehen so im Vergleich", () => {
    expect(bbWerte.zinsfreiAbStart).toBe("gut");
    expect(bbWerte.keinDispoAbStart).toBe("gut");
    expect(bbWerte.karteOhneKredit).toBe("gut");
    expect(String(bbWerte.kontofuehrung)).toContain("1.000 €");
    expect(String(bbWerte.kontofuehrung)).toContain("e-Postfach");
    expect(String(bbWerte.kontofuehrung)).toContain("30");
    expect(String(bbWerte.debitkarte)).toBe("VISA, 0€");
    expect(bbWerte.applePay).toBe(true);
    expect(bbWerte.kontowechsel).toBe(true);
    expect(bbWerte.sepaKostenlos).toBe(true);
    expect(bbWerte.filialen).toBe(true);
    expect(String(bbWerte.abhebungen)).toBe("Unbegrenzt");
    expect(String(bbWerte.bargeldEinzahlen)).toContain("Filiale");
  });

  it("unter allen Konten mit Filialen im Vergleich steht die BBBank am weitesten vorn (Satz im Abschnitt „Für wen“)", () => {
    const werte = (a: { werte: unknown }) => a.werte as Record<string, unknown>;
    const ergebnis = werteAus(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX, { wuensche: [], gewichte: [] });
    const mitFiliale = ergebnis.passt.filter((t) => werte(t.anbieter).filialen === true);
    expect(mitFiliale[0].anbieter.id).toBe(BB_ID);
  });

  it("die Startprämie im Kopf ist die der BBBank, 50 €", () => {
    expect(BBBANK_PRAEMIE.betrag).toBe(50);
    expect(BB_KURZ.join(" ")).toContain("50\u00a0€ Startprämie");
    expect(BB_PRAEMIE_ZEILE).toContain("24 Monaten");
    expect(BB_PRAEMIE_ZEILE).toContain("8 Wochen");
  });

  it("jede Zeile hat einen Beleg", () => {
    for (const g of BB_GRUPPEN) for (const z of g.zeilen) expect(z.beleg.length, z.titel).toBeGreaterThan(20);
    for (const p of BB_PASST) expect(p.beleg.length, p.wenn).toBeGreaterThan(20);
  });

  it("keine Gedankenstriche, kein Tagesgeld, kein Zinssatz, keine Vertragsampel, keine Städte in den Texten", () => {
    for (const t of alleTexte) {
      expect(t, t).not.toMatch(/[–—]/);
      expect(t, t).not.toMatch(/Tagesgeld|Zinskonto|%|Vertragsampel|Vertrags-Ampel|halal|haram/i);
      expect(t, t).not.toMatch(/München|Berlin|Hamburg|Köln|Karlsruhe|Stuttgart|Frankfurt/);
    }
  });

  it("alle drei Knöpfe gehen über /out/bbbank-bettersmart mit eigener Stelle", () => {
    for (const stelle of ["oben", "mitte", "ende"] as const) {
      expect(bbKnopf(stelle)).toBe(`/out/${BB_OUT}?src=${BB_SRC[stelle]}`);
      expect(istGueltigeQuelle(BB_SRC[stelle])).toBe(true);
      expect(istHerkunft(BB_SRC[stelle])).toBe(false);
      expect(BB_SRC[stelle].length).toBeLessThanOrEqual(12);
      const ziel = outZiel(BB_OUT, `?src=${BB_SRC[stelle]}`);
      expect(ziel?.direkt).toBe(true);
      expect(ziel?.ziel).toMatch(/^https:\/\//);
    }
    expect(BB_OUT).toBe(BB_ID);
  });
});
