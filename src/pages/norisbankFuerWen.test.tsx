import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeAll, describe, expect, it } from "vitest";
import InvestmentStart from "./InvestmentStart";
import NorisbankNummerEins from "./NorisbankNummerEins";
import IslamischeBankDeutschland from "./blog/IslamischeBankDeutschland";
import NorisbankErfahrungen from "./blog/NorisbankErfahrungen";
import GirokontoBonus from "./vorlagen/GirokontoBonus";
import * as unterschiede from "@/data/produktUnterschiede";

/**
 * LGB9 (29.12.2026): Die norisbank nimmt nur nicht selbstständige Privatpersonen (norisbank.de, Häufige Fragen zum Konto, „Kann ich als
 * Selbstständiger das Top-Girokonto nutzen?“ „Leider nein.“). Wer das Konto empfiehlt, sagt es dazu und zeigt Selbstständigen ihren Weg.
 */
beforeAll(() => {
  for (const n of ["ResizeObserver", "IntersectionObserver"]) {
    if (!(n in globalThis)) (globalThis as Record<string, unknown>)[n] = class { observe() {} unobserve() {} disconnect() {} };
  }
});

const zeige = (pfad: string, muster: string, seite: ReactElement) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[pfad]}>
        <Routes>
          <Route path={muster} element={seite} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  ).container;

const EMPFEHLUNGEN: [string, string, ReactElement][] = [
  ["/norisbank", "/norisbank", <NorisbankNummerEins key="n" />],
  ["/vorlagen/girokonto-bonus", "/vorlagen/girokonto-bonus", <GirokontoBonus key="b" />],
  ["/dein-investmentstart/norisbank", "/dein-investmentstart/:partner", <InvestmentStart key="i" />],
];

describe("norisbank: für wen das Konto ist (LGB9)", () => {
  it.each(EMPFEHLUNGEN)("%s sagt, wer das Konto bekommt, was man bereithält, und verweist Selbstständige auf den Geschäftskonto-Vergleich", (pfad, muster, seite) => {
    const c = zeige(pfad, muster, seite);
    const e = c.querySelectorAll("[data-noris-eignung]");
    expect(e).toHaveLength(1);
    expect(e[0].textContent).toMatch(/Privatpersonen, die nicht selbstständig sind/);
    expect(e[0].textContent).toMatch(/Personalausweis oder Reisepass/);
    expect(e[0].textContent).toMatch(/Meldeadresse in Deutschland/);
    expect(e[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/geschaeftskonto");
    // Wer hier tippt, sagt etwas über seinen Beruf: nicht mitzählen.
    expect(e[0].classList.contains("ph-no-capture")).toBe(true);
  });

  it("/norisbank: der Hinweis steht nach dem ersten Knopf, damit der im ersten Bildschirm bleibt", () => {
    const c = zeige(...EMPFEHLUNGEN[0]);
    const knopf = c.querySelector("[data-noris-knopf='oben']")!;
    expect(knopf.compareDocumentPosition(c.querySelector("[data-noris-eignung]")!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("die Beiträge behaupten nicht, das Konto passe zu jedem, und nennen die Grenze", () => {
    const bank = zeige("/b", "/b", <IslamischeBankDeutschland />).textContent!;
    expect(bank).not.toMatch(/passt also zu jedem/);
    expect(bank).toMatch(/Selbstständige nimmt die Bank nicht/);
    const erf = zeige("/e", "/e", <NorisbankErfahrungen />).textContent!;
    expect(erf).toMatch(/selbstständig/i);
    expect(erf).toMatch(/Personalausweis oder Reisepass/);
  });

  it("beide Konten der norisbank tragen die Grenze in den Produktdetails", () => {
    expect((JSON.stringify(unterschiede).match(/Für Privatpersonen, die nicht selbstständig sind/g) ?? []).length).toBeGreaterThanOrEqual(2);
  });
});
