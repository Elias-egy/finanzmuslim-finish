import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

/* SEO106, Tempo-Bau B1, Punkt 1: BeitragSeite.tsx holte nur die LinkedIn-Adresse aus blog/bausteine.tsx
   und zog damit Vergleichsdaten (brokerVergleich, girokontoVergleich, halalFinanzCheck,
   vergleichKorrekturenDaten, CheckEinstieg) in jeden Wissensbeitrag: rund +465 KB roh, +99 KB gzip.
   Dieser Test geht den Import-Baum der Vorlage statisch ab (ohne dynamische import()) und schlägt an,
   sobald einer dieser schweren Bausteine wieder in der Kette steht. */

const SRC = resolve(__dirname, "..");
const EINSTIEG = join(SRC, "components/BeitragSeite.tsx");
const ENDUNGEN = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

const datei = (basis: string): string | null => {
  for (const e of ENDUNGEN) {
    const p = basis + e;
    if (existsSync(p) && /\.(ts|tsx)$/.test(p)) return p;
  }
  return null;
};

/** Statische Importe einer Datei als aufgelöste Quelldateien. Typ-Importe und import() zählen nicht. */
const importeVon = (pfad: string): string[] => {
  const quelle = readFileSync(pfad, "utf8");
  const ziele: string[] = [];
  const re = /(?:^|\n)\s*(?:import|export)\s+(?!type\b)(?:[^"';]*?\sfrom\s*)?["']([^"']+)["']/g;
  for (const m of quelle.matchAll(re)) {
    const spec = m[1];
    let basis: string | null = null;
    if (spec.startsWith("@/")) basis = join(SRC, spec.slice(2));
    else if (spec.startsWith(".")) basis = resolve(dirname(pfad), spec);
    if (!basis) continue;
    const aufgeloest = datei(basis);
    if (aufgeloest) ziele.push(aufgeloest);
  }
  return ziele;
};

const kette = (start: string): Set<string> => {
  const gesehen = new Set<string>();
  const todo = [start];
  while (todo.length) {
    const f = todo.pop()!;
    if (gesehen.has(f)) continue;
    gesehen.add(f);
    todo.push(...importeVon(f));
  }
  return gesehen;
};

const kurz = (p: string) => p.slice(SRC.length + 1).replace(/\.(tsx?)$/, "");

describe("BeitragSeite bleibt leicht (Tempo-Bau B1)", () => {
  const quelle = readFileSync(EINSTIEG, "utf8");
  const alle = [...kette(EINSTIEG)].map(kurz);

  it("importiert nichts aus blog/bausteine", () => {
    expect(quelle).not.toMatch(/from\s+["']@\/components\/blog\/bausteine["']/);
    expect(quelle).not.toMatch(/from\s+["'][^"']*blog\/bausteine["']/);
  });

  it("die LinkedIn-Adresse kommt aus Seo.tsx und ist dieselbe wie in bausteine", () => {
    expect(quelle).toMatch(/LINKEDIN_ELIAS as LINKEDIN[^;]*from\s+["']@\/components\/Seo["']/);
    const seo = readFileSync(join(SRC, "components/Seo.tsx"), "utf8");
    const bausteine = readFileSync(join(SRC, "components/blog/bausteine.tsx"), "utf8");
    const a = /export const LINKEDIN_ELIAS = "([^"]+)"/.exec(seo)?.[1];
    const b = /export const LINKEDIN = "([^"]+)"/.exec(bausteine)?.[1];
    expect(a).toBeTruthy();
    expect(a).toBe(b);
  });

  it("die Import-Kette enthält weder bausteine noch die Vergleichsdaten noch den Check", () => {
    const verboten = [
      "components/blog/bausteine",
      "components/CheckEinstieg",
      "data/brokerVergleich",
      "data/girokontoVergleich",
      "data/halalFinanzCheck",
      "data/vergleichKorrekturenDaten",
    ];
    const getroffen = alle.filter((p) => verboten.some((v) => p === v || p.startsWith(`${v}.`)));
    expect(getroffen).toEqual([]);
    // Die Kette ist wirklich durchlaufen worden und nicht leer.
    expect(alle.length).toBeGreaterThan(5);
    expect(alle).toContain("components/Seo");
  });
});
