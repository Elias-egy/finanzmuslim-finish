import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichMethodik, { DATENSTAND, METHODIK_STAND, ZINS_CHECK } from "./VergleichMethodik";
import WieIchGeldVerdiene from "./WieIchGeldVerdiene";
import { UNABHAENGIG_SATZ } from "@/data/reihenfolgeText";
import { anzahlOhneZinsen } from "@/data/vergleichHelfer";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { giroOhneZinsen } from "@/data/giroRatgeber";
import { depotOhneZinsen } from "@/data/depotRatgeber";

// Die Seite führt rund 270 Punkte-Tabellen im HTML (für Google lesbar); jedes Rendern in jsdom dauert dadurch rund eine halbe Sekunde, unter Last länger.
vi.setConfig({ testTimeout: 20000 });

/**
 * SEO115-09, 07.12.2026 (Elias: Methodik kurz und ruhig, keine Stelle sagt, dass die Reihenfolge von der Note abweicht, ein Satz zur Provision): Der Test prüft
 * die Kernsätze, die Tabelle mit caption und Stand und die Wörter, die auf der Seite nicht stehen dürfen.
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
  it("sagt in einem Satz, dass die Provision weder Note noch Platz beeinflusst, und verweist auf „Wie ich Geld verdiene“", () => {
    const c = zeige();
    const text = nb(c.textContent);
    expect(text).toContain(UNABHAENGIG_SATZ);
    expect(text.split(UNABHAENGIG_SATZ).length - 1).toBe(1);
    expect(text.match(/Provision/g)?.length).toBe(1);
    expect(c.querySelector('a[href="/wie-ich-geld-verdiene"]')).not.toBeNull();
    const h2 = [...c.querySelectorAll("h2")].map((h) => nb(h.textContent));
    expect(h2.some((h) => /Unabhängig|Provision|Partner/.test(h))).toBe(false);
  });

  it("hat keinen Abschnitt zu Abweichungen, Handarbeit, Partnerlinks oder einer Änderungsliste", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => nb(h.textContent));
    expect(h2).not.toContain("Änderungen der Methodik");
    expect(h2).not.toContain("Partnerschaften");
    const text = nb(c.textContent);
    for (const verboten of ["Partnerlink", "von Hand", "abweich", "Abweich", "Vorrang", "bevorzug", "Kein Platz und keine Note", "Provision kauft", "Änderungen der Methodik", "weicht"]) {
      expect(text, verboten).not.toContain(verboten);
    }
  });

  it("nennt die Reihenfolge nach der gerechneten Note und das Prinzip der angezeigten Note", () => {
    const text = nb(zeige().textContent);
    expect(text).toContain("Die Note wird gerechnet, die Liste ordnet nach der Note.");
    expect(text).toContain("eine Stelle nach dem Komma, abgerundet");
    expect(text).toContain("Im Depot-Vergleich und im ETF-Sparplan-Vergleich entscheidet die genaue Note mit allen Nachkommastellen.");
    expect(text).toContain("Im Edelmetall-Vergleich stehen Depots mit Royal Mint Gold-ETC vorn.");
    expect(text).toContain("Platz 1 bekommt nur ein Angebot ohne Zinsen ab Start.");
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
    // Release 2 (08.12.2026): die Regel zu vermögenswirksamen Leistungen in einem Satz, aus denselben Konstanten wie die Rechnung.
    expect(text).toContain("Vermögenswirksame Leistungen. Hat ein Depot belegt vermögenswirksame Leistungen, steht seine Note 0,5 Punkte höher, angezeigt höchstens 5,0.");
  });

  it("zeigt die Tabelle des Zins-Checks mit caption, Spaltenköpfen und Zahlen aus den Daten, im Stand der Vergleichsseiten", () => {
    const c = zeige();
    const tabelle = [...c.querySelectorAll("table")].find((x) => nb(x.querySelector("caption")?.textContent).startsWith("Konten und Depots in Deutschland"))!;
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
    // Die Seiten sagen seit Release 2 (08.12.2026, ohne Trading 212): 51 von 57 Girokonten und 38 von 69 Depots ohne Zinsen nutzbar, bei 11 Depots gehen die Zinsen nicht aus.
    expect([giro.ohne, giro.geprueft]).toEqual([51, 57]);
    expect([depot.ohne, depot.geprueft, depot.nichtAus]).toEqual([38, 69, 11]);
  });

  it("zeigt den Stand der Methodik", () => {
    expect(nb(zeige().textContent)).toContain(`Stand der Methodik: ${METHODIK_STAND}`);
  });

  it("enthält die alten Sätze nicht mehr und keine Gedankenstriche, kein „laut Anbieter“, kein „Bankkonto“", () => {
    const text = nb(zeige().textContent);
    for (const verboten of ["über unseren Link eröffnen", "lege ich selbst fest", "raten wir ab", "laut Anbieter", "Bankkonto", "bei gleicher Note steht zuerst, was du", "Bei gleicher Note steht zuerst, was du"]) {
      expect(text, verboten).not.toContain(verboten);
    }
    expect(text).not.toMatch(/[–—]/);
  });
});

describe("Wie ich Geld verdiene: Offenlegung und ein Satz zur Unabhängigkeit", () => {
  const zeigeSeite = () =>
    render(
      <MemoryRouter initialEntries={["/wie-ich-geld-verdiene"]}>
        <WieIchGeldVerdiene />
      </MemoryRouter>,
    ).container;

  it("behält die Offenlegung der Partnerlinks und sagt in einem Satz, dass die Provision weder Note noch Platz beeinflusst", () => {
    const c = zeigeSeite();
    const text = nb(c.textContent);
    expect(text).toContain("Einige Links auf dieser Seite sind mit einem Stern (*) gekennzeichnet.");
    expect(text).toContain("erhalte ich eine Vergütung vom Anbieter");
    expect(text).toContain("Ob ein Anbieter mir eine Provision zahlt, hat keinen Einfluss auf Note oder Platz im Vergleich.");
    expect(text.match(/keinen Einfluss/g)?.length).toBe(1);
    expect(c.querySelector('a[href="/vergleiche/methodik"]')).not.toBeNull();
    expect(text).not.toMatch(/[–—]/);
  });

  it("enthält nichts mehr zur Mechanik: keine „wichtigste Regel“, kein Vorrang, keine Reihenfolge von Hand", () => {
    const text = nb(zeigeSeite().textContent);
    for (const verboten of ["Die wichtigste Regel", "nicht ausgeblendet", "Zuerst wird geprüft", "von Hand", "Vorrang", "bevorzug"]) {
      expect(text, verboten).not.toContain(verboten);
    }
  });
});
