import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import StartNeu from "@/pages/StartNeu";

/** Startseite SN4 (31.12.2026): eine Fassung, ohne Schalter. */
const zeige = (adresse = "/") =>
  render(
    <MemoryRouter initialEntries={[adresse]}>
      <StartNeu />
    </MemoryRouter>,
  );

const ziele = () => [...document.querySelectorAll("a")].map((a) => a.getAttribute("href") ?? "");

describe("Startseite SN4", () => {
  afterEach(cleanup);

  it("hat genau eine H1 mit dem gewählten Titel", () => {
    zeige();
    const h1 = screen.getAllByRole("heading", { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0].textContent).toBe("Finanzen, die zu deinem Glauben passen");
  });

  it("jeder Weg in den Selbsttest führt direkt zu einer Frage, nie auf die Verkaufsseite davor", () => {
    zeige();
    const test = ziele().filter((z) => z.startsWith("/check"));
    expect(test.length).toBeGreaterThanOrEqual(5);
    for (const z of test) expect(z).toMatch(/schritt=fragen|start=2|a1=geschaeft/);
  });

  it("fragt „Was suchst du gerade?“ mit vier Antworten", () => {
    zeige();
    const frage = screen.getByRole("navigation", { name: "Was suchst du gerade?" });
    expect(within(frage).getAllByRole("link").map((a) => a.textContent)).toEqual(["Girokonto", "Halal Depot", "Geschäftskonto", "Noch unsicher"]);
  });

  it("zeigt Deutschen keine Zeile zum Land, erkannten Österreichern den Weg zu ihren Vergleichen", () => {
    zeige();
    expect(document.querySelector("[data-start-land]")).toBeNull();
    cleanup();
    zeige("/?land=at");
    expect(document.querySelector("[data-start-land]")?.getAttribute("href")).toBe("/at/vergleiche");
  });

  it("enthält keinen Partnerlink", () => {
    zeige();
    expect(ziele().filter((z) => z.includes("/out/"))).toEqual([]);
  });

  it("setzt „Noch nicht sicher?“ im Code direkt hinter den Guide, damit die Tastatur der sichtbaren Reihenfolge am Handy folgt", () => {
    zeige();
    const band = screen.getByRole("heading", { level: 2, name: /Noch nicht sicher/ });
    const rechner = screen.getByRole("heading", { level: 2, name: "Rechner" });
    expect(band.compareDocumentPosition(rechner) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("kennzeichnet die Rechner-Karten als Beispiel", () => {
    zeige();
    expect(screen.getAllByText("Beispiel").length).toBeGreaterThan(0);
  });
});
