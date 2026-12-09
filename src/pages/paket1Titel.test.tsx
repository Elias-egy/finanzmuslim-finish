import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import AutoKaufenOhneZinsen from "./wissen/AutoKaufenOhneZinsen";
import Maysir from "./wissen/Maysir";
import ZinsenImIslam from "./wissen/ZinsenImIslam";
import TradingForexCfd from "./wissen/TradingForexCfd";
import HalalKreditOhneZinsen from "./wissen/HalalKreditOhneZinsen";
import VergleichScreener from "./VergleichScreener";

/*
 * Paket 1 des Top-Level-Plans v2 (Vault data/seo/quellen/semrush-2026-12/stufe2/top-level-plan-v2.md, Abschnitt 9), Zeilen B7, B11, B13,
 * B14, B15, B17: Title und H1 beginnen wortgleich mit dem gemessenen Hauptwort, Title höchstens 60 Zeichen, genau eine H1, die gemessenen
 * Nebenwörter stehen als H2, Fragen enden mit „?“, kein eigenes Urteil „halal Wege“ oder „so geht es halal“ in Title, H1, H2 (P1 M3).
 */
const SEITEN = [
  {
    pfad: "/blog/auto-kaufen-ohne-zinsen",
    Seite: AutoKaufenOhneZinsen,
    title: "Auto kaufen ohne Zinsen halal? Halal Auto finanzieren 2026", // SEO117 R4 (Funnel-Landkarte Rang 20)
    h1: "Auto kaufen ohne Zinsen halal? Der komplette Guide 2026",
    h2: ["Auto kaufen ohne Zinsen halal: welche Möglichkeiten gibt es?", "Wie kann ich ein Auto ohne Zinsen finanzieren?", "Gibt es in Deutschland eine halal Autofinanzierung?"],
  },
  {
    pfad: "/blog/maysir",
    Seite: Maysir,
    title: "Sportwetten haram? Maysir: was als Glücksspiel gilt",
    h1: "Sportwetten haram? Was Maysir ist und was im Islam als Glücksspiel gilt",
    h2: [],
  },
  {
    pfad: "/blog/zinsen-im-islam",
    Seite: ZinsenImIslam,
    title: "Zinsen im Islam: Was ist Riba und warum sind Zinsen haram?",
    h1: "Zinsen im Islam 2026: Was ist Riba und warum sind Zinsen haram?",
    h2: ["Was ist Riba?", "Warum sind Zinsen haram?"],
  },
  {
    pfad: "/blog/ist-trading-haram", // SEO118 R10: Adresse wortgleich mit dem Hauptwort, Title und H1 unverändert
    Seite: TradingForexCfd,
    title: "Ist Trading haram? Daytrading, Forex und CFDs im Islam",
    h1: "Ist Trading haram? Daytrading, Forex und CFDs",
    h2: [],
  },
  { pfad: "/blog/halal-kredit", Seite: HalalKreditOhneZinsen, title: null, h1: null, h2: ["Wie funktioniert ein Kredit ohne Zinsen?"] },
  // SEO117 R2 P6 (Prüfung R2): Title beginnt mit dem Zielwort „halal check“ (vergleichTitelZielwort), dann „Aktien prüfen“, die H1 bleibt „Halal Check für Aktien“ (Title gleich H1 war Semrush-Warnung).
  { pfad: "/vergleich/screening-apps", Seite: VergleichScreener, title: "Halal Check: Aktien prüfen mit vier Apps im Vergleich", h1: "Halal Check für Aktien: vier Apps im Vergleich", h2: [], titelGetrennt: true },
];

describe("Paket 1: Titel und Zwischentitel nach den gemessenen Wörtern", () => {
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

  for (const { pfad, Seite, title, h1, h2, titelGetrennt } of SEITEN) {
    it(`${pfad}: Title, H1 und H2`, () => {
      const c = render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      ).container;
      expect(c.querySelectorAll("h1").length).toBe(1);
      if (title) {
        expect(document.title).toBe(title);
        expect(document.title.length).toBeLessThanOrEqual(60);
      }
      if (h1) expect(c.querySelector("h1")!.textContent).toBe(h1);
      if (title && h1 && titelGetrennt) expect(document.title).not.toBe(h1);
      if (title && h1 && !titelGetrennt) {
        // Title und H1 beginnen mit demselben Hauptwort (alles vor dem ersten Satzzeichen)
        const wort = (s: string) => s.split(/[?:]/)[0].replace(/ 2026$/, "");
        expect(wort(document.title)).toBe(wort(h1));
      }
      const h2Texte = [...c.querySelectorAll("h2")].map((h) => (h.textContent ?? "").trim());
      for (const t of h2) expect(h2Texte, t).toContain(t);
      for (const t of [document.title, c.querySelector("h1")!.textContent ?? "", ...h2Texte]) {
        expect(t).not.toMatch(/halal Wege|so geht es halal|einfach erklärt/i);
      }
    });
  }

  it("B7: keine Seite verlinkt die zurückgenommene Adresse /blog/auto-kaufen-ohne-zinsen-halal", () => {
    for (const { pfad, Seite } of SEITEN) {
      const c = render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      ).container;
      expect(c.querySelector('a[href="/blog/auto-kaufen-ohne-zinsen-halal"]'), pfad).toBeNull();
      cleanup();
    }
  });
});
