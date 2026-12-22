import { describe, expect, it } from "vitest";
import { istGueltigeQuelle, istHerkunft } from "@/lib/attribution";
import { outZiel } from "@/lib/partnerSprung";
import { partnerLinks } from "@/data/partnerLinks";
import {
  FREELANCE_ID,
  FREELANCE_OUT,
  GMBH_ID,
  GMBH_OUT,
  KONTEN_IM_VERGLEICH,
  VIVID_GRUPPEN,
  VIVID_KURZ,
  VIVID_NOTE,
  VIVID_PLATZ,
  VIVID_SRC,
  VIVID_ZINSSATZ,
  WAHLEN,
  freeWerte,
  gmbhWerte,
  vividKnopf,
} from "./vividNummerEins";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { GESCHAEFT_FINANZ_MAX } from "@/data/finanzMax";
import { siegerDerSeite } from "@/lib/vergleichAssistent";

const alleTexte = [
  ...VIVID_KURZ,
  ...WAHLEN.flatMap((w) => [w.titel, w.fuerWen, w.tarif, w.kontofuehrung]),
  ...VIVID_GRUPPEN.flatMap((g) => [g.titel, ...g.zeilen.flatMap((z) => [z.titel, z.wert ?? "", z.zusatz ?? ""])]),
  VIVID_ZINSSATZ ?? "",
];

describe("/vivid: Warum Vivid meine Nummer 1 ist", () => {
  it("Vivid steht im Geschäftskonto-Vergleich auf Platz 1, vor N26, sonst stimmt der Titel nicht mehr", () => {
    expect(VIVID_PLATZ).toBe(1);
    expect(siegerDerSeite(geschaeftskontoAnzeige, "geschaeftskonto", GESCHAEFT_FINANZ_MAX)?.haus).toBe("vivid");
    expect(KONTEN_IM_VERGLEICH).toBe(geschaeftskontoAnzeige.length);
    expect(VIVID_NOTE).toMatch(/^Sehr gut \(\d,\d\)$/);
  });

  it("Halal-Merkmale, Kosten und Rechtsformen stehen so im Vergleich", () => {
    for (const w of [gmbhWerte, freeWerte]) {
      expect(w.zinsfreiAbStart).toBe("gut");
      expect(w.keinDispoAbStart).toBe("gut");
      expect(w.karteOhneKredit).toBe("gut");
      expect(w.kontofuehrung).toBe("0 €");
      expect(w.buchungen).toBe("Unbegrenzt kostenlos");
      expect(w.unterkonten).toBe("Unbegrenzt");
      expect(String(w.debitkarte)).toContain("0 €");
    }
    expect(gmbhWerte.fuerWen).toBe("GbR, OHG, KG, UG, GmbH, AG");
    expect(gmbhWerte.kapitalgesellschaft).toBe(true);
    expect(freeWerte.fuerWen).toBe("Freiberufler, Gewerbe");
    expect(freeWerte.kapitalgesellschaft).toBe(false);
  });

  it("zwei Wege, je mit „für wen“ aus den Rechtsformen", () => {
    expect(WAHLEN.map((w) => w.titel)).toEqual(["Vivid für GmbH und UG", "Vivid für Freelancer"]);
    expect(WAHLEN[0].fuerWen).toBe("Für GbR, OHG, KG, UG, GmbH und AG.");
    expect(WAHLEN[1].fuerWen).toBe("Für Freiberufler und Gewerbe.");
    expect(WAHLEN[0].tarif).toBe("Vivid Business Free Start");
    expect(WAHLEN[1].tarif).toBe("Vivid Freelance Standard");
  });

  it("jede Zeile hat einen Beleg", () => {
    for (const g of VIVID_GRUPPEN) for (const z of g.zeilen) expect(z.beleg.length, z.titel).toBeGreaterThan(20);
    for (const w of WAHLEN) expect(w.beleg.length).toBeGreaterThan(20);
  });

  it("der Zinskonto-Satz am Knopf kommt aus zinsHinweise.ts", () => {
    expect(VIVID_ZINSSATZ).toContain("Eröffne es nicht");
  });

  it("keine Gedankenstriche, keine Vertragsampel, kein Halal-Urteil, kein Zinssatz in den Texten", () => {
    for (const t of alleTexte) {
      expect(t, t).not.toMatch(/[–—]/);
      expect(t, t).not.toMatch(/Vertragsampel|Vertrags-Ampel|halal|haram|Prämie|Bonus/i);
    }
  });

  it("alle vier Knöpfe gehen über /out/vivid-business und /out/vivid-freelance mit eigener Stelle", () => {
    for (const [art, out] of [["gmbh", GMBH_OUT], ["free", FREELANCE_OUT]] as const) {
      expect(partnerLinks.find((p) => p.kurzname === out)?.aktiv).toBe(true);
      for (const stelle of ["oben", "ende"] as const) {
        const url = vividKnopf(art, stelle);
        const src = new URL(url, "https://x.de").searchParams.get("src")!;
        expect(url).toBe(`/out/${out}?src=${src}`);
        expect(Object.values(VIVID_SRC)).toContain(src);
        expect(src.length).toBeLessThanOrEqual(12);
        expect(istGueltigeQuelle(src)).toBe(true);
        expect(istHerkunft(src)).toBe(false);
        const ziel = outZiel(out, `?src=${src}`);
        expect(ziel?.ziel).toMatch(/^https:\/\//);
      }
    }
    expect(GMBH_ID).toBe("vivid-business-free-start");
    expect(FREELANCE_ID).toBe("vivid-freelance-standard");
  });
});
