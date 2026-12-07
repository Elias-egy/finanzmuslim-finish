import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichMethodik, { AENDERUNGEN, DATENSTAND, METHODIK_STAND, ZINS_CHECK } from "./VergleichMethodik";
import WieIchGeldVerdiene from "./WieIchGeldVerdiene";
import { UNABHAENGIG_SATZ } from "@/data/reihenfolgeText";
import { anzahlOhneZinsen } from "@/data/vergleichHelfer";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { giroOhneZinsen } from "@/data/giroRatgeber";
import { depotOhneZinsen } from "@/data/depotRatgeber";

/**
 * SEO115, 07.12.2026 (Elias: „mach die Rangfolge oder mach die Methodik so und gib an, dass sie komplett unabhängig ist“): Die Methodik-Seite sagt, was der
 * Code tut. Der Test prüft die Kernsätze, die Tabelle mit caption und Stand, die Änderungsliste und die Wörter, die auf der Seite nicht mehr stehen dürfen.
 */

beforeAll(() => {
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  vi.stubGlobal("ResizeObserver", leer);
  vi.stubGlobal("IntersectionObserver", leer);
});
afterEach(() => {
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
});

const nb = (s: string | null | undefined) => (s ?? "").replace(/ /g, " ").replace(/\s+/g, " ").trim();
const zeige = () =>
  render(
    <MemoryRouter initialEntries={["/vergleiche/methodik"]}>
      <VergleichMethodik />
    </MemoryRouter>,
  ).container;

describe("Methodik-Seite: unabhängig (Regel 20)", () => {
  it("hat den Abschnitt „Unabhängig: Provision kauft keinen Platz“ als ersten Abschnitt und den Test benannt", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => nb(h.textContent));
    expect(h2[0]).toBe("Unabhängig: Provision kauft keinen Platz");
    const text = nb(c.textContent);
    expect(text).toContain("Provision kauft keinen Platz");
    expect(text).toContain("Kein Platz und keine Note setzen wir von Hand.");
    expect(text).toContain("ändert weder seine Note noch seinen Platz");
    expect(text).toContain("Steht ein Anbieter ohne Partnerlink vorn, bleibt er vorn.");
    expect(text).toContain("Er rechnet jede Liste einmal mit und einmal ohne Partnerlinks. Beide Male muss dieselbe Reihenfolge herauskommen.");
    expect(text).toContain(UNABHAENGIG_SATZ.split(" Ob ")[1].replace(/^/, "Ob "));
  });

  it("nennt den Prüfweg „Zins-Check“ als Abschnitt und im Text, ersetzt „Zwei Regeln und ein Extra“", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => nb(h.textContent));
    expect(h2).toContain("Der Zins-Check zuerst");
    expect(h2).not.toContain("Zwei Regeln und ein Extra");
    const text = nb(c.textContent);
    expect(text).toContain("Das nennen wir den Zins-Check.");
    expect(text).toContain("Erstens: der Zins-Check.");
    expect(text).toContain("Zweitens: Halal und Kosten zählen gleich.");
    expect(text).toContain("Drittens: feste Gewichte.");
    expect(text).toContain("Dazu das Halal-Extra (seit 06.12.2026).");
    expect(text).toContain("Ein weiteres Kriterium gibt es nicht.");
  });

  it("zeigt die Tabelle des Zins-Checks mit caption, Spaltenköpfen und Zahlen aus den Daten, im Stand der Vergleichsseiten", () => {
    const c = zeige();
    const tabelle = c.querySelector("table")!;
    expect(tabelle).not.toBeNull();
    expect(nb(tabelle.querySelector("caption")?.textContent)).toBe(`Konten und Depots in Deutschland, die sich ohne Zinsen nutzen lassen, Stand ${DATENSTAND}`);
    expect([...tabelle.querySelectorAll('th[scope="col"]')].map((t) => nb(t.textContent))).toEqual(["Vergleich", "Geprüft", "Ohne Zinsen nutzbar", "Offen", "Zinsen gehen nicht aus"]);
    expect(tabelle.parentElement?.className).toContain("overflow-x-auto");
    expect([...tabelle.querySelectorAll("tbody tr")].map((r) => nb(r.children[0].textContent))).toEqual(["Girokonten", "Depots", "Geschäftskonten"]);
    expect(nb(c.textContent)).toContain("Du darfst diese Zahlen mit Quelle nennen: finanzmuslim.com/vergleiche/methodik.");
    expect(/^\d{2}\.\d{2}\.\d{4}$/.test(DATENSTAND)).toBe(true);
  });

  it("zählt die Tabelle wie die Seiten: dieselben Zahlen wie „ohne Zinsen nutzbar“ in Girokonto- und Depot-Vergleich, Summe je Zeile stimmt", () => {
    const [giro, depot, geschaeft] = ZINS_CHECK;
    expect(giro.geprueft).toBe(girokontoAnzeige.length);
    expect(giro.ohne).toBe(anzahlOhneZinsen(girokontoAnzeige));
    expect(giro.ohne).toBe(giroOhneZinsen);
    expect(depot.geprueft).toBe(depotAnzeige.length);
    expect(depot.ohne).toBe(anzahlOhneZinsen(depotAnzeige));
    expect(depot.ohne).toBe(depotOhneZinsen);
    expect(geschaeft.geprueft).toBe(geschaeftskontoAnzeige.length);
    expect(geschaeft.ohne).toBe(anzahlOhneZinsen(geschaeftskontoAnzeige));
    for (const z of ZINS_CHECK) expect(z.ohne + z.offen + z.nichtAus, z.name).toBe(z.geprueft);
    // Die Seiten sagen am 07.12.2026: 51 von 57 Girokonten und 39 von 70 Depots ohne Zinsen nutzbar, bei 11 Depots gehen die Zinsen nicht aus.
    expect([giro.ohne, giro.geprueft]).toEqual([51, 57]);
    expect([depot.ohne, depot.geprueft, depot.nichtAus]).toEqual([39, 70, 11]);
  });

  it("führt die Änderungen der Methodik, neueste zuerst, mit dem Eintrag vom 07.12.2026", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => nb(h.textContent));
    expect(h2.at(-1)).toBe("Änderungen der Methodik");
    const punkte = [...(c.querySelectorAll("h2")[h2.length - 1].parentElement?.querySelectorAll("li") ?? [])].map((li) => nb(li.textContent));
    expect(punkte).toHaveLength(5);
    expect(punkte[0]).toBe("07.12.2026: Kein Platz und keine Note mehr von Hand, der Partnerlink zählt auch bei gleicher Note nicht mehr. Seitdem rechnet die Seite die ganze Reihenfolge aus den Daten.");
    expect(punkte.at(-1)).toContain("23.11.2026");
    const daten = AENDERUNGEN.map((a) => a.datum.split(".").reverse().join(""));
    expect(daten).toEqual([...daten].sort().reverse());
    expect(AENDERUNGEN[0].datum).toBe(METHODIK_STAND);
    expect(nb(c.textContent)).toContain(`Stand der Methodik: ${METHODIK_STAND}`);
  });

  it("enthält die alten Sätze nicht mehr und keine Gedankenstriche, kein „laut Anbieter“, kein „Bankkonto“", () => {
    const text = nb(zeige().textContent);
    for (const verboten of ["über unseren Link eröffnen", "lege ich selbst fest", "raten wir ab", "laut Anbieter", "Bankkonto", "bei gleicher Note steht zuerst, was du", "Bei gleicher Note steht zuerst, was du"]) {
      expect(text, verboten).not.toContain(verboten);
    }
    expect(text).not.toMatch(/[–—]/);
  });

  it("nennt den Partnerlink im Abschnitt Partnerschaften mit Stern, normalem Link und Verweis auf „Wie ich Geld verdiene“", () => {
    const c = zeige();
    const text = nb(c.textContent);
    expect(text).toContain("Diese Links tragen einen Stern (*).");
    expect(text).toContain("Ob und wie viel ein Anbieter zahlt, ändert weder seine Note noch seinen Platz.");
    expect(text).toContain("führt sein Knopf als normaler Link auf seine Seite, ohne Stern");
    expect(text).toContain("Ob wir zu diesem Angebot einen Partnerlink haben, spielt keine Rolle.");
    expect(c.querySelector('a[href="/wie-ich-geld-verdiene"]')).not.toBeNull();
    expect(text).toContain("Bei gleicher Note steht im Depot zuerst, wer den größeren Halal-Teil hat, sonst entscheidet die genaue Note vor dem Runden.");
    expect(text).toContain("Im Edelmetall-Vergleich stehen Depots mit Royal Mint Gold-ETC vorn.");
  });
});

describe("Wie ich Geld verdiene: Satz zur Unabhängigkeit", () => {
  it("sagt, dass die Provision weder Note noch Platz ändert, und verweist auf die Methodik", () => {
    const c = render(
      <MemoryRouter initialEntries={["/wie-ich-geld-verdiene"]}>
        <WieIchGeldVerdiene />
      </MemoryRouter>,
    ).container;
    const text = nb(c.textContent);
    expect(text).toContain("Ob ein Anbieter mir Provision zahlt, ändert weder seine Note noch seinen Platz im Vergleich. Wie die Reihenfolge entsteht, steht in der Methodik.");
    expect(c.querySelector('a[href="/vergleiche/methodik"]')).not.toBeNull();
    expect(text).not.toMatch(/[–—]/);
  });
});
