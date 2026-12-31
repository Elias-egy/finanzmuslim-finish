import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { describe, expect, it } from "vitest";
import Datenschutz from "@/pages/Datenschutz";

describe("Datenschutz: Länderwahl (VG21, Plan Schritt 11)", () => {
  it("nennt das Cookie fm_land und sagt, dass Zeitzone und Sprache das Gerät nicht verlassen", () => {
    const { container } = render(
      <HelmetProvider>
        <MemoryRouter>
          <Datenschutz />
        </MemoryRouter>
      </HelmetProvider>,
    );
    const text = container.textContent ?? "";
    expect(text).toContain("Wählst du ein Land, merken wir die Wahl in einem Cookie fm_land (nur de, at oder ch; Deutschland ein Jahr, Österreich und Schweiz bis du den Browser schließt).");
    expect(text).toContain("entscheidet dein Browser aus Zeitzone und Spracheinstellung; diese Angaben verlassen dein Gerät nicht.");
  });
});
