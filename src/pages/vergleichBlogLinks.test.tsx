import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { beitragPfad, wissenBeitraege } from "@/data/wissenBeitraege";

/**
 * SEO107 (06.12.2026, 05-system.md Regel 26 und 27): Jeder Vergleich verlinkt unter „Mehr dazu im Blog“ die zwei bis drei wichtigsten Beiträge seines
 * Bündels, der Linktext ist der Titel der Zielseite aus dem Beitragsregister (Regelbuch seo-und-blog: „Titel und Link nie mit abweichendem Namen“).
 * Die Links stehen nicht im Absatz unter dem Untertitel (Elias 02.12.2026, VG22-04: „keine blauen Links darin, kein Hinweis auf Blogbeiträge“).
 */
const SEITEN = [
  { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/vergleich/girokonto", ziele: ["/blog/girokonto-ohne-zinsen", "/blog/islamische-bank-deutschland", "/blog/kt-bank-erfahrungen", "/blog/norisbank-erfahrungen"] },
  { name: "Depot", Seite: VergleichDepot, pfad: "/vergleich/depot", ziele: ["/blog/halal-investieren", "/blog/halal-etf", "/blog/trade-republic-halal", "/blog/traders-place-erfahrungen", "/blog/halal-aktien"] },
  { name: "Geschäftskonto", Seite: VergleichGeschaeftskonto, pfad: "/vergleich/geschaeftskonto", ziele: ["/blog/islamische-bank-deutschland", "/blog/kt-bank-erfahrungen"] },
  { name: "Edelmetalle", Seite: VergleichEdelmetalle, pfad: "/vergleich/edelmetalle", ziele: ["/blog/halal-gold-kaufen", "/blog/goldsparplan", "/blog/nisab"] },
  { name: "ETF-Sparplan", Seite: VergleichEtfSparplan, pfad: "/vergleich/etf-sparplan", ziele: ["/blog/halal-etf", "/blog/halal-investieren"] },
];

const glatt = (s: string | null | undefined) => (s ?? "").replace(/\s+/g, " ").trim();

describe("Vergleiche: die wichtigsten Beiträge des Bündels, Linktext gleich Titel der Zielseite", () => {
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
    cleanup();
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
  });

  for (const { name, Seite, pfad, ziele } of SEITEN) {
    it(`${name}: ${ziele.length} Beiträge unter „Mehr dazu im Blog“, Name gleich Registertitel, nicht im ersten Absatz`, () => {
      const { container } = render(
        <MemoryRouter initialEntries={[pfad]}>
          <Seite />
        </MemoryRouter>,
      );
      const kasten = container.querySelector("#weiterlesen-blog")?.closest("aside");
      expect(kasten, "Kasten Mehr dazu im Blog").not.toBeNull();
      for (const ziel of ziele) {
        const eintrag = wissenBeitraege.find((b) => beitragPfad(b) === ziel);
        expect(eintrag, `${ziel} steht im Register`).toBeDefined();
        const a = kasten!.querySelector(`a[href="${ziel}"]`);
        expect(a, `${pfad} verlinkt ${ziel}`).not.toBeNull();
        expect(glatt(a!.querySelector("span")?.textContent), ziel).toBe(glatt(eintrag!.name));
      }
      // Kein Link und kein Hinweis auf Blogbeiträge im Absatz unter dem Untertitel (Einleitung).
      const h1 = container.querySelector("h1")!;
      const einleitung = [...container.querySelectorAll("p")].find(
        (p) => h1.compareDocumentPosition(p) & Node.DOCUMENT_POSITION_FOLLOWING && /Ich habe/.test(p.textContent ?? ""),
      );
      expect(einleitung, "Einleitung").toBeDefined();
      expect(einleitung!.querySelector("a")).toBeNull();
    });
  }

  it("Geschäftskonto: die Frage zu Kontist und Qonto steht im FAQ-Schema, Antwort aus den Daten mit „laut Anbieter“, höchstens 10 Fragen (SEO107, L05)", () => {
    render(
      <MemoryRouter initialEntries={["/vergleich/geschaeftskonto"]}>
        <VergleichGeschaeftskonto />
      </MemoryRouter>,
    );
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => JSON.parse(s.textContent ?? "[]"))
      .find((k) => k["@type"] === "FAQPage");
    const fragen = faq.mainEntity as { name: string; acceptedAnswer: { text: string } }[];
    expect(fragen.length).toBeLessThanOrEqual(10);
    const k = fragen.find((f) => /Kontist/.test(f.name) && /Qonto/.test(f.name));
    expect(k, "Frage zu Kontist und Qonto").toBeDefined();
    expect(k!.acceptedAnswer.text).toMatch(/Tarife von Kontist/);
    expect(k!.acceptedAnswer.text).toContain("laut Anbieter");
    expect(k!.acceptedAnswer.text).not.toMatch(/\bbeste[nrs]?\b|[–—]/i);
  });
});
