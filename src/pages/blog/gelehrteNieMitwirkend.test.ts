import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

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

  it("wer auf „die Gelehrtenquelle“ verweist, nennt sie unten in der Quellenzeile", () => {
    for (const o of ORDNER) {
      for (const f of readdirSync(o).filter((n) => n.endsWith(".tsx") && !n.includes(".test."))) {
        const s = readFileSync(join(o, f), "utf8");
        if (/Gelehrtenquelle(?!:)/.test(s)) expect(s, f).toContain("Gelehrtenquelle: Sheikh Ibrahim Hourani.");
      }
    }
  });
});
