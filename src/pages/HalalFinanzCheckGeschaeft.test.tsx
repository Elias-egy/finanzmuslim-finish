import { act, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";

/** Diese Datei prüft die Fassung mit allen Schaltern aus (src/config/checkAusbau.ts), auf die sich jederzeit zurückschalten lässt. Live seit 31.12.2026: HalalFinanzCheckAusbau.test.tsx. */
vi.mock("@/config/checkAusbau", () => {
  const aus = { start: false, kurz: false, dokument: false, mail: false };
  return { CHECK_AUSBAU: aus, checkAusbau: () => aus };
});

/**
 * VG23-09 und VG24-02 (Elias 03.12.2026: „die Kennung muss wissen, wenn die Leute aus dem Geschäftskonto-Blog kommen oder aus dem Freebie“;
 * „du hast nur ein Selbsttest … Weil dann kann man den von überall machen“): Der Selbsttest (/check) ist der einzige. Wer mit
 * Geschäftskonto-Herkunft kommt, hat „Was suchst du gerade?“ schon mit Geschäftskonto beantwortet und bleibt auf /check, alle anderen
 * Herkünfte beginnen mit der ersten Frage.
 */
const Ort = () => <output data-testid="ort">{useLocation().pathname + useLocation().search}</output>;

const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <Routes>
          <Route path="/check" element={<HalalFinanzCheck />} />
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

describe("Geschäftskonto-Herkunft im Selbsttest", () => {
  it.each([
    "/check?quelle=business",
    "/check?quelle=geschaeftskonto-blog",
    "/check?quelle=geschaeftskonto-freebie",
    "/check?art=geschaeftskonto&quelle=blog",
    "/check?art=geschaeftskonto",
    "/check?start=2&a1=geschaeft&quelle=kopf",
  ])("%s startet bei der Geschäftskonto-Runde, ohne die Adresse zu verlassen", async (von) => {
    zeige(von);
    await act(async () => {
      vi.advanceTimersByTime(10);
    });
    expect(screen.getByTestId("ort").textContent).toBe(von);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Was für ein Geschäft hast du?");
  });

  it("alle anderen Herkünfte beginnen mit „Was suchst du gerade?“", () => {
    for (const von of ["/check?quelle=kopf&schritt=fragen", "/check?art=depot&quelle=aktienliste&schritt=fragen", "/check?quelle=blog&schritt=fragen"]) {
      const { unmount } = zeige(von);
      expect(screen.getByTestId("ort").textContent, von).toBe(von);
      expect(screen.getByRole("heading", { level: 1 }).textContent, von).toBe("Was suchst du gerade?");
      unmount();
    }
  });

  it("die Verkaufsseite des Selbsttests erwähnt kein Geschäftskonto, nur die erste Frage bietet es an", () => {
    const { container } = zeige("/check?quelle=kopf");
    expect(container.textContent).not.toMatch(/Geschäftskonto/);
  });
});
