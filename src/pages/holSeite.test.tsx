import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, describe, expect, it, vi } from "vitest";
import HolSeite from "./HolSeite";
import { OPTIN_WEBHOOK } from "@/lib/optin";

const Ziel = () => {
  const { pathname, search } = useLocation();
  return <p data-ziel>{`${pathname}${search}`}</p>;
};

const zeige = (adresse: string) =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[adresse]}>
        <Routes>
          <Route path="/hol/:wort" element={<HolSeite />} />
          <Route path="*" element={<Ziel />} />
        </Routes>
      </MemoryRouter>
    </HelmetProvider>,
  );

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

describe("Zwischenseite /hol/<wort> (VG24-02)", () => {
  it("zeigt „<Name> holen“ mit Vorname und E-Mail wie /guide, ohne Logo", () => {
    const { container } = zeige("/hol/gold");
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Hol dir den Gold-Plan");
    expect(screen.getByRole("button", { name: /Gold-Plan holen/ })).toBeTruthy();
    expect(screen.getByLabelText("E-Mail-Adresse")).toBeTruthy();
    expect(container.querySelector("img")).toBeNull();
    expect(container.textContent).not.toMatch(/match/i);
  });

  it("schickt die Adresse über denselben Make-Weg wie der Guide und öffnet danach das Freebie mit der Herkunft", async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, status: 200, text: async () => "Accepted" }));
    vi.stubGlobal("fetch", fetchMock);
    const { container } = zeige("/hol/aktie?src=ytaktie");
    fireEvent.change(screen.getByLabelText("E-Mail-Adresse"), { target: { value: "test@example.com" } });
    fireEvent.click(screen.getByRole("button", { name: /Aktien-Liste holen/ }));
    await waitFor(() => expect(container.querySelector("[data-ziel]")).not.toBeNull());
    expect(container.querySelector("[data-ziel]")!.textContent).toBe("/vorlagen/top-100-halal-aktien/voll-8mq4?src=ytaktie");
    const calls = fetchMock.mock.calls as unknown as [string, RequestInit][];
    expect(calls[0][0]).toBe(OPTIN_WEBHOOK);
    const daten = JSON.parse(String(calls[0][1].body));
    expect(daten.freebie).toBe("top-100-halal-aktien");
    expect(daten.email).toBe("test@example.com");
  });

  it("leitet ein unbekanntes Wort auf die Startseite", () => {
    const { container } = zeige("/hol/gibtsnicht");
    expect(container.querySelector("[data-ziel]")!.textContent).toBe("/");
  });
});
