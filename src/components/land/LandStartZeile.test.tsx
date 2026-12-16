import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LandStartZeile } from "@/components/land/LandStartZeile";
import { ereignis } from "@/lib/messung";

vi.mock("@/lib/messung", async (original) => ({ ...(await original<typeof import("@/lib/messung")>()), ereignis: vi.fn() }));

/**
 * VW6 (16.12.2026, Elias: „Auf finanzmuslim.com sieht man Deutschland, Österreich und Schweiz sofort. Ich werde noch immer gefragt
 * ‚gibt es Österreich?‘“): Länderzeile im ersten Schirm der Startseite.
 */
const SAFARI = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit Safari/604.1";
const zeige = () =>
  render(
    <MemoryRouter initialEntries={["/"]}>
      <LandStartZeile />
    </MemoryRouter>,
  );

beforeEach(() => {
  Object.defineProperty(window.navigator, "userAgent", { value: SAFARI, configurable: true });
  document.cookie = "fm_land=; Max-Age=0; Path=/";
  vi.mocked(ereignis).mockClear();
});
afterEach(() => vi.restoreAllMocks());

describe("Länderzeile der Startseite (VW6)", () => {
  it("zeigt Deutschland, Österreich und Schweiz mit Flagge, je ein echter Link auf die Vergleichsübersicht des Landes", () => {
    const { container } = zeige();
    const links = [...container.querySelectorAll("a")] as HTMLAnchorElement[];
    expect(links.map((a) => a.textContent)).toEqual(["Deutschland", "Österreich", "Schweiz"]);
    expect(links.map((a) => a.getAttribute("href"))).toEqual(["/vergleiche?land=de", "/at/vergleiche", "/ch/vergleiche"]);
    expect(container.querySelectorAll("a svg").length).toBe(3);
  });

  it("führt nie auf /at oder /ch allein (das gibt 404)", () => {
    const { container } = zeige();
    for (const a of container.querySelectorAll("a")) expect(a.getAttribute("href"), a.textContent ?? "").not.toMatch(/^\/(at|ch)\/?$/);
  });

  it("Roboter bekommen die Adresse ohne ?land= (SEO106)", () => {
    Object.defineProperty(window.navigator, "userAgent", { value: "Mozilla/5.0 (compatible; Googlebot/2.1)", configurable: true });
    const { container } = zeige();
    expect([...container.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/vergleiche", "/at/vergleiche", "/ch/vergleiche"]);
  });

  it("der Klick merkt das Land und misst land_wechsel mit stelle startseite", () => {
    const { container } = zeige();
    fireEvent.click(container.querySelector('a[href="/at/vergleiche"]')!);
    expect(document.cookie).toContain("fm_land=at");
    expect(ereignis).toHaveBeenCalledWith("land_wechsel", { von: "de", nach: "at", stelle: "startseite" });
    fireEvent.click(container.querySelector('a[href="/ch/vergleiche"]')!);
    expect(document.cookie).toContain("fm_land=ch");
  });

  it("ruhig: kein eigener Knopf-Stil (kein gefüllter Primärknopf, keine neue Farbe)", () => {
    const { container } = zeige();
    for (const a of container.querySelectorAll("a")) {
      expect(a.className).not.toMatch(/bg-primary|bg-\[#|bg-gradient|shadow/);
    }
  });
});
