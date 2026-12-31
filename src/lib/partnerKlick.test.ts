import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { ladePartnerSprung, partnerKlick } from "./partnerKlick";

const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
const setzeBrowser = (zeitzone: string) => {
  Object.defineProperty(window.navigator, "languages", { value: [zeitzone === "Europe/Vienna" ? "de-AT" : zeitzone === "Europe/Zurich" ? "de-CH" : "de-DE"], configurable: true });
  Object.defineProperty(window.navigator, "userAgent", { value: SAFARI, configurable: true });
  const echt = Intl.DateTimeFormat;
  vi.spyOn(Intl, "DateTimeFormat").mockImplementation(((l?: string | string[], o?: Intl.DateTimeFormatOptions) => echt(l, { ...o, timeZone: zeitzone })) as never);
};

/** Ein Klick auf einen Link, wie ihn die Fangphase am Dokument sieht. */
const klick = (href: string): MouseEvent => {
  const a = document.createElement("a");
  a.href = href;
  document.body.appendChild(a);
  const e = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
  Object.defineProperty(e, "target", { value: a });
  partnerKlick(e);
  a.remove();
  return e;
};

describe("Knopf-Sprung zu /out (VG21)", () => {
  beforeAll(async () => {
    await ladePartnerSprung();
  });
  beforeEach(() => {
    document.cookie = "fm_land=; Max-Age=0; Path=/";
  });
  afterEach(() => vi.restoreAllMocks());

  it("Wien: deutscher Vergleichs-Link springt nicht zum Anbieter, der Knopf wechselt in den Österreich-Vergleich (auch ein einfacher Link)", () => {
    setzeBrowser("Europe/Vienna");
    // jsdom kann keine Seite laden und meldet den Wechsel nur als „not implemented“; geprüft wird, dass der Klick übernommen wird.
    expect(klick("/out/norisbank").defaultPrevented).toBe(true);
    expect(klick("/out/scalable?src=x").defaultPrevented).toBe(true);
  });

  it("Wien: ein Link außerhalb der Vergleiche springt wie bisher", () => {
    setzeBrowser("Europe/Vienna");
    expect(klick("/out/zoya").defaultPrevented).toBe(true);
  });

  it("Berlin: wie bisher, der Sprung läuft", () => {
    setzeBrowser("Europe/Berlin");
    expect(klick("/out/norisbank").defaultPrevented).toBe(true);
  });
});
