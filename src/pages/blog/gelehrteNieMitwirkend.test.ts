import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { BEITRAG_QUELLEN, GELEHRTER_QUELLE, quellenVon, quellenZeilen } from "@/data/beitragQuellen";

/**
 * Elias SEO110-03 (raw/2026-12-06-elias-seo110-03-hourani-nie-als-mitwirkender-hoechstens-einmal.md), SYSTEM-BEITRAG Regel 46a:
 * kein Gelehrtenname in Meta-Beschreibung, Title oder H1, damit es nie so wirkt, als habe er am Beitrag mitgewirkt.
 */
const ORDNER = ["src/pages/blog", "src/pages/wissen"];
const KOPF = /(?:export\s+)?const\s+(META|TITEL|TITLE_TAG|H1|TITLE)\s*(?::\s*string)?\s*=\s*\n?\s*(["`])([\s\S]*?)\2/g;

describe("Gelehrte nie als Mitwirkende (Regel 46a)", () => {
  it("kein Gelehrtenname in Meta, Title oder H1 einer Beitragsseite", () => {
    let geprueft = 0;
    for (const o of ORDNER) {
      for (const f of readdirSync(o).filter((n) => n.endsWith(".tsx") && !n.includes(".test."))) {
        const s = readFileSync(join(o, f), "utf8");
        for (const m of s.matchAll(KOPF)) {
          geprueft++;
          expect(m[3], `${f} ${m[1]}`).not.toMatch(/Hourani|Sheikh|Ibrahim/);
        }
      }
    }
    expect(geprueft).toBeGreaterThan(20);
  });

  it("wer auf „die Gelehrtenquelle“ verweist, nennt sie unten in der Liste Quellen (SEO115-11, ersetzt die Fußzeile „Gelehrtenquelle: Sheikh Ibrahim Hourani.“)", () => {
    let verweise = 0;
    for (const o of ORDNER) {
      for (const f of readdirSync(o).filter((n) => n.endsWith(".tsx") && !n.includes(".test."))) {
        const s = readFileSync(join(o, f), "utf8");
        expect(s, `${f}: die Fußzeile ist in die Liste Quellen umgezogen`).not.toContain("Gelehrtenquelle: Sheikh Ibrahim Hourani.");
        if (!/Gelehrtenquelle/.test(s)) continue;
        verweise++;
        const slug = s.match(/quellenVon\("([^"]+)"\)/)?.[1];
        expect(slug, `${f} hat eine Liste Quellen`).toBeTruthy();
        expect(quellenVon(slug!).some((e) => e.quelle === GELEHRTER_QUELLE), `${f} nennt den Gelehrten in den Quellen`).toBe(true);
      }
    }
    expect(verweise).toBeGreaterThan(5);
  });

  it("Quellen: der Gelehrte nur als „Sheikh Ibrahim Hourani, ilmCast“, ohne Link, Folge und Minute, nie als Autor oder Mitwirkender", () => {
    let gelehrte = 0;
    for (const [slug, eintraege] of Object.entries(BEITRAG_QUELLEN)) {
      for (const e of eintraege) {
        const text = `${e.aussage} ${e.quelle}`;
        expect(text, `${slug}: ${e.aussage}`).not.toMatch(/Folge \d+|Episode|Ep\. \d|\d\d:\d\d:\d\d|ab Minute|von Minute/);
        expect(text, `${slug}: ${e.aussage}`).not.toMatch(/Mitautor|Co-Autor|geschrieben von|mitgewirkt|Hourani.*(Autor|Mitwirkend)/);
        if (/Hourani|ilmCast|Sheikh/.test(text)) {
          gelehrte++;
          expect(e.quelle, `${slug}: ${e.aussage}`).toBe(GELEHRTER_QUELLE);
          expect(e.url, `${slug}: kein Link zum Podcast`).toBeUndefined();
          expect(e.aussage, `${slug}: der Name steht nur in der Quelle`).not.toMatch(/Hourani|ilmCast|Sheikh/);
        }
      }
    }
    expect(gelehrte).toBeGreaterThan(50);
  });

  it("Quellen: Aussagen des Gelehrten stehen gebündelt in einer Zeile, der Name höchstens dreimal je Beitrag (Schlussprüfung A, M3; memory hourani-sparsam)", () => {
    let mitGelehrtem = 0;
    for (const [slug, eintraege] of Object.entries(BEITRAG_QUELLEN)) {
      const zeilen = quellenZeilen(eintraege);
      const mitName = zeilen.filter((z) => z.quelle === GELEHRTER_QUELLE);
      if (mitName.length === 0) continue;
      mitGelehrtem++;
      expect(mitName.length, `${slug}: eine Zeile je Quelle ohne Link`).toBe(1);
      expect(mitName.reduce((n, z) => n + z.aussagen.length, 0), `${slug}: keine Aussage geht verloren`).toBe(eintraege.filter((e) => e.quelle === GELEHRTER_QUELLE).length);
      expect(mitName.length, `${slug}: Name höchstens dreimal`).toBeLessThanOrEqual(3);
    }
    expect(mitGelehrtem).toBeGreaterThan(20);
  });
});
