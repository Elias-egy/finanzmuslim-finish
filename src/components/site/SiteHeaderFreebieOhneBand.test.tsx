import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

/**
 * VW1 (Elias 06.12.2026: „Neuer Halal-Starter-Guide kann aus allen Freebies raus … oben keine Ablenkung … Nur natürlich der Header
 * mit Finanzmuslim.“): Die Guide-Leiste entfällt auf jeder Freebie-Seite, bleibt aber auf Startseite und Unterseiten außerhalb der Freebies.
 */
const zeige = (adresse: string) =>
  render(
    <MemoryRouter initialEntries={[adresse]}>
      <SiteHeader />
    </MemoryRouter>,
  );
const leiste = () => screen.queryAllByText(/Mein Halal Starter Guide ist da/);

describe("Guide-Leiste oben (VW1)", () => {
  it.each([
    "/vorlagen/girokonto-bonus",
    "/vorlagen/broker-vergleich",
    "/vorlagen/geschaeftskonto-vergleich",
    "/vorlagen/boykottfreie-aktien/geheim",
    "/dein-plan/abc",
    "/dein-portfolioplan/abc",
    "/deine-boykottliste/abc",
    "/dein-gold/abc",
    "/dein-etf/abc",
    "/dein-sukuk/abc",
    "/gratis/invest",
    "/danke/invest",
    "/at/vorlagen/girokonto-bonus",
    "/girokonto-guide",
    "/danke/girokonto-guide",
    "/links",
  ])("fehlt auf %s", (pfad) => {
    zeige(pfad);
    expect(leiste()).toHaveLength(0);
    expect(screen.getAllByRole("link", { name: /finanzmuslim/i }).length).toBeGreaterThan(0);
  });

  it.each(["/check", "/dokumente", "/newsletter"])("bleibt auf %s", (pfad) => {
    zeige(pfad);
    expect(leiste().length).toBeGreaterThan(0);
  });

  it("fehlt auf / seit der neuen Startseite (SN1, 22.12.2026): der Guide steht dort als eigener Block unter dem ersten Schirm", () => {
    zeige("/");
    expect(leiste().length).toBe(0);
  });
});
