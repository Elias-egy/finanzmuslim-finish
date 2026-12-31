import "@/test/landDaten";
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import VergleichSteuersoftware from "./VergleichSteuersoftware";
import VergleichScreener from "./VergleichScreener";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { landVergleich } from "@/data/land";

/*
 * SEO106 (05.12.2026): die 8 deutschen Vergleiche tragen ihr Zielwort aus dem Beitragsplan (Vault
 * data/seo/quellen/semrush-2026-12/beitragsplan/beitragsplan.tsv, Gruppe 1) vorn. Kopfblatt SEO, Prüfzeilen
 * (fundament/grundlage/playbooks/seo.md): Title unter 60 Zeichen, genau eine H1, Meta 150 bis 160, Title und H1 beginnen wortgleich mit dem
 * gemessenen Hauptwort. Edelmetalle trägt seit SEO106 K-Titel (Vault beitragsplan/titel/titel.tsv) das Adresswort „edelmetalle kaufen“;
 * „halal gold kaufen“ gehört dem Blogbeitrag /blog/halal-gold-kaufen (Begründung in VergleichEdelmetalle.tsx). Krypto ohne „Halal“ vorn (die Seite nennt Krypto selbst strittig) und
 * Screening-Apps ohne Markennamen vorn (Regelbuch seo-und-blog, Nie: keine Werbung für Prüf-Apps; Zoya ist Partner): zurückgenommen, Frage an Elias.
 */
const SEITEN = [
  { pfad: "/vergleich/depot", Seite: VergleichDepot, zielwort: "halal depot", enthaelt: "depot vergleich" },
  { pfad: "/vergleich/girokonto", Seite: VergleichGirokonto, zielwort: "halal girokonto", enthaelt: "girokonto vergleich" },
  { pfad: "/vergleich/geschaeftskonto", Seite: VergleichGeschaeftskonto, zielwort: "geschäftskonto vergleich" },
  // Krypto und Screening-Apps: der Plan nannte „halal krypto“ und „zoya“; zurückgenommen (Hauptsitzung SEO106, Frage an Elias), siehe ohne.
  { pfad: "/vergleich/krypto", Seite: VergleichKrypto, zielwort: "krypto börsen vergleich", ohne: "halal" },
  { pfad: "/vergleich/edelmetalle", Seite: VergleichEdelmetalle, zielwort: "edelmetalle kaufen", ohne: "halal gold" },
  { pfad: "/vergleich/steuersoftware", Seite: VergleichSteuersoftware, zielwort: "steuersoftware vergleich", enthaelt: "steuersoftware vergleich 2026" },
  // B15 Paket 1: Zielwort „halal aktien check“ (umstellen.tsv Z. 26), seit SEO112 (Prüfer B 24) „halal check“ (880 Suchen, KD 7), weiter ohne Zoya im Titel.
  { pfad: "/vergleich/screening-apps", Seite: VergleichScreener, zielwort: "halal check", ohne: "zoya" },
  { pfad: "/vergleich/etf-sparplan", Seite: VergleichEtfSparplan, zielwort: "etf sparplan vergleich" },
];

const klein = (s: string | null | undefined) => (s ?? "").toLowerCase().replace(/-/g, " ");

describe("Vergleiche: Title, H1 und Meta beginnen mit dem Zielwort (SEO106)", () => {
  beforeAll(() => {
    const leer = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    vi.stubGlobal("ResizeObserver", leer);
    vi.stubGlobal("IntersectionObserver", leer);
    window.scrollTo = vi.fn();
  });
  afterEach(() => {
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  const zeige = (Seite: () => JSX.Element, pfad: string) =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    );
  const meta = () => document.head.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";

  for (const { pfad, Seite, zielwort, enthaelt, ohne } of SEITEN) {
    it(`${pfad}: Title unter 60 und mit „${zielwort}“ vorn, genau eine H1 mit dem Zielwort vorn, Meta 150 bis 160 mit dem Zielwort`, () => {
      const { container } = zeige(Seite, pfad);
      const h1 = container.querySelectorAll("h1");
      expect(h1.length).toBe(1);
      expect(klein(h1[0].textContent).startsWith(zielwort), h1[0].textContent ?? "").toBe(true);
      expect(document.title.length).toBeLessThan(60);
      expect(klein(document.title).startsWith(zielwort), document.title).toBe(true);
      if (enthaelt) expect(klein(document.title)).toContain(enthaelt);
      if (ohne) {
        expect(klein(document.title)).not.toContain(ohne);
        expect(klein(h1[0].textContent)).not.toContain(ohne);
      }
      const m = meta();
      expect(m.length, m).toBeGreaterThanOrEqual(150);
      expect(m.length, m).toBeLessThanOrEqual(160);
      expect(klein(m)).toContain(zielwort);
      expect(m).not.toMatch(/[–—]/);
    });
  }

  it("Österreich: Title unter 60 und Meta 150 bis 160 Zeichen, die Meta zählt die Länderliste", () => {
    for (const { pfad, Seite } of [
      { pfad: "/vergleich/krypto", Seite: VergleichKrypto },
      { pfad: "/vergleich/edelmetalle", Seite: VergleichEdelmetalle },
      { pfad: "/vergleich/etf-sparplan", Seite: VergleichEtfSparplan },
    ]) {
      const liste = landVergleich("at", pfad)!;
      zeige(Seite, `/at${pfad}`);
      expect(document.title.length, document.title).toBeLessThan(60);
      expect(document.title.endsWith("(Österreich)"), document.title).toBe(true);
      const m = meta();
      expect(m.length, m).toBeGreaterThanOrEqual(150);
      expect(m.length, m).toBeLessThanOrEqual(160);
      expect(m, m).toContain(`${liste.anbieter.length} `);
      expect(m).not.toMatch(/[–—]/);
      cleanup();
    }
  });
});
