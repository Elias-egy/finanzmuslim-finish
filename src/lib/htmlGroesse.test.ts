import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
// Reines Node-Modul, das der Build (scripts/prerender-pruefen.mjs) genauso lädt.
import {
  GRENZE_FEHLER,
  GRENZE_WARNUNG,
  groessenBewerten,
  groessenMelden,
  htmlGroessen,
} from "../../scripts/html-groesse.mjs";

/* SEO106, Tempo-Bau B1, Punkt 3: Googlebot liest von jeder HTML-Datei nur die ersten 2 MB (ungepackt).
   Der Wächter wird ab 1,5 MB gelb (Warnung) und ab 1,8 MB rot (Bau bricht ab). Der Prerender-Bau braucht
   Headless-Chrome, deshalb prüft dieser Test die Logik an künstlichen Dateien. */

const ordner = mkdtempSync(join(tmpdir(), "fm-html-groesse-"));
afterAll(() => rmSync(ordner, { recursive: true, force: true }));

const lege = (rel: string, bytes: number) => {
  const pfad = join(ordner, rel);
  mkdirSync(join(pfad, ".."), { recursive: true });
  writeFileSync(pfad, "x".repeat(bytes));
};

describe("Grenzen", () => {
  it("1,5 MB warnt, 1,8 MB bricht ab, beides in ungepackten Bytes und unter Googles 2 MB", () => {
    expect(GRENZE_WARNUNG).toBe(1_500_000);
    expect(GRENZE_FEHLER).toBe(1_800_000);
    expect(GRENZE_FEHLER).toBeLessThan(2 * 1024 * 1024);
  });
});

describe("groessenBewerten", () => {
  const liste = [
    { datei: "/riesig.html", bytes: 1_900_000 },
    { datei: "/grenze.html", bytes: 1_800_000 },
    { datei: "/gelb.html", bytes: 1_600_000 },
    { datei: "/knapp.html", bytes: 1_500_000 },
    { datei: "/klein.html", bytes: 1_499_999 },
  ];

  it("Fehler nur über 1,8 MB, Warnung von 1,5 bis einschließlich 1,8 MB, darunter nichts", () => {
    const { fehler, warnungen } = groessenBewerten(liste);
    expect(fehler.map((e: { datei: string }) => e.datei)).toEqual(["/riesig.html"]);
    expect(warnungen.map((e: { datei: string }) => e.datei)).toEqual(["/grenze.html", "/gelb.html", "/knapp.html"]);
  });

  it("die Grenzen lassen sich für einen Probelauf senken", () => {
    const { fehler } = groessenBewerten(liste, { warnung: 1_000, fehler: 1_550_000 });
    expect(fehler).toHaveLength(3);
  });
});

describe("htmlGroessen und groessenMelden an künstlichen Dateien", () => {
  it("findet alle .html unter dist, auch in Unterordnern, größte zuerst, und ignoriert andere Dateien", () => {
    lege("index.html", 1_000);
    lege("vergleich/depot.html", 1_600_000);
    lege("blog/halal-etf/index.html", 2_000);
    lege("assets/riesig.js", 5_000_000);
    const liste = htmlGroessen(ordner);
    expect(liste.map((e: { datei: string }) => e.datei)).toEqual(["/vergleich/depot.html", "/blog/halal-etf/index.html", "/index.html"]);
    expect(liste[0].bytes).toBe(1_600_000);
  });

  it("1,6 MB: Warnung, Prüfung bleibt bestanden", () => {
    const zeilen: string[] = [];
    const ok = groessenMelden(htmlGroessen(ordner), undefined, (z: string) => zeilen.push(z));
    expect(ok).toBe(true);
    const text = zeilen.join("\n");
    expect(text).toContain("WARNUNG");
    expect(text).toContain("/vergleich/depot.html");
    expect(text).not.toContain("ZU GROSS");
  });

  it("1,9 MB: Prüfung schlägt an und nennt Adresse und Größe", () => {
    lege("vergleich/girokonto.html", 1_900_000);
    const zeilen: string[] = [];
    const ok = groessenMelden(htmlGroessen(ordner), undefined, (z: string) => zeilen.push(z));
    expect(ok).toBe(false);
    const text = zeilen.join("\n");
    expect(text).toContain("ZU GROSS");
    expect(text).toMatch(/\/vergleich\/girokonto\.html\s+1,90 MB/);
  });
});

describe("Verdrahtung im Bau (Auslieferung)", () => {
  const wurzel = resolve(__dirname, "../..");
  const lies = (rel: string) => readFileSync(join(wurzel, rel), "utf8");

  it("prerender-pruefen.mjs (npm run seo:pruefen, läuft in der Auslieferung nach dem Bau) ruft den Wächter auf und macht ihn zur Bedingung", () => {
    const quelle = lies("scripts/prerender-pruefen.mjs");
    expect(quelle).toContain('from "./html-groesse.mjs"');
    expect(quelle).toMatch(/const groessenOk = groessenMelden\(htmlGroessen\(DIST\)\)/);
    expect(quelle).toMatch(/const alleOk = [^;]*&& groessenOk;/);
    expect(lies(".github/workflows/auslieferung.yml")).toContain("npm run seo:pruefen");
  });

  it("die Auslieferung holt die volle git-Geschichte, sonst stimmt lastmod der Sitemap nicht (Punkt 2)", () => {
    const yml = lies(".github/workflows/auslieferung.yml");
    expect(yml).toMatch(/uses: actions\/checkout@v4\s+with:\s+ref: [^\n]+\s+fetch-depth: 0/);
  });
});
