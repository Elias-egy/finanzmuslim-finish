import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LandHinweisStart } from "@/components/land/LandHinweisStart";

/** Website-Plan c5-land: schmale Zeile auf der Startseite, nur für erkannte Besucher aus Österreich und der Schweiz. */
const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
const setzeBrowser = (sprache: string, zeitzone: string, ua = SAFARI) => {
  Object.defineProperty(window.navigator, "languages", { value: [sprache], configurable: true });
  Object.defineProperty(window.navigator, "userAgent", { value: ua, configurable: true });
  const echt = Intl.DateTimeFormat;
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(((l?: string | string[], o?: Intl.DateTimeFormatOptions) => echt(l, { ...o, timeZone: zeitzone })) as never);
};
const zeige = (pfad = "/", el = <LandHinweisStart className="absolute" />) =>
  render(<MemoryRouter initialEntries={[pfad]}>{el}</MemoryRouter>).container;

beforeEach(() => {
  document.cookie = "fm_land=; Max-Age=0; Path=/";
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Länderzeile der Startseite", () => {
  it("Österreich und Schweiz: Flagge, Ort und Link zu den Vergleichen des Landes", () => {
    setzeBrowser("de-AT", "Europe/Vienna");
    const at = zeige();
    expect(at.textContent).toBe("Du bist in Österreich · Vergleiche ansehen");
    expect(at.querySelector("svg")).not.toBeNull();
    expect(at.querySelector("a")!.getAttribute("href")).toBe("/at/vergleiche");
    vi.restoreAllMocks();
    setzeBrowser("de-CH", "Europe/Zurich");
    const ch = zeige();
    expect(ch.textContent).toBe("Du bist in der Schweiz · Vergleiche ansehen");
    expect(ch.querySelector("a")!.getAttribute("href")).toBe("/ch/vergleiche");
  });

  it("Deutsche und Roboter bekommen kein Element, also auch keinen leeren Platz", () => {
    setzeBrowser("de-DE", "Europe/Berlin");
    expect(zeige().innerHTML).toBe("");
    vi.restoreAllMocks();
    setzeBrowser("de-AT", "Europe/Vienna", "Mozilla/5.0 (compatible; Googlebot/2.1)");
    expect(zeige().innerHTML).toBe("");
  });

  it("wer Deutschland gewählt hat, sieht nichts", () => {
    setzeBrowser("de-AT", "Europe/Vienna");
    expect(zeige("/?land=de").innerHTML).toBe("");
    document.cookie = "fm_land=de; Path=/";
    expect(zeige().innerHTML).toBe("");
  });
});
