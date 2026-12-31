import { beforeEach, describe, expect, it, vi } from "vitest";
import { EINWILLIGUNG_FASSUNG, ereignis, leseWahl, setzeWahl, starteMessung } from "./messung";

// Mit echtem Schlüssel lädt „Akzeptieren“ PostHog; im Test ohne Netz und ohne Zeitgeber nach dem Testende.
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

describe("Einwilligung", () => {
  beforeEach(() => localStorage.clear());

  it("fragt, solange nichts gewählt ist", () => {
    expect(leseWahl()).toBeNull();
  });

  it("merkt sich Ablehnen und Akzeptieren", () => {
    setzeWahl("nein");
    expect(leseWahl()).toBe("nein");
    setzeWahl("ja");
    expect(leseWahl()).toBe("ja");
  });

  it("fragt neu, wenn sich der Bannertext geändert hat", () => {
    localStorage.setItem("fm-einwilligung", JSON.stringify({ wahl: "ja", fassung: "alt" }));
    expect(leseWahl()).toBeNull();
    expect(EINWILLIGUNG_FASSUNG).not.toBe("alt");
  });
});

describe("Rückkehr von der Bank (LGT4)", () => {
  const zurueck = () => ph.capture.mock.calls.filter((c) => c[0] === "bank_zurueck");
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    ph.capture.mockClear();
    ph.opt_in_capturing.mockClear();
  });

  it("merkt ohne Zustimmung nichts und sendet nichts", () => {
    ereignis("partner_klick", { anbieter: "norisbank" });
    expect(sessionStorage.length).toBe(0);
    window.dispatchEvent(new Event("pagehide"));
    window.dispatchEvent(new Event("pageshow"));
    expect(zurueck()).toHaveLength(0);
  });

  it("zählt die Rückkehr einmal, mit Anbieter und Sekunden, und nur nach dem Verlassen", async () => {
    setzeWahl("ja");
    await starteMessung();
    const uhr = vi.spyOn(Date, "now").mockReturnValue(1_000_000);
    ereignis("partner_klick", { anbieter: "norisbank" });
    window.dispatchEvent(new Event("pageshow"));
    expect(zurueck()).toHaveLength(0);
    window.dispatchEvent(new Event("pagehide"));
    uhr.mockReturnValue(1_045_000);
    window.dispatchEvent(new Event("pageshow"));
    window.dispatchEvent(new Event("pageshow"));
    uhr.mockRestore();
    expect(zurueck()).toEqual([["bank_zurueck", { anbieter: "norisbank", sekunden: 45 }, { transport: "sendBeacon" }]]);
  });

  it("vergisst den Klick beim Widerruf und spricht nach einem neuen Ja wieder", async () => {
    setzeWahl("ja");
    await starteMessung();
    ereignis("partner_klick", { anbieter: "norisbank" });
    setzeWahl("nein");
    expect(sessionStorage.getItem("fm-absprung")).toBeNull();
    ph.has_opted_out_capturing.mockReturnValueOnce(true);
    setzeWahl("ja");
    expect(ph.opt_in_capturing).toHaveBeenCalled();
  });
});
