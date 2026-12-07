import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { BEITRAG_QUELLEN, quellenZeilen } from "@/data/beitragQuellen";
import { nb, pruefeQuellenGelehrte } from "./wissenPruefung";

/**
 * SEO115-11 (Elias 07.12.2026: „Wenn ich ihn als Quelle angebe unten, diese und diese Aussage kam aus denen“; Zitate und Quellen erhöhen die Sichtbarkeit in KI-Antworten,
 * GEO-Studie Aggarwal et al. 2024): jeder veröffentlichte Beitrag unter /blog endet mit der sichtbaren H2 „Quellen“ und 3 bis 8 Zeilen „Aussage: Quelle (Stand)“ (Aussagen derselben Quelle ohne Link gebündelt: „Quelle: Aussage; Aussage“; mindestens 3 Aussagen).
 * „Veröffentlicht“ heißt: Route in App.tsx mit einer Seite aus src/pages/blog oder src/pages/wissen (keine Weiterleitung AlteAdresse).
 */
const APP = readFileSync(join(process.cwd(), "src/App.tsx"), "utf8");
const IMPORTE = new Map([...APP.matchAll(/const (\w+) = lazy\(\(\) => import\("\.\/pages\/((?:blog|wissen)\/\w+)\.tsx"\)\)/g)].map((m) => [m[1], m[2]]));
const BEITRAEGE = [...APP.matchAll(/<Route path="\/blog\/([a-z0-9-]+)" element=\{<(\w+) \/>\}/g)]
  .filter((m) => IMPORTE.has(m[2]))
  .map((m) => ({ slug: m[1], datei: IMPORTE.get(m[2])! }));

const SEITEN = import.meta.glob<{ default: ComponentType }>("/src/pages/{blog,wissen}/[A-Z]*.tsx");

describe("Quellen am Ende jedes Beitrags (SEO115-11)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
  });
  afterEach(() => {
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  it("die Liste der veröffentlichten Beiträge ist vollständig (34 Seiten, jede hat Quellen in den Daten)", () => {
    expect(BEITRAEGE.length).toBeGreaterThanOrEqual(34);
    expect(new Set(BEITRAEGE.map((b) => b.slug)).size).toBe(BEITRAEGE.length);
    for (const b of BEITRAEGE) expect(Object.keys(BEITRAG_QUELLEN), b.slug).toContain(b.slug);
  });

  it.each(BEITRAEGE.map((b) => [b.slug, b.datei]))(
    "/blog/%s: H2 „Quellen“ zuletzt, 3 bis 8 Zeilen oder mindestens 3 Aussagen, normale Schrift, Links nur zu öffentlichen Dokumenten, Gelehrte nur mit Name und Werk, citation im Schema",
    async (slug, datei) => {
      const laden = SEITEN[`/src/pages/${datei}.tsx`];
      expect(laden, `Seite ${datei}`).toBeDefined();
      const Seite = (await laden()).default;
      const c = render(
        <MemoryRouter initialEntries={[`/blog/${slug}`]}>
          <Seite />
        </MemoryRouter>,
      ).container;

      // Überschrift: genau eine H2 „Quellen“, die letzte H2 des Beitragstextes
      const h2 = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((h) => nb(h.textContent));
      expect(h2.filter((t) => t === "Quellen")).toHaveLength(1);
      expect(h2[h2.length - 1]).toBe("Quellen");

      // Zeilen
      const abschnitt = c.querySelector('[data-vorlage="quellen"]')!;
      expect(abschnitt).not.toBeNull();
      expect(abschnitt.querySelector("h2")!.textContent).toBe("Quellen");
      const zeilen = [...abschnitt.querySelectorAll("li")];
      const aussagen = BEITRAG_QUELLEN[slug].length;
      expect(zeilen.length, "Zeilen in Quellen").toBeLessThanOrEqual(8);
      expect(zeilen.length >= 3 || aussagen >= 3, "3 bis 8 Zeilen oder mindestens 3 Aussagen").toBe(true);
      expect(zeilen.length).toBe(quellenZeilen(BEITRAG_QUELLEN[slug]).length);
      // Name des Gelehrten je Beitrag höchstens dreimal (Schlussprüfung A, M3), in der Liste nur einmal je Quelle
      expect(((abschnitt.textContent ?? "").match(/Hourani/g) ?? []).length, "Hourani in der Liste").toBeLessThanOrEqual(1);
      expect(((c.textContent ?? "").match(/Hourani/g) ?? []).length, "Hourani auf der Seite").toBeLessThanOrEqual(3);
      for (const z of zeilen) {
        const t = nb(z.textContent);
        expect(t, t).toMatch(/^[^:]+: \S.*[^:]$/);
        expect(t, t).not.toMatch(/[–—]|laut Anbieter|Bankkonto|\bBeleg|belegt|bestätigt/);
      }

      // normale Schrift und Farbe wie der Beitragstext, kein Kleingedrucktes, kein Grau
      expect(abschnitt.innerHTML).not.toMatch(/text-muted-foreground|text-\[1[0-6]px\]|text-xs|text-sm|opacity-/);
      expect(abschnitt.querySelector("div")!.className).toMatch(/text-\[18px\]/);

      // Links: nur https, neuer Tab, nur zu öffentlichen Dokumenten (nie zu eigenen Seiten, nie zum Podcast)
      const links = [...abschnitt.querySelectorAll("a")];
      for (const a of links) {
        expect(a.getAttribute("href")!, nb(a.textContent)).toMatch(/^https:\/\/(?!(www\.)?finanzmuslim\.com)/);
        expect(a.getAttribute("target")).toBe("_blank");
        expect(a.getAttribute("rel")).toContain("noopener");
      }
      expect(links.map((a) => a.getAttribute("href")).join(" ")).not.toMatch(/ilmcast|podcast|spotify|youtube/i);

      // Gelehrte nur als Quelle: Name und Werk, ohne Folge, Minute, Link
      if (/Hourani/.test(abschnitt.textContent ?? "")) pruefeQuellenGelehrte(c);

      // Schema: citation trägt genau die öffentlichen Adressen, Elias bleibt der Autor, niemand sonst Autor oder Mitwirkender
      const graph = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      }) as Array<Record<string, unknown>>;
      // Entwurf mit noindex (Seo gibt dort kein JSON-LD aus): die Liste und der Abschnitt gelten trotzdem, das Schema gibt es erst mit dem Livegang
      if (graph.length === 0) {
        expect(slug).toBe("trade-republic-depotuebertrag");
        return;
      }
      const beitrag = graph.find((g) => g["@type"] === "BlogPosting") as { author: { "@id": string }; citation?: { url: string; name: string }[] } & Record<string, unknown>;
      expect(beitrag.author["@id"]).toMatch(/#elias$/);
      for (const k of ["contributor", "editor", "reviewedBy", "translator"]) expect(beitrag[k], k).toBeUndefined();
      const urls = [...new Set(BEITRAG_QUELLEN[slug].flatMap((e) => (e.url ? [e.url] : [])))];
      if (urls.length > 0) expect((beitrag.citation ?? []).map((z) => z.url)).toEqual(urls);
      else expect(beitrag.citation).toBeUndefined();
      expect(JSON.stringify(beitrag.citation ?? [])).not.toMatch(/Hourani|ilmCast/);
    },
    20000,
  );
});
