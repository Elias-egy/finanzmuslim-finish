import { describe, expect, it } from "vitest";
import { istGueltigeQuelle, istHerkunft } from "@/lib/attribution";
import { outZiel } from "@/lib/partnerSprung";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { GIRO_FINANZ_MAX } from "@/data/girokontoVergleich";
import { siegerDerSeite } from "@/lib/vergleichAssistent";
import {
  KONTEN_IM_VERGLEICH,
  NORIS_GRUPPEN,
  NORIS_ID,
  NORIS_KURZ,
  NORIS_NOTE,
  NORIS_OUT,
  NORIS_PLATZ,
  NORIS_SCHRITTE,
  NORIS_SRC,
  NR2,
  NR2_SRC,
  norisKnopf,
  norisWerte,
} from "./norisbankNummerEins";

const alleTexte = [
  ...NORIS_KURZ,
  ...NORIS_GRUPPEN.flatMap((g) => [g.titel, ...g.zeilen.flatMap((z) => [z.titel, z.wert ?? "", z.zusatz ?? ""])]),
  ...NORIS_SCHRITTE.flatMap((s) => [s.titel, s.text]),
  ...NR2.punkte,
];

describe("/norisbank: Warum die Norisbank meine Nummer 1 ist", () => {
  it("die Norisbank ist Nummer 1 im Girokonto-Vergleich, sonst stimmt der Titel nicht mehr", () => {
    expect(siegerDerSeite(girokontoAnzeige, "girokonto", GIRO_FINANZ_MAX)?.id).toBe(NORIS_ID);
    expect(NORIS_PLATZ).toBe(1);
    expect(KONTEN_IM_VERGLEICH).toBe(girokontoAnzeige.length);
    expect(NORIS_NOTE).toMatch(/^Sehr gut \(\d,\d\)$/);
  });

  it("Halal-Merkmale und Werte stehen so im Vergleich", () => {
    expect(norisWerte.zinsfreiAbStart).toBe("gut");
    expect(norisWerte.keinDispoAbStart).toBe("gut");
    expect(norisWerte.karteOhneKredit).toBe("gut");
    expect(norisWerte.girocard).toBe("0€");
    expect(norisWerte.debitkarte).toBe("Mastercard, 0€");
    expect(norisWerte.applePay).toBe(true);
    expect(norisWerte.kontowechsel).toBe(true);
    expect(norisWerte.sepaKostenlos).toBe(true);
    expect(norisWerte.auslandFremdZahlen).toBe("0 €");
    expect(norisWerte.auslandFremdAbheben).toBe("0 €");
    expect(norisWerte.auslandAbheben).toBe("0 €");
    // Seit 01.12.2026 laut norisbank.de 0 € ohne Bedingung (DM5, 05.12.2026): keine alte Regel mehr.
    expect(String(norisWerte.kontofuehrung)).toMatch(/^0\s€$/);
    for (const g of NORIS_GRUPPEN) for (const z of g.zeilen) expect(`${z.zusatz ?? ""} ${z.wert ?? ""}`, z.titel).not.toMatch(/500|unter 30|3,90/);
    for (const t of NORIS_KURZ) expect(t).not.toMatch(/500|unter 30|3,90/);
  });

  it("jede Zeile hat einen Beleg", () => {
    for (const g of NORIS_GRUPPEN) for (const z of g.zeilen) expect(z.beleg.length, z.titel).toBeGreaterThan(20);
  });

  it("keine Gedankenstriche, kein Tagesgeld, kein Zinssatz, kein „ins Minus“ in den Texten", () => {
    for (const t of alleTexte) {
      expect(t, t).not.toMatch(/[–—]/);
      expect(t, t).not.toMatch(/Tagesgeld|Zinskonto|%|Minus|Prämie/i);
    }
  });

  it("alle drei Knöpfe führen mit eigener Stelle direkt zur norisbank, auch in einem neuen Tab", () => {
    for (const stelle of ["oben", "mitte", "ende"] as const) {
      // LGC 14: nie /out/norisbank, dessen feste Datei führt auf diese Seite zurück (Kreis).
      expect(norisKnopf(stelle)).toEqual({ href: `/weiter/${NORIS_OUT}`, "data-partner-src": NORIS_SRC[stelle] });
      expect(istGueltigeQuelle(NORIS_SRC[stelle])).toBe(true);
      expect(istHerkunft(NORIS_SRC[stelle])).toBe(false);
      const ziel = outZiel(NORIS_OUT, `?src=${NORIS_SRC[stelle]}`);
      expect(ziel?.direkt).toBe(true);
      expect(ziel?.ziel).toMatch(/^https:\/\//);
    }
  });

  it("darunter klein die Nummer 2 des Vergleichs, live die BBBank BetterSmart, mit eigener Stelle", () => {
    expect(NR2.id).toBe("bbbank-bettersmart");
    expect(NR2.link).toBe("/bbbank");
    expect(NR2.werte.zinsfreiAbStart).toBe("gut");
    expect(NR2.werte.keinDispoAbStart).toBe("gut");
    expect(String(NR2.werte.kontofuehrung)).toContain("1.000 €");
    expect(String(NR2.werte.kontofuehrung)).toContain("e-Postfach");
    expect(String(NR2.werte.bargeldEinzahlen)).toContain("Filiale");
    expect(istGueltigeQuelle(NR2_SRC)).toBe(true);
    expect(istHerkunft(NR2_SRC)).toBe(false);
  });
});
