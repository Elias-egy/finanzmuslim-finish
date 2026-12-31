import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EINWILLIGUNG_FASSUNG } from "@/lib/messung";

const ja = () => window.localStorage.setItem("fm-einwilligung", JSON.stringify({ wahl: "ja", fassung: EINWILLIGUNG_FASSUNG }));
const nein = () => window.localStorage.setItem("fm-einwilligung", JSON.stringify({ wahl: "nein", fassung: EINWILLIGUNG_FASSUNG }));
const laden = async () => (await import("./abTest")).abFassung;

describe("50:50-Test", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.resetModules();
  });
  afterEach(() => vi.restoreAllMocks());

  it("legt ohne Cookie-Ja nichts auf dem Gerät ab und bleibt im Besuch trotzdem gleich", async () => {
    for (const wahl of [() => undefined, nein]) {
      window.localStorage.clear();
      wahl();
      const abFassung = await laden();
      const erste = abFassung("probe");
      vi.spyOn(Math, "random").mockReturnValue(erste === "a" ? 0.9 : 0.1);
      expect(abFassung("probe")).toBe(erste);
      expect(window.localStorage.getItem("fm_ab_probe")).toBeNull();
      vi.restoreAllMocks();
    }
  });

  it("merkt die Fassung mit Cookie-Ja und liest sie beim nächsten Besuch", async () => {
    ja();
    vi.spyOn(Math, "random").mockReturnValue(0.9);
    expect((await laden())("probe")).toBe("b");
    expect(window.localStorage.getItem("fm_ab_probe")).toBe("b");
    vi.resetModules();
    vi.spyOn(Math, "random").mockReturnValue(0.1);
    expect((await laden())("probe")).toBe("b");
  });
});
