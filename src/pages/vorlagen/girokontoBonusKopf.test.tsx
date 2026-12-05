import { render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import GirokontoBonus from "./GirokontoBonus";
import { GIRO_BONUS_SRC } from "@/data/girokontoBonus";
import { istGueltigeQuelle } from "@/lib/attribution";

const zeige = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={["/vorlagen/girokonto-bonus"]}>
        <GirokontoBonus />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe("Girokonto-Bonus Fassung vk1: Versprechen, Nummer 1 mit einem Hauptknopf, Top 3 kurz (VK1, Elias 05.12.2026)", () => {
  it("zeigt oben das Versprechen ohne Knopf und ohne Guide oder andere Freebies", () => {
    const { container } = zeige();
    const kopf = container.querySelector("[data-gb-versprechen]")!;
    expect(kopf.querySelector("a")).toBeNull();
    expect(container.textContent).not.toMatch(/Starter Guide|Klartext Guide|Newsletter/i);
  });

  it("zeigt direkt nach dem Kopf die Top-3-Tabelle (Elias 06.12.), danach woran gemessen wird, dann Nummer 1, dann warum nicht jedes Konto passt", () => {
    const { container } = zeige();
    const nach = (a: Element, b: Element) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const kopf = container.querySelector("[data-gb-versprechen]")!;
    expect(kopf.querySelector("h1")!.textContent).toMatch(/Top 3 Girokonten/);
    const tabelle = container.querySelector("[data-vk1-tabelle]")!;
    const nr1 = container.querySelector("[data-vk1-nummer-eins]")!;
    expect(container.querySelectorAll("table").length).toBe(1);
    expect(nach(kopf, tabelle)).toBe(true);
    expect(nach(tabelle, container.querySelector("[data-vk1-mass]")!)).toBe(true);
    expect(nach(container.querySelector("[data-vk1-mass]")!, nr1)).toBe(true);
    expect(nach(nr1, container.querySelector("[data-vk1-warum]")!)).toBe(true);
    expect(nach(container.querySelector("[data-vk1-warum]")!, container.querySelector("[data-vk1-wechsel]")!)).toBe(true);
    expect(nach(container.querySelector("[data-vk1-wechsel]")!, container.querySelector("[data-vk1-top3]")!)).toBe(true);
    const warum = container.querySelector("[data-vk1-warum]")!;
    expect(warum.textContent).toMatch(/Zinsen auf dein Guthaben/);
    expect(warum.textContent).toMatch(/Dispo/);
    expect(warum.textContent).toMatch(/Tagesgeldkonto/);
    const mass = container.querySelector("[data-vk1-mass]")!;
    expect(mass.querySelectorAll("li").length).toBe(4);
    const erster = container.querySelector("a[rel~='sponsored'], [data-bonus-karte] a")!;
    expect(mass.compareDocumentPosition(erster) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("hat genau einen gefüllten Hauptknopf je Stelle: norisbank (Karte und nach dem Einwand), BBBank und Consorsbank nur im zweiten Rang", () => {
    const { container } = zeige();
    const nr1 = container.querySelector("[data-vk1-nummer-eins]")!;
    expect(nr1.getAttribute("data-bonus-karte")).toBe("norisbank");
    expect(nr1.querySelector("[data-vk1-hauptknopf] a")!.textContent).toMatch(/Bei norisbank eröffnen/);
    const wechsel = container.querySelector("[data-vk1-wechsel]")!;
    expect(wechsel.textContent).toMatch(/Kontowechsel-Service/);
    expect(wechsel.querySelector("[data-vk1-zweiter-knopf] a")!.textContent).toMatch(/Bei norisbank eröffnen/);
    const gefuellt = [...container.querySelectorAll("a.btn-spark")];
    expect(gefuellt.length).toBe(2);
    expect(gefuellt.every((a) => /norisbank/.test(a.textContent ?? ""))).toBe(true);
    const top3 = container.querySelector("[data-vk1-top3]")!;
    const zweit = [...top3.querySelectorAll("[data-bonus-karte] a")].map((a) => a.textContent);
    expect(zweit.length).toBe(2);
    expect(zweit[0]).toMatch(/BBBank/);
    expect(zweit[1]).toMatch(/Consorsbank/);
  });

  it("nennt nur belegte Werte: keine 200-€-Prämie, die 50 € nur bei der BBBank, norisbank ohne Bedingung", () => {
    const { container } = zeige();
    expect(container.textContent).not.toMatch(/200\s?€/);
    expect(container.querySelector('[data-bonus-karte="bbbank-bettersmart"]')!.textContent).toMatch(/50\s?€/);
    expect(container.querySelector("[data-vk1-nummer-eins]")!.textContent).toMatch(/seit dem 1\. Dezember für jeden und ohne Bedingung/);
  });

  it("hat die Tabelle der drei Konten, den Link zum ganzen Vergleich und den Test für Unsichere ganz unten", () => {
    const { container } = zeige();
    expect(container.querySelectorAll("[data-bonus-tabelle] thead th").length).toBe(4);
    expect(container.querySelector("[data-bonus-ganzer-vergleich] a")!.getAttribute("href")).toBe("/vergleich/girokonto");
    const test = container.querySelector("[data-bonus-test]")!;
    expect(test.querySelector("a")!.getAttribute("href")).toContain("/check?start=2&a1=konto");
    expect(container.querySelector("[data-vk1-top3]")!.compareDocumentPosition(test) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("kennzeichnet die Seite mit der Fassung vk1", () => {
    const { container } = zeige();
    expect(container.querySelector("[data-vorlage='girokonto-bonus']")!.getAttribute("data-fassung")).toBe("vk1");
    expect(GIRO_BONUS_SRC.vk1Noris).toBe("vk1noris");
    expect(istGueltigeQuelle(GIRO_BONUS_SRC.vk1Noris2)).toBe(true);
  });
});
