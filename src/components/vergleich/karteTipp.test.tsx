import { cleanup, fireEvent, render } from "@testing-library/react";
import { createPortal } from "react-dom";
import { MemoryRouter, useLocation } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import * as messung from "@/lib/messung";
import { useKartenTipp } from "./karteTipp";
import { VergleichsKarten } from "./VergleichsKarten";
import { NummerEins } from "./VergleichsRahmen";
import type { VergleichsSpalte, VergleichsZeile } from "./vergleichTypen";

/** Website-Plan c1-depot-karte: Die ganze Depot-Karte öffnet die Produktdetails, der Partnerknopf bleibt ein eigener Knopf. */
const zeilen: VergleichsZeile[] = [
  { key: "zinsfreiAbStart", label: "Ohne Zinsen nutzbar", art: "ampel", gruppe: "halal", imRaster: true },
  { key: "orderkosten", label: "Kosten pro Order", art: "text", gruppe: "kosten", imRaster: true },
  { key: "sparrate", label: "Sparrate", art: "text", gruppe: "angebot" },
];
const spalte: VergleichsSpalte = {
  id: "muster",
  anbieter: "Musterbroker",
  produkt: "Depot",
  link: "/out/muster",
  note: 4.5,
  platz: 2,
  werte: { zinsfreiAbStart: { text: null, status: "gut" }, orderkosten: { text: "1€" }, sparrate: { text: "ab 1€" } },
};
const anbieter: RohAnbieter = {
  id: "muster",
  name: "Musterbroker",
  produkt: "Depot",
  link: "/out/muster",
  werte: { zinsfreiAbStart: "gut", orderkosten: "1€", sparrate: "ab 1€" },
};
const Ort = () => <output data-testid="ort">{useLocation().pathname}</output>;
const zeige = (el: JSX.Element) =>
  render(
    <MemoryRouter initialEntries={["/vergleich/depot"]}>
      {el}
      <Ort />
    </MemoryRouter>,
  );
const karten = (depot = true) => <VergleichsKarten zeilen={zeilen} spalten={[spalte]} depot={depot} />;
const kasten = <NummerEins anbieter={anbieter} spalte={spalte} zeilen={zeilen} einheit="Depots" note={4.5} depot />;

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe.each([
  ["Karte in der Liste", karten(), "li"],
  ["Kasten der Nummer 1", kasten, "section"],
])("Ganze Depot-Karte: %s", (_name, el, huelle) => {
  const auf = () => {
    const { container, getByTestId, getByRole } = zeige(el);
    return {
      flaeche: container.querySelector<HTMLElement>(`${huelle}.rounded-lg`)!,
      fuss: getByRole("button", { name: "Produktdetails" }),
      details: () => container.querySelector<HTMLElement>("[data-karten-details]"),
      partner: [...container.querySelectorAll<HTMLElement>('a[href="/out/muster"]')],
      ort: () => getByTestId("ort").textContent,
    };
  };

  it("Tipp auf die Fläche klappt die Details auf und wieder zu, nie zum Anbieter", () => {
    const k = auf();
    expect(k.details()).toBeNull();
    expect(k.fuss.getAttribute("aria-expanded")).toBe("false");
    fireEvent.click(k.flaeche);
    expect(k.details()?.textContent).toContain("Sparrate");
    expect(k.fuss.getAttribute("aria-expanded")).toBe("true");
    expect(k.fuss.getAttribute("aria-controls")).toBe(k.details()!.id);
    expect(k.ort()).toBe("/vergleich/depot");
    fireEvent.click(k.flaeche);
    expect(k.details()).toBeNull();
  });

  it("zählt nur das Öffnen, mit dem Anbieter", () => {
    const senden = vi.spyOn(messung, "ereignis").mockImplementation(() => undefined);
    const k = auf();
    fireEvent.click(k.flaeche);
    fireEvent.click(k.flaeche);
    expect(senden.mock.calls.filter(([n]) => n === "karten_tipp")).toEqual([["karten_tipp", { anbieter: "muster" }]]);
  });

  it("Partnerknopf und Name bleiben eigene Links und klappen nichts auf", () => {
    const k = auf();
    expect(k.partner).toHaveLength(2);
    for (const a of k.partner) {
      fireEvent.click(a);
      expect(k.details()).toBeNull();
    }
  });

  it("Der Fuß ist ein echter Knopf, ein Klick zählt einmal", () => {
    const k = auf();
    expect(k.fuss.tagName).toBe("BUTTON");
    fireEvent.click(k.fuss);
    expect(k.details()).not.toBeNull();
    fireEvent.click(k.fuss);
    expect(k.details()).toBeNull();
  });

  it("Ein Tipp in die offenen Details schließt sie nicht", () => {
    const k = auf();
    fireEvent.click(k.fuss);
    fireEvent.click(k.details()!.querySelector("dt")!);
    expect(k.details()).not.toBeNull();
  });

  it("Wischen, Scrollen und markierter Text klappen nichts auf", () => {
    const k = auf();
    fireEvent(k.flaeche, new MouseEvent("pointerdown", { bubbles: true, clientX: 100, clientY: 300 }));
    fireEvent.click(k.flaeche, { clientX: 100, clientY: 340 });
    expect(k.details()).toBeNull();
    fireEvent(k.flaeche, new MouseEvent("pointerdown", { bubbles: true, clientX: 100, clientY: 300 }));
    vi.stubGlobal("scrollY", 60);
    fireEvent.click(k.flaeche, { clientX: 100, clientY: 300 });
    vi.unstubAllGlobals();
    expect(k.details()).toBeNull();
    vi.spyOn(window, "getSelection").mockReturnValue({ toString: () => "11 von 12" } as Selection);
    fireEvent.click(k.flaeche);
    expect(k.details()).toBeNull();
  });
});

describe("Ganze Karte: Grenzen", () => {
  it("andere Vergleiche bleiben, wie sie sind: nur der Knopf öffnet", () => {
    const { container, getByRole } = zeige(karten(false));
    fireEvent.click(container.querySelector("li")!);
    expect(container.querySelector("[data-karten-details]")).toBeNull();
    fireEvent.click(getByRole("button", { name: "Produktdetails" }));
    expect(container.querySelector("[data-karten-details]")).not.toBeNull();
  });

  it("ein Tipp in ein Hinweisfenster außerhalb der Karte zählt nicht", () => {
    const umschalten = vi.fn();
    const Probe = () => (
      <div data-testid="karte" {...useKartenTipp(umschalten, "muster", false)}>
        {createPortal(<p data-testid="fenster">Hinweis</p>, document.body)}
      </div>
    );
    const { getByTestId } = render(<Probe />);
    fireEvent.click(getByTestId("fenster"));
    expect(umschalten).not.toHaveBeenCalled();
    fireEvent.click(getByTestId("karte"));
    expect(umschalten).toHaveBeenCalledTimes(1);
  });
});
