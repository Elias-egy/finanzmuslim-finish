import { fireEvent, render, waitFor } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { KONTO_FERTIG_PFAD } from "@/config/aufbauKonto";
import { FERTIG_GRUPPEN } from "@/data/girokontoFertig";
import GirokontoFertig from "./GirokontoFertig";

const zeige = () =>
  render(
    <HelmetProvider>
      <MemoryRouter initialEntries={[KONTO_FERTIG_PFAD]}>
        <GirokontoFertig />
      </MemoryRouter>
    </HelmetProvider>,
  ).container;

beforeEach(() => localStorage.clear());
afterEach(() => vi.restoreAllMocks());

describe("Girokonto fertig eröffnen (Aufbau a4)", () => {
  it("drei Gruppen, ein Knopf zur norisbank direkt unter den Schritten zum Eröffnen", async () => {
    const c = zeige();
    expect(c.querySelector("h1")!.textContent).toBe("Girokonto fertig eröffnen");
    expect(c.querySelector("h1 + p")!.textContent).toBe("Bei der norisbank, für Privatpersonen, die nicht selbstständig sind.");
    expect([...c.querySelectorAll("[data-fertig-gruppe] h2")].map((h) => h.textContent)).toEqual(["Bereitlegen", "Eröffnen", "Danach"]);
    expect([...c.querySelectorAll("[data-fertig-zahl]")].map((z) => z.textContent)).toEqual(["0 von 3", "0 von 3", "0 von 2"]);
    const knoepfe = c.querySelectorAll("a[rel~='sponsored']");
    expect(knoepfe.length).toBe(1);
    expect(knoepfe[0].textContent).toBe("Bei norisbank eröffnen*");
    expect(knoepfe[0].closest("[data-fertig-knopf]")!.previousElementSibling!.getAttribute("data-fertig-gruppe")).toBe("02");
    // Inhalt der grünen Meldung steht als Zeile direkt über dem Knopf.
    expect(c.querySelector("[data-fertig-gruppe='02']")!.textContent).toMatch(/Tagesgeld-Angebot oben auf der Seite ignorieren.*„Girokonto eröffnen“/);
    expect(c.querySelector("[data-werbehinweis]")!.textContent).toMatch(/Werbung/);
    await waitFor(() => expect(document.head.querySelector("meta[name='robots']")!.getAttribute("content")).toContain("noindex"));
  });

  it("schreibt erst beim Antippen und merkt sich die Haken", () => {
    const c = zeige();
    expect(localStorage.length).toBe(0);
    fireEvent.click(c.querySelector("[data-fertig-haken='ausweis']")!);
    expect(c.querySelector("[data-fertig-zahl]")!.textContent).toBe("1 von 3");
    const neu = zeige();
    expect(neu.querySelector<HTMLInputElement>("[data-fertig-haken='ausweis']")!.checked).toBe(true);
    expect(neu.querySelector("[data-fertig-zahl]")!.textContent).toBe("1 von 3");
  });

  it("geht auch ohne Speicher", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("gesperrt"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("gesperrt"); });
    const c = zeige();
    fireEvent.click(c.querySelector("[data-fertig-haken='adresse']")!);
    expect(c.querySelector("[data-fertig-zahl]")!.textContent).toBe("1 von 3");
  });

  it("hält sich an die Form der Checkliste: kurze Zeilen, wenige graue Hinweise, keine Gedankenstriche, nie Bankkonto", () => {
    const zeilen = FERTIG_GRUPPEN.flatMap((g) => g.zeilen);
    for (const z of zeilen) expect(z.text.split(/\s+/).length, z.text).toBeLessThanOrEqual(14);
    expect(zeilen.filter((z) => z.hinweis).length).toBeLessThanOrEqual(Math.ceil(zeilen.length / 3));
    expect(zeige().textContent).not.toMatch(/[–—]|Bankkonto/);
  });
});

describe("Schalter der Seite", () => {
  const app = async (an: boolean) => {
    vi.resetModules();
    const { AUFBAU_KONTO } = await import("@/config/aufbauKonto");
    AUFBAU_KONTO.kontoFertig = an;
    const { nichtIndexiert, alleRouten, bewusstDraussen } = await import("@/data/routen");
    return { nichtIndexiert, sitemap: alleRouten().map((r) => r.pfad), draussen: bewusstDraussen.map((d) => d.pfad) };
  };
  it("aus: keine Datei; an: Datei mit noindex; in beiden Fällen nicht in der Sitemap", async () => {
    const aus = await app(false);
    expect(aus.nichtIndexiert).not.toContain(KONTO_FERTIG_PFAD);
    const an = await app(true);
    expect(an.nichtIndexiert).toContain(KONTO_FERTIG_PFAD);
    expect(an.draussen).toContain(KONTO_FERTIG_PFAD);
    for (const s of [aus.sitemap, an.sitemap]) expect(s).not.toContain(KONTO_FERTIG_PFAD);
  }, 30000);
});
