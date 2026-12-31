import { act, fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";

/** Ausbau des Selbsttests hinter src/config/checkAusbau.ts. ?neu=1 (nur Entwicklung) zeigt dazu den großen Vergleich. */
const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <HalalFinanzCheck />
      </MemoryRouter>
    </HelmetProvider>,
  );
const warte = (ms: number) =>
  act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
const tippe = async (name: RegExp) => {
  fireEvent.click(screen.getAllByRole("button", { name })[0]);
  await warte(300);
};

beforeEach(() => {
  vi.useFakeTimers();
  window.localStorage.clear();
  window.history.replaceState(null, "", "?ab=a");
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => vi.useRealTimers());

describe("Live seit 31.12.2026: Start und kurzes Ergebnis an, großer Vergleich aus", () => {
  it("stellt die erste Frage ohne ?neu=1 sofort", () => {
    zeige("/check");
    expect(document.querySelector(".hc-frage-sofort")).toBeTruthy();
    expect(screen.queryByRole("button", { name: /^Selbsttest starten/ })).toBeNull();
  });
  it("zeigt im Ergebnis kein Angebot, solange der Versand aus ist", async () => {
    zeige("/check?start=2&a1=konto");
    await tippe(/fast nur mit Karte|Karte/);
    await tippe(/Sparkasse/);
    await warte(8000);
    expect(document.querySelector("[data-ergebnis]")).toBeTruthy();
    expect(document.querySelector(".hc-kurz")).toBeTruthy();
    expect(document.querySelector(".hc-dok")).toBeNull();
  });
});

describe("Ausbau", () => {
  it("stellt die erste Frage sofort, der Tipp ist schon die Antwort", async () => {
    zeige("/check?neu=1");
    expect(screen.getByText(`${girokontoAnzeige.length} Girokonten und ${depotAnzeige.length} Depots im Vergleich`)).toBeTruthy();
    expect(document.querySelector(".hc-hero")!.textContent).not.toMatch(/Bankkonto/);
    await tippe(/Neues Girokonto/);
    // Frage 2, nicht noch einmal Frage 1.
    expect(screen.queryByText(/Was suchst du gerade/)).toBeNull();
    expect(screen.getByLabelText(/Frage 2 von/)).toBeTruthy();
  });
  it("gibt erst das ganze kleine Ergebnis und direkt danach das Angebot", async () => {
    vi.useRealTimers();
    zeige("/check?neu=1&start=2&a1=konto");
    fireEvent.click(screen.getAllByRole("button", { name: /Karte/ })[0]);
    fireEvent.click((await screen.findAllByRole("button", { name: /Sparkasse/ }))[0]);
    const angebot = (await screen.findByText("Hol dir den großen Vergleich", undefined, { timeout: 4000 })).closest("section")!;
    const karte = document.querySelector(".hc-erg-karte")!;
    expect(karte.compareDocumentPosition(angebot) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(karte.querySelector('a[href^="/out/"]')).toBeTruthy();
    expect(karte.textContent).toContain("Dein altes Girokonto kannst du behalten");
  });
});
