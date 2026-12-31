import { act, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import HalalFinanzCheck from "@/pages/HalalFinanzCheck";

/** LGC 13 (31.12.2026): Wer während der kurzen Antwortanimation auf „Zurück“ tippte, bekam die alte Antwort danach doch eingetragen und übersprang eine Frage. */
const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <HalalFinanzCheck />
      </MemoryRouter>
    </HelmetProvider>,
  );
const titel = () => screen.getByRole("heading", { level: 1 }).textContent;
const tippe = (text: string) => fireEvent.click(screen.getByText(text).closest("button")!);
const warte = () => act(async () => void vi.advanceTimersByTime(300));

beforeEach(() => {
  vi.useFakeTimers();
  window.scrollTo = vi.fn();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  vi.useRealTimers();
  window.localStorage.clear();
});

describe("Zurück während der Antwortanimation", () => {
  it("Geschäftskonto-Runde: die alte Antwort wird verworfen, keine Frage fehlt", async () => {
    zeige("/check?start=2&a1=geschaeft&quelle=kopf&land=de");
    tippe("Freiberufler");
    await warte();
    const zweite = titel();
    tippe("Selten oder nie");
    tippe("Zurück");
    const erste = titel();
    expect(erste).not.toBe(zweite);
    await warte();
    expect(titel()).toBe(erste);
    tippe("Gewerbe");
    await warte();
    expect(titel()).toBe(zweite);
  });

  it("Hauptrunde: die alte Antwort wird verworfen, keine Frage fehlt", async () => {
    zeige("/check?art=depot&schritt=fragen&land=de");
    const erste = titel();
    tippe("Depot zum Investieren");
    await warte();
    const zweite = titel();
    tippe("Nein, noch nicht");
    tippe("Zurück");
    expect(titel()).toBe(erste);
    await warte();
    expect(titel()).toBe(erste);
    tippe("Depot zum Investieren");
    await warte();
    expect(titel()).toBe(zweite);
  });
});
