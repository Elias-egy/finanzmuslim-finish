import { describe, expect, it } from "vitest";
import { anbieterSeiten, anbieterSeitenQuellen } from "@/data/anbieterSeiten";
import type { AnbieterSeite } from "@/data/anbieterSeiten/typ";
import { anbieterDerSeite, angezeigterWert, kriterienGruppen } from "@/components/anbieter/kriterien";
import { platzDerSeite, titelDerSeite } from "@/components/anbieter/logik";
import { partnerLinks } from "@/data/partnerLinks";
import { VALID_SRC, istGueltigeQuelle } from "@/lib/attribution";
import { alleRouten, bewusstDraussen, nichtIndexiert, weiterleitungen } from "@/data/routen";
import { vergleichStand } from "@/lib/platzImVergleich";

/**
 * LGA6 (LGA-10, 23.12.2026): Jede Datei in src/data/anbieterSeiten/seiten/ muss diese Prüfungen bestehen, ohne dass ein
 * gemeinsamer Test oder eine gemeinsame Liste angefasst wird. Die Prüfungen laufen über `anbieterSeiten` (alle Dateien).
 */

const alleKnoepfe = (s: AnbieterSeite): { out?: string; src: string }[] =>
  s.wege?.length
    ? s.wege.flatMap((w) => [
        { out: w.out, src: w.src.oben },
        { out: w.out, src: w.src.ende },
      ])
    : s.src
      ? [
          { out: s.out, src: s.src.oben },
          { out: s.out, src: s.src.mitte },
          { out: s.out, src: s.src.ende },
        ]
      : [];

/** Zahlen im Satz, „1.000“, „30“, „4,95“, mit festem Leerzeichen vor dem Euro-Zeichen. */
const zahlen = (text: string): string[] => text.replace(/\u00a0/g, " ").match(/\d[\d.,]*\d|\d/g) ?? [];

describe("Verkaufsseiten je Anbieter (LGA6)", () => {
  it("es gibt mindestens die zwei Musterseiten, jede Adresse nur einmal", () => {
    expect(anbieterSeiten.length).toBeGreaterThanOrEqual(2);
    const pfade = anbieterSeiten.map((s) => s.pfad);
    expect(new Set(pfade).size).toBe(pfade.length);
    const ids = anbieterSeiten.map((s) => `${s.art}:${s.land}:${s.id}`);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(anbieterSeiten.map((s) => [s.pfad, s] as const))("%s", (_pfad, s) => {
    it("hat eine saubere Adresse, die zum Land passt", () => {
      expect(s.pfad).toMatch(/^\/(?:(?:at|ch)\/)?[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(s.pfad.startsWith("/at/")).toBe(s.land === "at");
      expect(s.pfad.startsWith("/ch/")).toBe(s.land === "ch");
    });

    it("steht im Vergleich, mit Platz höchstens 3, außer ohne Platz", () => {
      expect(anbieterDerSeite(s), "Angebot im Vergleich").toBeDefined();
      for (const w of s.wege ?? []) expect(anbieterDerSeite(s, w.id), `Weg ${w.id}`).toBeDefined();
      if (s.ohnePlatz) return;
      const platz = platzDerSeite(s);
      expect(platz).toBeGreaterThanOrEqual(1);
      expect(platz).toBeLessThanOrEqual(3);
      expect(titelDerSeite(s)).toContain(`meine Nummer ${platz} ist.`);
    });

    it("hat drei Schritte und drei bis vier Kurzpunkte", () => {
      expect(s.schritte).toHaveLength(3);
      expect(s.kurz.length).toBeGreaterThanOrEqual(3);
      expect(s.kurz.length).toBeLessThanOrEqual(4);
      expect(s.knopf.length).toBeGreaterThan(0);
      expect(s.seoBeschreibung.length).toBeGreaterThan(0);
    });

    it("jede Zahl in einem Kurzpunkt steht in einem der genannten Werte", () => {
      const a = anbieterDerSeite(s)!;
      for (const p of s.kurz) {
        const zahlenImSatz = zahlen(p.text);
        if (zahlenImSatz.length === 0) continue;
        expect(p.schluessel.length, `Schlüssel für „${p.text}“`).toBeGreaterThan(0);
        const werte = p.schluessel.map((k) => {
          if (k.startsWith("fakten.")) return (s.fakten ?? {})[k.slice(7)] ?? "";
          return String(angezeigterWert(s, a, k) ?? "");
        });
        for (const z of zahlenImSatz) {
          expect(werte.some((w) => zahlen(w).includes(z)), `„${z}“ aus „${p.text}“ in ${p.schluessel.join(", ")}`).toBe(true);
        }
      }
    });

    it("hat einen aktiven Partnerlink oder ist ausdrücklich ohne Partner", () => {
      if (s.ohnePartner) {
        expect(s.out).toBeUndefined();
        expect(s.wege).toBeUndefined();
        return;
      }
      expect(Boolean(s.out) !== Boolean(s.wege?.length), "entweder `out` oder `wege`").toBe(true);
      for (const k of alleKnoepfe(s)) {
        const link = partnerLinks.find((p) => p.kurzname === k.out);
        expect(link, `Partnerlink ${k.out}`).toBeDefined();
        expect(link!.aktiv, `${k.out} aktiv`).toBe(true);
      }
    });

    it("hat SubIDs klein, höchstens 12 Zeichen und gültig", () => {
      const knoepfe = alleKnoepfe(s);
      if (s.ohnePartner) return;
      expect(knoepfe.length).toBeGreaterThan(0);
      for (const k of knoepfe) {
        expect(k.src).toMatch(/^[a-z0-9]{2,12}$/);
        expect(istGueltigeQuelle(k.src), k.src).toBe(true);
      }
    });

    it("hat eine Route mit noindex, steht nicht in der Sitemap", () => {
      expect(nichtIndexiert).toContain(s.pfad);
      expect(alleRouten().map((r) => r.pfad)).not.toContain(s.pfad);
      expect(bewusstDraussen.map((b) => b.pfad)).toContain(s.pfad);
      expect(weiterleitungen.map((w) => w.von)).not.toContain(s.pfad);
    });

    it("hält die Sprachregeln: keine Ausrufezeichen, keine Gedankenstriche", () => {
      const text = JSON.stringify({ ...s, pfad: undefined, domain: undefined });
      expect(text).not.toMatch(/!/);
      expect(text).not.toMatch(/[\u2013\u2014]/);
    });

    it("zeigt keine rote Ampel und keine Verneinung als Kriterium", () => {
      const gruppen = kriterienGruppen(s, anbieterDerSeite(s)!);
      expect(gruppen.length).toBeGreaterThan(0);
      for (const g of gruppen)
        for (const z of g.zeilen) {
          expect(z.wert ?? "").not.toMatch(/^(nein|nicht möglich|nicht kaufbar|nicht belegt|kein sparplan|0 von)/i);
          expect(`${z.wert ?? ""} ${z.zusatz ?? ""}`).not.toMatch(/\b\d+ von \d+\b(?<! von 5)/);
          expect(`${z.zusatz ?? ""}`).not.toMatch(/^(nein|nicht möglich)$/i);
        }
    });
  });

  it("/sparkassen-broker leitet auf /s-broker (die neue Seite), ohne noindex-Umweg, nicht in der Sitemap", () => {
    expect(weiterleitungen.find((w) => w.von === "/sparkassen-broker")?.nach).toBe("/s-broker");
    expect(anbieterSeiten.some((x) => x.pfad === "/s-broker")).toBe(true);
    expect(alleRouten().map((r) => r.pfad)).not.toContain("/sparkassen-broker");
    expect(bewusstDraussen.some((b) => b.pfad === "/sparkassen-broker")).toBe(true);
  });

  it("alle SubIDs sind über alle Seiten eindeutig und kollidieren nicht mit den festen", () => {
    const alle = anbieterSeitenQuellen();
    expect(new Set(alle).size).toBe(alle.length);
    for (const q of alle) expect((VALID_SRC as readonly string[]).includes(q), `${q} schon in VALID_SRC`).toBe(false);
  });

  it("Seite und Vergleich zählen gleich: die Anzahl stammt aus dem Vergleich", () => {
    for (const s of anbieterSeiten) expect(vergleichStand(s.art, s.land).anzahl).toBeGreaterThan(0);
  });
});
