import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Einwilligung from "./Einwilligung";
import { leseWahl } from "@/lib/messung";

// Kein Netz im Test: „Alles erlauben“ lädt sonst PostHog.
const ph = vi.hoisted(() => ({
  init: vi.fn(),
  register: vi.fn(),
  unregister: vi.fn(),
  capture: vi.fn(),
  opt_out_capturing: vi.fn(),
  opt_in_capturing: vi.fn(),
  has_opted_out_capturing: vi.fn(() => false),
  reset: vi.fn(),
}));
vi.mock("posthog-js", () => ({ default: ph }));

/** Website-Plan c6-cookie: flacheres Blatt, gleiche Worte, gleiches Verhalten. */
const zeige = () =>
  render(
    <MemoryRouter>
      <Einwilligung />
    </MemoryRouter>,
  );
const knopf = (name: string) => screen.getByRole("button", { name });

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
});
afterEach(() => cleanup());

describe("Cookie-Fenster", () => {
  it("Worte unverändert, alle drei Wege auf der ersten Ebene", () => {
    zeige();
    expect(screen.getByRole("dialog").textContent).toBe(
      "Cookie-Einstellungen" +
        "Wir nutzen Cookies, damit unsere Seite funktioniert und wir sehen, welche Inhalte helfen und wo es hakt." +
        "In den Einstellungen kannst du wählen und deine Einwilligung jederzeit widerrufen. Mehr in Datenschutzerklärung und Impressum." +
        "Alles erlaubenNicht erforderliche ablehnenEinstellungen verwalten",
    );
    expect(screen.getAllByRole("button")).toHaveLength(3);
  });

  it("Erlauben und Ablehnen haben dieselben Maße, nur die Farbe unterscheidet sie", () => {
    zeige();
    const masse = (name: string) =>
      knopf(name)
        .className.split(/\s+/)
        .filter((k) => /^(max-lg:|lg:)?(min-h|w|px|py|text-\[|leading|font|rounded)/.test(k))
        .sort();
    expect(masse("Nicht erforderliche ablehnen")).toEqual(masse("Alles erlauben"));
    expect(masse("Alles erlauben")).toContain("max-lg:min-h-[44px]");
  });

  it("Ablehnen: gespeichert, Fenster zu, keine Messung", async () => {
    zeige();
    expect(leseWahl()).toBeNull();
    fireEvent.click(knopf("Nicht erforderliche ablehnen"));
    expect(leseWahl()).toBe("nein");
    expect(screen.queryByRole("dialog")).toBeNull();
    await Promise.resolve();
    expect(ph.init).not.toHaveBeenCalled();
  });

  it("Einstellungen mit einem Tipp, der Schalter steht auf aus, Speichern ohne Schalter heißt Nein", () => {
    zeige();
    fireEvent.click(knopf("Einstellungen verwalten"));
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
    fireEvent.click(knopf("Auswahl speichern"));
    expect(leseWahl()).toBe("nein");
    expect(ph.init).not.toHaveBeenCalled();
  });

  it("Messung startet erst nach „Alles erlauben“", async () => {
    zeige();
    expect(ph.init).not.toHaveBeenCalled();
    fireEvent.click(knopf("Alles erlauben"));
    expect(leseWahl()).toBe("ja");
    expect(screen.queryByRole("dialog")).toBeNull();
    await vi.waitFor(() => expect(ph.init).toHaveBeenCalledTimes(1));
  });
});
