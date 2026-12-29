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
    // VG27: Oben steht nur die Länderwahl (Elias VG26-01), kein Anbieter-Knopf.
    expect([...kopf.querySelectorAll("a")].filter((a) => !a.closest('nav[aria-label="Land wählen"]'))).toEqual([]);
    expect(container.textContent).not.toMatch(/Starter Guide|Klartext Guide|Newsletter/i);
  });

  it("zeigt direkt nach dem Kopf die Top-3-Tabelle (Elias 06.12.), danach Nummer 1 mit dem Knopf (Entwurf LGT4, Elias 28.12.: Knopf höher), dann woran gemessen wird, dann der Einwand „Du musst nichts wechseln“", () => {
    const { container } = zeige();
    const nach = (a: Element, b: Element) => !!(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const kopf = container.querySelector("[data-gb-versprechen]")!;
    expect(kopf.querySelector("h1")!.textContent).toMatch(/Top 3 Girokonten/);
    const tabelle = container.querySelector("[data-vk1-tabelle]")!;
    const nr1 = container.querySelector("[data-vk1-nummer-eins]")!;
    expect(container.querySelectorAll("table").length).toBe(1);
    expect(nach(kopf, tabelle)).toBe(true);
    expect(nach(tabelle, nr1)).toBe(true);
    expect(nach(nr1, container.querySelector("[data-vk1-mass]")!)).toBe(true);
    expect(container.querySelector("[data-vk1-warum]")).toBeNull();
    expect(container.textContent).not.toMatch(/Darum passt nicht jedes Konto/);
    expect(nach(nr1, container.querySelector("[data-vk1-wechsel]")!)).toBe(true);
    expect(nach(container.querySelector("[data-vk1-wechsel]")!, container.querySelector("[data-vk1-top3]")!)).toBe(true);
    const mass = container.querySelector("[data-vk1-mass]")!;
    expect(mass.querySelectorAll("li").length).toBe(5);
    expect(mass.textContent).toMatch(/Kontoführung/);
    expect(mass.textContent).toMatch(/Europaweit/);
    expect(mass.textContent).toMatch(/Filialen/);
    expect(mass.textContent).toMatch(/Bargeld abheben/);
    expect(mass.textContent).not.toMatch(/Dispo|Tagesgeld|Sparkonto/);
    expect(container.querySelector("[data-vk1-wechsel]")!.textContent).toMatch(/Du öffnest in 10 Minuten ein neues Konto\./);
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

  it("kennzeichnet die Seite mit der Fassung lgt4", () => {
    const { container } = zeige();
    expect(container.querySelector("[data-vorlage='girokonto-bonus']")!.getAttribute("data-fassung")).toBe("lgt4");
    expect(GIRO_BONUS_SRC.vk1Noris).toBe("vk1noris");
    expect(istGueltigeQuelle(GIRO_BONUS_SRC.vk1Noris2)).toBe(true);
  });
});
