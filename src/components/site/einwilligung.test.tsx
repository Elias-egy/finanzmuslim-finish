import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Einwilligung from "./Einwilligung";
import { leseWahl } from "@/lib/messung";
import { BANNER_FRUEH } from "../../../scripts/banner-frueh.mjs";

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

describe("vorgerenderter Banner, bevor die App läuft (scripts/banner-frueh.mjs)", () => {
  /** Zeichnet den Banner, stellt ihn als HTML hin wie das Vorab-Rendern und startet sein Skript. */
  const vorab = () => {
    zeige();
    const html = screen.getByRole("dialog").outerHTML;
    cleanup();
    const wurzel = document.createElement("div");
    wurzel.innerHTML = html;
    document.body.appendChild(wurzel);
    const skript = document.createElement("script");
    skript.textContent = BANNER_FRUEH;
    vi.spyOn(document, "currentScript", "get").mockReturnValue(skript);
    wurzel.appendChild(skript);
    new Function(BANNER_FRUEH)();
    vi.restoreAllMocks();
    return wurzel;
  };
  const tippe = (name: string) => {
    const wurzel = vorab();
    const banner = wurzel.firstElementChild as HTMLElement;
    fireEvent.click([...banner.querySelectorAll("button")].find((b) => b.textContent === name)!);
    expect(banner.style.display).toBe("none");
    expect(leseWahl()).toBeNull();
    wurzel.remove();
    zeige();
  };

  it("trägt einen frühen Tipp ein, sobald die App läuft", () => {
    tippe("Alles erlauben");
    expect(leseWahl()).toBe("ja");
    expect(screen.queryByRole("dialog")).toBeNull();
    cleanup();
    localStorage.clear();
    tippe("Nicht erforderliche ablehnen");
    expect(leseWahl()).toBe("nein");
    cleanup();
    localStorage.clear();
    tippe("Einstellungen verwalten");
    expect(leseWahl()).toBeNull();
    expect(knopf("Auswahl speichern")).toBeInTheDocument();
  });

  it("ist nach einer gespeicherten Wahl nicht zu sehen", () => {
    const wurzel = vorab();
    expect((wurzel.firstElementChild as HTMLElement).style.display).toBe("");
    wurzel.remove();
    zeige();
    const html = screen.getByRole("dialog").outerHTML;
    fireEvent.click(knopf("Nicht erforderliche ablehnen"));
    cleanup();
    document.body.innerHTML = html;
    const skript = document.createElement("script");
    document.body.appendChild(skript);
    vi.spyOn(document, "currentScript", "get").mockReturnValue(skript);
    new Function(BANNER_FRUEH)();
    vi.restoreAllMocks();
    expect((document.body.firstElementChild as HTMLElement).style.display).toBe("none");
    document.body.innerHTML = "";
  });
});
