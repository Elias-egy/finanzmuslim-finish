import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { DETAIL_SLUGS, DETAIL_SRC, kontoDetail, type DetailSlug } from "./kontoDetail";
import { KONTO_LEAD } from "./kontoLeadMagnets";
import { optinAdressen, optinFreebie } from "./optin";
import { istGueltigeQuelle } from "@/lib/attribution";
import { NORIS_PLUS } from "./norisbankNummerEins";

const slugs = Object.keys(DETAIL_SLUGS) as DetailSlug[];

/** YT13 (06.12.2026): Detailseiten und Lead Magnets für die zwei YouTube-Videos der Agentur ScaleRetain. */
describe("Detailseiten der Girokonten", () => {
  it("jedes Konto steht im Girokonto-Vergleich, Platz und Zahl der Konten kommen von dort", () => {
    for (const s of slugs) {
      const d = kontoDetail(s);
      expect(girokontoAnzeige.some((a) => a.id === d.id), s).toBe(true);
      expect(d.von).toBe(girokontoAnzeige.length);
      expect(d.platz).toBeGreaterThanOrEqual(1);
      expect(d.platz).toBeLessThanOrEqual(d.von);
      expect(d.note).toMatch(/^(Sehr gut|Gut|Befriedigend|Ausreichend|Mangelhaft) \(\d,\d\)$/);
    }
  });

  it("die Top 3 und Trade Republic liegen vorn, die Plätze stimmen mit dem Vergleich überein", () => {
    expect(kontoDetail("bbbank").platz).toBe(2);
    expect(kontoDetail("consorsbank").platz).toBe(3);
    expect(kontoDetail("trade-republic").platz).toBe(4);
  });

  it("ein Knopf mit Partnerlink nur dort, wo der Vergleich einen hat (KT Bank und Trade Republic haben keinen)", () => {
    expect(kontoDetail("kt-bank").link).toBeNull();
    expect(kontoDetail("trade-republic").link).toBeNull();
    expect(kontoDetail("consorsbank").link).toBe("/out/consorsbank-girokonto");
    expect(kontoDetail("bbbank").link).toBe("/out/bbbank-bettersmart");
  });

  it("alle Zählkennungen der Knöpfe sind gültig und höchstens zwölf Zeichen lang", () => {
    for (const k of Object.values(DETAIL_SRC)) for (const v of Object.values(k)) {
      expect(istGueltigeQuelle(v), v).toBe(true);
      expect(v.length).toBeLessThanOrEqual(12);
    }
    for (const v of ["ggnoris", "ggbb", "ggcons"]) expect(istGueltigeQuelle(v), v).toBe(true);
  });

  it("die KT Bank zeigt, woran sie Punkte verliert, mit Zahl und Grund aus den Vergleichswerten", () => {
    const d = kontoDetail("kt-bank");
    expect(d.verluste.length).toBeGreaterThan(2);
    const titel = d.verluste.map((v) => v.titel);
    expect(titel).toContain("Apple Pay und Google Pay");
    expect(titel).toContain("Bargeld einzahlen");
    for (const v of d.verluste) {
      expect(v.punkte).toBeLessThan(v.max);
      expect(v.grund.length, v.titel).toBeGreaterThan(5);
    }
    expect(d.kostenPunkte).toBeLessThan(d.kostenMax);
  });

  it("Prämien nur mit Betrag, Bedingung und Beleg aus deals.ts", () => {
    expect(kontoDetail("bbbank").praemie?.betrag).toBe(50);
    expect(kontoDetail("consorsbank").praemie?.betrag).toBe(200);
    expect(kontoDetail("kt-bank").praemie).toBeNull();
    for (const s of slugs) {
      const p = kontoDetail(s).praemie;
      if (p) {
        expect(p.url).toMatch(/^https:\/\//);
        expect(p.stand).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
        expect(p.bedingungen.length).toBeGreaterThan(20);
      }
    }
  });

  it("kein Gedankenstrich und kein „Bankkonto“ in den erzeugten Texten (GK1)", () => {
    for (const s of slugs) {
      const d = kontoDetail(s);
      const texte = [...d.kurz, ...d.gruppen.flatMap((g) => [g.titel, ...g.zeilen.flatMap((z) => [z.titel, z.zusatz ?? ""])]), ...d.verluste.map((v) => v.grund)];
      for (const t of texte) {
        expect(t, t).not.toMatch(/[—–]/);
        expect(t, t).not.toMatch(/Bankkonto/);
      }
    }
  });
});

describe("Norisbank: Top-Girokonto und Girokonto Plus getrennt", () => {
  it("das Girokonto Plus steht im Vergleich ganz hinten mit dem Beleg zu den Zinsen", () => {
    expect(NORIS_PLUS.vorhanden).toBe(true);
    expect(NORIS_PLUS.belegUrl).toMatch(/^https:\/\/www\.norisbank\.de\//);
    expect(NORIS_PLUS.belegStand).toMatch(/^\d{2}\.\d{2}\.\d{4}$/);
    expect(NORIS_PLUS.belegHinweis).toContain("0,05");
  });
});

describe("Lead Magnets Girokonto Guide und Halal Girokonto Check", () => {
  it("Namen stimmen genau, Anmeldeseiten sind eigene Freebies ohne /gratis-Seite", () => {
    expect(optinFreebie("girokonto-guide")?.name).toBe("Girokonto Guide");
    expect(optinFreebie("girokonto-check")?.name).toBe("Halal Girokonto Check");
    const a = optinAdressen();
    expect(a).toContain("/danke/girokonto-guide");
    expect(a).toContain("/danke/girokonto-check");
    expect(a).not.toContain("/gratis/girokonto-guide");
    expect(a).not.toContain("/gratis/girokonto-check");
    for (const f of ["girokonto-guide", "girokonto-check"]) {
      const fr = optinFreebie(f)!;
      expect(fr.direkt).toBe(true);
      expect(fr.schluessel).toBeUndefined();
      expect(fr.seite).toBe(`/${f}`);
      expect(fr.nutzen).not.toMatch(/[—–]/);
      expect(`${fr.name} ${fr.nutzen} ${fr.frage}`).not.toMatch(/Bankkonto/);
    }
  });

  it("die PDFs liegen im Ordner guides, der Name steht in der Datei", () => {
    for (const m of Object.values(KONTO_LEAD)) {
      expect(existsSync(`public${m.pdf}`), m.pdf).toBe(true);
      expect(m.pdfZeile).toContain(`${m.seiten} Seiten`);
    }
  });
});
