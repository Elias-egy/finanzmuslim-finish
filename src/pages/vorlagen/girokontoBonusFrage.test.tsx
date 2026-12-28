import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const gesendet = vi.hoisted(() => vi.fn());
vi.mock("@/lib/messung", async (o) => ({ ...(await o<typeof import("@/lib/messung")>()), ereignis: gesendet }));
import GirokontoBonus from "./GirokontoBonus";

describe("Frage vor dem Bank-Knopf (LGT4)", () => {
  let ort: HTMLDivElement;
  let wurzel: ReturnType<typeof createRoot>;
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    ort = document.body.appendChild(document.createElement("div"));
    wurzel = createRoot(ort);
    act(() => wurzel.render(<HelmetProvider><MemoryRouter><GirokontoBonus /></MemoryRouter></HelmetProvider>));
  });
  afterEach(() => {
    act(() => wurzel.unmount());
    ort.remove();
  });
  const tippe = (w: string) => act(() => (ort.querySelector(`[data-lgt4-antwort="${w}"]`) as HTMLButtonElement).click());

  it("zeigt den Bank-Knopf auch ohne Antwort und bei Gehalt und Alltag", () => {
    expect(ort.querySelector("[data-vk1-hauptknopf]")).not.toBeNull();
    tippe("alltag");
    expect(ort.querySelector("[data-vk1-hauptknopf]")).not.toBeNull();
  });

  it("führt Selbstständige zu den Geschäftskonten, ohne die Antwort zu speichern, zu senden oder der Klickkarte zu zeigen", () => {
    const karte = vi.fn();
    document.addEventListener("click", karte, true);
    const vorher = localStorage.length + sessionStorage.length;
    tippe("selbststaendig");
    document.removeEventListener("click", karte, true);
    expect(ort.querySelector("[data-lgt4-selbststaendig] a")?.getAttribute("href")).toBe("/vergleich/geschaeftskonto");
    expect(ort.querySelector("[data-vk1-hauptknopf]")).toBeNull();
    expect(karte).not.toHaveBeenCalled();
    expect(gesendet).not.toHaveBeenCalled();
    expect(localStorage.length + sessionStorage.length).toBe(vorher);
  });

  it("jedes Schild in der Tabelle führt zu einer Karte, die es gibt", () => {
    const ziele = [...ort.querySelectorAll("[data-bonus-tabelle] thead a")].map((a) => a.getAttribute("href") ?? "");
    expect(ziele).toHaveLength(3);
    for (const z of ziele) expect(ort.querySelector(z)).not.toBeNull();
  });
});
