import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import CheckErgebnis from "@/components/CheckErgebnis";
import { CHECK_AUSBAU } from "@/config/checkAusbau";
import { LESE_FLUSS } from "@/config/leseFluss";
import VergleichsKarten from "@/components/vergleich/VergleichsKarten";
import { bankNachId } from "@/data/bankSuche";
import { ergebnisAus, ladenTexte, type Antworten } from "@/data/halalFinanzCheck";

vi.stubGlobal("IntersectionObserver", class { observe() {} unobserve() {} disconnect() {} });

const zeige = (a: Antworten, mehr: Partial<Parameters<typeof CheckErgebnis>[0]> = {}) =>
  render(
    <MemoryRouter>
      <CheckErgebnis e={ergebnisAus(a, "homepage", "a")!} antworten={a} onNeu={() => {}} bereit kurz {...mehr} />
    </MemoryRouter>,
  ).container;
const konto = (bank: string, zahlung: "karte" | "bar" = "karte"): Antworten => ({ ziel: "konto", zahlung, bank: { kind: "bank", ...bankNachId(bank)! } });

describe("Wege im Ergebnis des Selbsttests (Entwürfe e1 und e2, 31.12.2026)", () => {
  it("alle vier Schalter sind aus und warten auf Elias", () => {
    expect([CHECK_AUSBAU.weiter, CHECK_AUSBAU.wege, LESE_FLUSS.testNachPlatz3, LESE_FLUSS.vertragZumKonto]).toEqual([false, false, false, false]);
  });

  it("wer schon bei der norisbank ist, kommt mit einem Tipp in den Depot-Weg, ohne Knopf zu einer Bank", () => {
    const onDepot = vi.fn();
    const c = zeige(konto("norisbank"), { onDepot });
    expect(c.textContent).toContain("Willst du auch anlegen?");
    fireEvent.click(screen.getByRole("button", { name: /Halal Depot finden/ }));
    expect(onDepot).toHaveBeenCalledTimes(1);
    expect(c.querySelector("a[href='/halal-anlagen']")).not.toBeNull();
    expect(c.querySelector("a[href^='/out/']")).toBeNull();
  });

  it("das normale Konto-Ergebnis bleibt ohne Schalter `wege`, wie es war", () => {
    const c = zeige(konto("grp-sparkasse"), { onDepot: () => {} });
    expect(c.querySelector(".hc-wege, .hc-danach, .hc-weiter")).toBeNull();
  });

  it("mit `wege`: Bargeld führt zur BBBank und zurück, es bleibt bei zwei Links zum Anbieter", () => {
    const onZahlung = vi.fn();
    const c = zeige(konto("grp-sparkasse"), { onDepot: () => {}, onZahlung });
    expect(c.querySelectorAll("a[href^='/out/']")).toHaveLength(2);
    fireEvent.click(c.querySelector("[data-weg='bar']")!);
    expect(onZahlung).toHaveBeenCalledWith("bar");
    expect(c.querySelector("[data-weg='selbst']")!.classList.contains("ph-no-capture")).toBe(true);
    expect(c.querySelector(".hc-danach")!.textContent).toContain("Willst du dein Geld auch anlegen?");
    const b = zeige(konto("grp-sparkasse", "bar"), { onZahlung });
    expect(b.querySelector("[data-weg='karte']")!.textContent).toContain("norisbank");
  });

  it("die Zeile im Vergleich steht nach der genannten Karte", () => {
    const spalten = [1, 2, 3, 4].map((n) => ({ id: `a${n}`, name: `Bank ${n}`, domain: "x.de", werte: {} })) as never;
    const { container } = render(
      <MemoryRouter>
        <VergleichsKarten zeilen={[]} spalten={spalten} zwischen={{ nach: 2, inhalt: <p data-zeile>Test</p> }} />
      </MemoryRouter>,
    );
    const li = [...container.querySelectorAll("ul > li")];
    expect(li.findIndex((x) => x.querySelector("[data-zeile]"))).toBe(2);
  });

  it("die Ladeanzeige sucht keinen Ersatz, wenn man schon beim Ergebnis ist", () => {
    expect(ladenTexte(konto("norisbank"), true).titel).toMatch(/^norisbank wird mit \d+ Girokonten verglichen$/);
    expect(ladenTexte(konto("norisbank")).titel).toBe("Passender Ersatz für norisbank wird gesucht");
  });
});
