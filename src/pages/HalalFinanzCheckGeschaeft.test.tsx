import { act, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";
import GeschaeftskontoCheck from "@/pages/GeschaeftskontoCheck";

/**
 * VG23-09 (Elias 03.12.2026: „die Kennung muss wissen, wenn die Leute aus dem Geschäftskonto-Blog kommen oder aus dem Freebie“):
 * Der allgemeine Check (/check) schickt Geschäftskonto-Herkunft gleich in die Geschäftskonto-Runde, alle anderen Herkünfte bleiben im Check.
 */
const Ort = () => <output data-testid="ort">{useLocation().pathname + useLocation().search}</output>;

const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <Routes>
          <Route path="/check" element={<HalalFinanzCheck />} />
          <Route path="/check/geschaeftskonto" element={<GeschaeftskontoCheck />} />
        </Routes>
        <Ort />
      </MemoryRouter>
    </HelmetProvider>,
  );

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("Geschäftskonto-Herkunft im allgemeinen Check", () => {
  it.each([
    ["/check?quelle=business", "/check/geschaeftskonto?quelle=business"],
    ["/check?quelle=geschaeftskonto-blog", "/check/geschaeftskonto?quelle=blog"],
    ["/check?quelle=geschaeftskonto-freebie", "/check/geschaeftskonto?quelle=freebie"],
    ["/check?art=geschaeftskonto&quelle=blog", "/check/geschaeftskonto?quelle=blog"],
    ["/check?art=geschaeftskonto", "/check/geschaeftskonto?quelle=business"],
  ])("%s startet auf der Geschäftskonto-Runde (%s)", async (von, nach) => {
    zeige(von);
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    expect(screen.getByTestId("ort").textContent).toBe(nach);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Was für ein Geschäft hast du?");
  });

  it("alle anderen Herkünfte bleiben im allgemeinen Check, ohne Geschäftskonto", () => {
    for (const von of ["/check?quelle=kopf", "/check?art=depot&quelle=aktienliste", "/check?art=konto", "/check?quelle=blog"]) {
      const { container, unmount } = zeige(von);
      expect(screen.getByTestId("ort").textContent, von).toBe(von);
      expect(container.textContent, von).not.toMatch(/Geschäftskonto/);
      unmount();
    }
  });
});
