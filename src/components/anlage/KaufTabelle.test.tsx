import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import KaufTabelle, { SICHTBAR } from "./KaufTabelle";
import { halalAnlagen } from "@/data/halalAnlagen";
import { ANLAGEN_KAUFBAR } from "@/data/anlagenKaufbar";
import { kaufTabelleFuer } from "@/data/anlageKaufTabelle";

/* SEO93, Elias 01.12.: „Zeigt nur die ersten an.“ Die ersten fünf Anbieter sind sichtbar, der Rest steht im HTML und klappt per Knopf auf. */
const daten = (slug: string) => {
  const a = halalAnlagen.find((x) => x.slug === slug)!;
  return kaufTabelleFuer(a, ANLAGEN_KAUFBAR[a.isin!]);
};
const zeige = (slug: string) =>
  render(
    <MemoryRouter>
      <KaufTabelle daten={daten(slug)} />
    </MemoryRouter>,
  );

afterEach(cleanup);

describe("Kauf-Tabelle zeigt nur die ersten Anbieter (SEO93)", () => {
  it("die ersten fünf Zeilen sind sichtbar, die übrigen stehen zugeklappt im HTML", () => {
    const d = daten("ishares-msci-world-islamic");
    const { container } = zeige("ishares-msci-world-islamic");
    const zeilen = [...container.querySelectorAll("tbody tr")];
    expect(SICHTBAR).toBe(5);
    expect(zeilen.length).toBe(d.zeilen.length);
    expect(zeilen.length).toBeGreaterThan(SICHTBAR);
    zeilen.forEach((z, i) => {
      const zu = i >= SICHTBAR;
      expect(z.hasAttribute("hidden"), `${i}`).toBe(zu);
      // Die Klasse block/table-row würde hidden überstimmen; zugeklappt darf sie nicht dastehen.
      expect(z.classList.contains("hidden"), `${i}`).toBe(zu);
      expect(z.classList.contains("block"), `${i}`).toBe(!zu);
    });
    // Alle Anbieter stehen im Text (für Google), auch die zugeklappten
    for (const z of d.zeilen) expect(container.textContent).toContain(z.anbieter);
    // Sichtbar sind die ersten fünf in der Reihenfolge der Daten (Partner nach Platz im Depot-Vergleich)
    expect(zeilen.slice(0, SICHTBAR).map((z) => z.querySelector("td span.font-semibold, td .text-\\[16px\\]")?.textContent)).toEqual(
      d.zeilen.slice(0, SICHTBAR).map((z) => z.anbieter),
    );
  });

  it("der Knopf nennt die Zahl aller Anbieter, klappt alles auf und verschwindet dann", () => {
    const d = daten("ishares-msci-world-islamic");
    const { container } = zeige("ishares-msci-world-islamic");
    const knopf = screen.getByRole("button", { name: `Alle ${d.zeilen.length} Anbieter zeigen` });
    expect(knopf.getAttribute("aria-expanded")).toBe("false");
    expect(knopf.getAttribute("aria-controls")).toBe(container.querySelector("table")!.id);
    fireEvent.click(knopf);
    const zeilen = [...container.querySelectorAll("tbody tr")];
    expect(zeilen.every((z) => !z.hasAttribute("hidden") && !z.classList.contains("hidden"))).toBe(true);
    expect(screen.queryByRole("button", { name: /Anbieter zeigen/ })).toBeNull();
  });

  it("jede Anlage mit Kaufdaten: höchstens fünf sichtbar, Knopf genau dann, wenn mehr als fünf da sind", () => {
    for (const a of halalAnlagen) {
      const kaufbar = a.isin ? ANLAGEN_KAUFBAR[a.isin] : undefined;
      if (!kaufbar) continue;
      const d = kaufTabelleFuer(a, kaufbar);
      const { container, unmount } = render(
        <MemoryRouter>
          <KaufTabelle daten={d} />
        </MemoryRouter>,
      );
      const sichtbar = [...container.querySelectorAll("tbody tr")].filter((z) => !z.hasAttribute("hidden"));
      expect(sichtbar.length, a.slug).toBe(Math.min(SICHTBAR, d.zeilen.length));
      const knopf = [...container.querySelectorAll("button")].find((b) => b.textContent?.includes("Anbieter zeigen"));
      expect(!!knopf, a.slug).toBe(d.zeilen.length > SICHTBAR);
      unmount();
    }
  });
});
