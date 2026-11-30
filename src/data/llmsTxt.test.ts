import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { alleRouten, nichtIndexiert, weiterleitungen } from "./routen";

/**
 * public/llms.txt darf nur Adressen nennen, die als indexierbare Seite ausgeliefert werden (SEO92).
 *
 * Anlass: Die Datei verlinkte /blog/auto-kaufen-ohne-zinsen, die zur Weiterleitung wurde, und zwei Beiträge, die live
 * noch 404 gaben. Ein KI-Crawler, der der Datei folgt, landet dann auf einer Weiterleitung, einer noindex-Seite oder
 * im Nichts. Geprüft wird gegen dieselbe Quelle wie Sitemap und Prerendering (routen.ts): Jede Adresse muss in
 * alleRouten() stehen (also in der Sitemap), darf nicht in nichtIndexiert und nicht in den Weiterleitungen stehen.
 * Ausnahme sind echte Dateien aus public/ (das Halal-Investment-OS unter /investment-os/), die ohne Route ausgeliefert werden.
 */
const WURZEL = path.resolve(__dirname, "../..");
const text = readFileSync(path.join(WURZEL, "public/llms.txt"), "utf8");

/** Adresse ohne Host, Abfrage, Anker und Schrägstrich am Ende. */
const normal = (roh: string) => {
  const ohneHost = roh.replace(/^https?:\/\/(www\.)?finanzmuslim\.com/, "");
  const pfad = ohneHost.split(/[?#]/)[0].replace(/\/+$/, "");
  return pfad === "" ? "/" : pfad;
};

const adressen = [...text.matchAll(/\]\(([^)\s]+)\)/g)]
  .map((m) => m[1])
  .filter((a) => a.startsWith("/") || /^https?:\/\/(www\.)?finanzmuslim\.com/.test(a))
  .map(normal);

const sitemap = new Set(alleRouten().map((r) => r.pfad));
const sperrseiten = new Set(nichtIndexiert);
const umzuege = new Map(weiterleitungen.map((w) => [w.von, w.nach]));
const alsDatei = (pfad: string) =>
  pfad !== "/" && [`public${pfad}/index.html`, `public${pfad}.html`].some((d) => existsSync(path.join(WURZEL, d)));

describe("public/llms.txt", () => {
  it("nennt Adressen", () => {
    expect(adressen.length).toBeGreaterThan(30);
  });

  it("verlinkt keine Weiterleitung", () => {
    const treffer = adressen.filter((a) => umzuege.has(a)).map((a) => `${a} leitet auf ${umzuege.get(a)}`);
    expect(treffer).toEqual([]);
  });

  it("verlinkt keine Seite mit noindex", () => {
    expect(adressen.filter((a) => sperrseiten.has(a))).toEqual([]);
  });

  it("verlinkt nur Seiten, die in der Sitemap stehen (oder echte Dateien in public/)", () => {
    const fehlt = adressen.filter((a) => !sitemap.has(a) && !alsDatei(a));
    expect(fehlt).toEqual([]);
  });

  it("nennt keine Adresse doppelt", () => {
    const doppelt = adressen.filter((a, i) => adressen.indexOf(a) !== i);
    expect(doppelt).toEqual([]);
  });
});
