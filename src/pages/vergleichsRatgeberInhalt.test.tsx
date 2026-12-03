import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { beforeAll, describe, expect, it, vi } from "vitest";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import { RH2, VergleichsRatgeber } from "@/components/vergleich/VergleichsRatgeber";

/**
 * VG23 (03.12.2026), Elias: „Die soll erstmal nur das Inhaltsverzeichnis anpassen“, einheitlich mit dem Blog-Stil. Das Verzeichnis der
 * Vergleichs-Ratgeber ist die Karte `Base44Inhalt` aus dem Blog: kleine Überschrift „Inhalt“, Strich vor jeder Zeile, kein Aufruf und
 * kein Knopf darin, keine Nummern, jeder Eintrag zeigt auf eine echte Überschrift der Seite.
 */

const zeige = (Seite: () => JSX.Element, pfad: string) =>
  render(
    <MemoryRouter initialEntries={[pfad]}>
      <Seite />
    </MemoryRouter>,
  );

const karte = (container: HTMLElement) => {
  const el = container.querySelector<HTMLElement>('aside[aria-label="Inhaltsverzeichnis"] [data-vorlage="toc-kasten"]');
  if (!el) throw new Error("Inhalts-Karte nicht gefunden");
  return el;
};

beforeAll(() => {
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  vi.stubGlobal("ResizeObserver", leer);
  vi.stubGlobal("IntersectionObserver", leer);
});

const SEITEN = [
  { name: "Depot", Seite: VergleichDepot, pfad: "/vergleich/depot", tief: 4 },
  { name: "Girokonto", Seite: VergleichGirokonto, pfad: "/vergleich/girokonto", tief: 4 },
  { name: "Geschäftskonto", Seite: VergleichGeschaeftskonto, pfad: "/vergleich/geschaeftskonto", tief: 3 },
  { name: "Edelmetalle (Beschreibungsblock)", Seite: VergleichEdelmetalle, pfad: "/vergleich/edelmetalle", tief: 0 },
];

describe("Inhaltsverzeichnis der Vergleichs-Ratgeber als Blog-Karte (VG23)", () => {
  for (const s of SEITEN) {
    describe(s.name, () => {
      it("zeigt die Überschrift „Inhalt“, nur Sprungmarken und keinen Knopf in der Karte", () => {
        const { container } = zeige(s.Seite, s.pfad);
        const k = karte(container);
        expect(k.querySelector("p")?.textContent).toBe("Inhalt");
        expect(k.textContent).not.toMatch(/Inhaltsverzeichnis/i);
        expect(k.querySelectorAll("button, form, input")).toHaveLength(0);
        const links = [...k.querySelectorAll("a")];
        expect(links.length).toBeGreaterThan(3);
        for (const a of links) {
          expect(a.getAttribute("href"), `Link „${a.textContent}“ führt aus der Seite heraus`).toMatch(/^#[\w-]+$/);
          expect(a.getAttribute("rel")).toBeNull();
        }
        // Kein Aufruf, kein Anbieter-Link: weder Partnerlinks noch Wörter wie „Zum Angebot“.
        expect(k.textContent).not.toMatch(/Zum Angebot|Jetzt eröffnen|Konto eröffnen →/);
      });

      it("hat keine Nummern vor den Einträgen und zeigt jeden Eintrag auf eine echte Überschrift", () => {
        const { container } = zeige(s.Seite, s.pfad);
        for (const a of karte(container).querySelectorAll("a")) {
          expect(a.textContent, "Nummerierung wie „1.“ fällt weg").not.toMatch(/^\s*\d+\.\s/);
          const id = a.getAttribute("href")!.slice(1);
          const ziel = container.querySelector(`#${CSS.escape(id)}`);
          expect(ziel, `Überschrift #${id} fehlt auf der Seite`).not.toBeNull();
          expect(ziel!.tagName).toMatch(/^H[23]$/);
        }
      });

      it(`rückt die wichtigen H3 ein (${s.tief})`, () => {
        const { container } = zeige(s.Seite, s.pfad);
        const tief = [...karte(container).querySelectorAll("li")].filter((li) => li.className.includes("pl-[34px]"));
        expect(tief).toHaveLength(s.tief);
        for (const li of tief) {
          const id = li.querySelector("a")!.getAttribute("href")!.slice(1);
          expect(container.querySelector(`#${CSS.escape(id)}`)!.tagName).toBe("H3");
        }
      });
    });
  }

  describe("Handy-Fenster", () => {
    it("öffnet dieselben Einträge in derselben Form, ein Klick auf einen Eintrag schließt es", () => {
      const eintraege = [
        { id: "a", titel: "Erster Abschnitt" },
        { id: "b", titel: "Unterpunkt", tief: true },
        { id: "c", titel: "Dritter Abschnitt" },
      ];
      const { container } = render(
        <MemoryRouter>
          <VergleichsRatgeber eintraege={eintraege}>
            <RH2 id="a">Erster Abschnitt</RH2>
            <RH2 id="b">Unterpunkt</RH2>
            <RH2 id="c">Dritter Abschnitt</RH2>
          </VergleichsRatgeber>
        </MemoryRouter>,
      );
      fireEvent.click(screen.getByRole("button", { name: "Inhaltsverzeichnis öffnen" }));
      const fenster = screen.getByRole("dialog", { name: "Inhaltsverzeichnis" });
      expect(fenster.querySelector("p")?.textContent).toBe("Inhalt");
      const zeilen = [...fenster.querySelectorAll("ol > li")];
      expect(zeilen.map((li) => li.textContent)).toEqual(["Erster Abschnitt", "Unterpunkt", "Dritter Abschnitt"]);
      expect(zeilen[1].className).toContain("pl-[34px]");
      expect(fenster.querySelector("ol a span[aria-hidden]")).not.toBeNull();
      expect(fenster.querySelectorAll("a[href^='http']")).toHaveLength(0);
      // Escape und Schließen-Knopf bleiben wie bisher.
      expect(screen.getByRole("button", { name: "Inhaltsverzeichnis schließen" })).toBeTruthy();
      fireEvent.click(zeilen[2].querySelector("a")!);
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(container.querySelector('aside[aria-label="Inhaltsverzeichnis"]')).not.toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Inhaltsverzeichnis öffnen" }));
      fireEvent.keyDown(window, { key: "Escape" });
      expect(screen.queryByRole("dialog")).toBeNull();
    });
  });
});
