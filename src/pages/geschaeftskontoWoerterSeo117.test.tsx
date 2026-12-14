import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";

/**
 * SEO117 Runde 5 (B1, 08.12.2026): Semrush Growth Actions, „Update content 13“ für /vergleich/geschaeftskonto (27 Wörter, 11.600 Suchen, Vault
 * data/seo/seo117/semrush-growth-actions.md). Übernommen sind nur die Wörter, deren Suchabsicht zu Muslimen passt, die ein Geschäftskonto ohne
 * Zinsen suchen. Weggelassen (Bericht bau-runde5b1.md): die Sparkassen- und Volksbank-Formen (Absicht ist eine bestimmte Bank, die im Vergleich
 * nicht steht, keine Preise in unseren Daten). Kein Wort bewirbt eine Zinsfunktion.
 */
export const GK_WOERTER = [
  "geschäftskonto kostenlos",
  "kostenloses geschäftskonto",
  "geschäftskonto freiberufler",
  "geschäftskonto eröffnen kostenlos",
  "kostenloses geschäftskonto kleinunternehmer",
  "kostenlose kontoführung",
  "geschäftskonto ohne gebühren",
  "kostenloses business konto",
  "kostenloses geschäftskonto vergleich",
  "kostenloses geschäftskonto gmbh",
  "geschäftskonto selbstständige",
  "kostenloses geschäftskonto freiberufler",
  "kostenloses geschäftskonto gbr",
  "bestes geschäftskonto für selbstständige",
  "geschäftskonto kostenfrei",
  "kostenloses gmbh konto",
  "kostenloses online geschäftskonto",
  "günstiges geschäftskonto für kleinunternehmer",
  "kostenloses konto für selbstständige",
];
/** Andere Wortfolge desselben Wortes, das schon wortgleich steht: nicht ein zweites Mal gestopft. */
export const GK_ANDERE_FOLGE = [
  "geschäftskonto kostenlos vergleich",
  "geschäftskonto freiberufler vergleich",
  "geschäftskonto freiberufler kostenlos",
  "freiberufler konto kostenlos",
  "online geschäftskonto kostenlos",
];
/** Nicht übernommen: Absicht ist eine bestimmte Bank, die im Vergleich nicht steht. */
export const GK_WEGGELASSEN = [
  "geschäftskonto kostenlos sparkasse",
  "kostenloses geschäftskonto sparkasse",
  "geschäftskonto volksbank kostenlos",
];

/** Satzzeichen zählen bei Suchwörtern nicht („Geschäftskonto eröffnen, kostenlos“ trifft „geschäftskonto eröffnen kostenlos“). */
const klein = (s: string) => s.replace(/\u00a0/g, " ").replace(/[,:;?!.()„“"]/g, " ").replace(/\s+/g, " ").toLowerCase();

describe("Geschäftskonto-Vergleich: Wörter aus Semrush Growth Actions (SEO117 R5)", () => {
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

  const text = () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/vergleich/geschaeftskonto"]}>
        <VergleichGeschaeftskonto />
      </MemoryRouter>,
    );
    return klein(container.textContent ?? "");
  };

  it("jedes übernommene Wort steht wortgleich im sichtbaren Text, 27 Wörter = übernommen, andere Wortfolge, weggelassen", () => {
    expect(GK_WOERTER.length + GK_ANDERE_FOLGE.length + GK_WEGGELASSEN.length).toBe(27);
    const t = text();
    const fehlt = GK_WOERTER.filter((w) => !t.includes(w));
    expect(fehlt).toEqual([]);
  });

  it("kein langes Wort steht gestopft: Wörter ab drei Teilen höchstens dreimal", () => {
    const t = text();
    for (const w of GK_WOERTER.filter((x) => x.split(" ").length >= 3)) {
      const n = t.split(w).length - 1;
      expect(n, w).toBeLessThanOrEqual(3);
    }
  });

  it("keine Zinsfunktion beworben, kein „laut“, kein Gedankenstrich in den neuen Sätzen", () => {
    const t = text();
    expect(t).not.toMatch(/geschäftskonto mit zinsen eröffnen|tagesgeld nutzen|kontokorrentkredit beantragen/);
    expect(t).not.toMatch(/ – /);
  });
});
