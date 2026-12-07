import { cleanup, render } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import VergleichMethodik, { METHODIK_STAND, ZINS_CHECK_STAND, ZINS_CHECK_ZEILEN } from "@/pages/VergleichMethodik";
import WieIchGeldVerdiene from "@/pages/WieIchGeldVerdiene";
import EmpfehlungsBox from "@/components/EmpfehlungsBox";
import { AnbieterSeitenKnopf, anbieterSeite } from "@/components/vergleich/VergleichsBausteine";
import { depotAnzeige } from "@/data/anzeige/depot";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { geschaeftskontoAnzeige } from "@/data/anzeige/geschaeftskonto";
import { anzahlOhneZinsen } from "@/data/vergleichHelfer";
import { reihenfolgeAntwort, reihenfolgeAntwortGeschaeft, sortiertSatz, sortiertSatzGeschaeft } from "@/data/reihenfolgeText";
import { LAND_SPRACHE } from "@/data/land/landTexte";

/**
 * SEO115 Variante B (07.12.2026): Die Methodik und die Texte sagen genau, was `rangfolge.ts` tut. Das Wort „unabhängig“ steht für die
 * Rangfolge nirgends, weil der Partnerlink bei gleicher Note, auf Platz 1 und auf Platz 2 wirkt und die ersten Plätze von Hand feststehen.
 */

beforeAll(() => {
  const leer = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  (globalThis as { ResizeObserver?: unknown }).ResizeObserver ??= leer;
  (globalThis as { IntersectionObserver?: unknown }).IntersectionObserver ??= leer;
  window.scrollTo = (() => {}) as typeof window.scrollTo;
});
afterEach(cleanup);

const zeige = (element: JSX.Element) =>
  render(
    <HelmetProvider>
      <MemoryRouter>{element}</MemoryRouter>
    </HelmetProvider>,
  );

const text = (c: HTMLElement) => (c.textContent ?? "").replace(/\s+/g, " ");

describe("Methodik-Seite Variante B", () => {
  it("trägt Stand, Zins-Check, Gewichte, Gleichstand, Plätze von Hand und Änderungsliste", () => {
    const { container } = zeige(<VergleichMethodik />);
    const t = text(container);
    expect(t).toContain(`Stand der Methodik: ${METHODIK_STAND}`);
    for (const h of [
      "Der Zins-Check zuerst",
      "Was der Zins-Check bisher zeigt",
      "Bei gleicher Note, auf Platz 1 und auf Platz 2",
      "Was ich von Hand festlege",
      "Änderungen der Methodik",
    ])
      expect([...container.querySelectorAll("h2")].map((h) => h.textContent)).toContain(h);
    expect(t).toContain("Drittens: feste Gewichte");
    expect(t).toContain("doppelt so viel wie ein Sukuk");
    expect(t).toContain("zählt der Halal-Teil 10 % weniger");
  });

  it("sagt nichts, was der Code nicht tut: kein „unabhängig“, kein „ohne Note“, kein „raten wir ab“ für alle, keine „von Anfang an“-Zusage ohne Beleg", () => {
    const { container } = zeige(<VergleichMethodik />);
    const t = text(container);
    expect(t).not.toMatch(/unabhängig/i);
    expect(t).not.toContain("aber ohne Note");
    expect(t).not.toContain("raten wir ab");
    expect(t).not.toContain("Die Reihenfolge folgt der Note, die du siehst. Von Anbietern");
    expect(t).not.toMatch(/laut Anbieter|Bankkonto|[–—]/);
    // Der Partnerlink wird offen genannt: Gleichstand, Platz 1, Platz 2.
    expect(t).toContain("Bei gleicher Note steht in Depot, Girokonto und Krypto zuerst, was du über unseren Link eröffnen kannst");
    expect(t).toContain("Platz 1 bekommt nur ein Angebot ohne Zinsen ab Start");
    expect(t).toContain("Auch Platz 2 steht bei einem Angebot mit unserem Link");
    expect(t).toContain("Auf die Reihenfolge wirkt der Link an drei Stellen");
    expect(t).toContain("Diese Plätze und Noten lege ich selbst fest");
  });

  it("nennt jede Abweichung von der Note, an der Geld wirkt oder die von Hand kommt: sechs Punkte, auch Platz 1 und 2 mit Partnerlink und Royal Mint", () => {
    const { container } = zeige(<VergleichMethodik />);
    const t = text(container);
    expect(t).toContain("Davon weicht sie an sechs Stellen ab, die wir offen nennen");
    expect(t).not.toContain("drei Abweichungen");
    const liste = [...container.querySelectorAll("ol > li")].map((l) => l.textContent ?? "");
    expect(liste).toHaveLength(6);
    expect(liste[0]).toMatch(/^Zins-Check: In Depot, Girokonto und Geschäftskonto/);
    expect(liste[1]).toMatch(/^Gleiche Note: In Depot, Girokonto und Krypto steht zuerst, was du über unseren Partnerlink eröffnen kannst/);
    expect(liste[2]).toMatch(/^Platz 1: .*in Depot, Girokonto und Krypto wenn möglich nur an eins mit Partnerlink/);
    expect(liste[3]).toMatch(/^Platz 2: .*Angebot mit Partnerlink, wenn es eins gibt/);
    expect(liste[4]).toMatch(/^Edelmetall: .*Royal Mint Gold-ETC/);
    expect(liste[5]).toMatch(/^Von Hand: /);
    for (const z of liste) expect(z).not.toMatch(/unabhängig|laut Anbieter|Bankkonto|[–—]/i);
  });

  it("Girokonto in der Handliste sagt nur, was heute und nach gerechneten Noten wahr ist: drei Plätze, Noten stehen über der Liste", () => {
    const { container } = zeige(<VergleichMethodik />);
    const t = text(container);
    expect(t).toContain("Girokonto: die ersten drei Plätze (norisbank, BBBank und Consorsbank). Wie ihre Noten entstehen, steht über der Liste im Vergleich.");
    expect(t).not.toContain("die ersten drei Plätze und ihre Noten");
  });

  it("die Tabelle hat caption, Spaltenköpfe mit scope und Zahlen aus den Daten", () => {
    const { container } = zeige(<VergleichMethodik />);
    const tabelle = container.querySelector("table")!;
    expect(tabelle.querySelector("caption")?.textContent).toContain(`Stand ${ZINS_CHECK_STAND}`);
    expect(tabelle.querySelectorAll('thead th[scope="col"]').length).toBe(5);
    expect(tabelle.closest("div")?.className).toContain("overflow-x-auto");
    const listen = { Girokonten: girokontoAnzeige, Depots: depotAnzeige, "Geschäftskonten (Tarife)": geschaeftskontoAnzeige };
    for (const z of ZINS_CHECK_ZEILEN) {
      const liste = listen[z.name as keyof typeof listen];
      expect(z.gesamt).toBe(liste.length);
      expect(z.ohne).toBe(anzahlOhneZinsen(liste));
      expect(z.nichtAus).toBe(liste.filter((a) => a.werte.zinsfreiAbStart === "schlecht").length);
      expect(z.ohne + z.offen + z.nichtAus).toBe(z.gesamt);
    }
  });

  it("die Änderungsliste steht neueste zuerst und nennt 06.12. und 23.11.", () => {
    const { container } = zeige(<VergleichMethodik />);
    const zeilen = [...(container.querySelectorAll("section")[container.querySelectorAll("section").length - 1].querySelectorAll("li"))].map((l) => l.textContent ?? "");
    const tage = zeilen.map((z) => z.slice(0, 10).split(".").reverse().join(""));
    expect([...tage].sort().reverse()).toEqual(tage);
    expect(zeilen.some((z) => z.startsWith("06.12.2026"))).toBe(true);
    expect(zeilen.some((z) => z.startsWith("23.11.2026"))).toBe(true);
  });

  it("Quelltext der Seite trägt weder „beliebt“ noch „Lesern“ (Test in rangfolge.test.ts)", () => {
    const q = readFileSync(join(__dirname, "VergleichMethodik.tsx"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    expect(q).not.toMatch(/beliebt|Lesern|47,5/i);
  });
});

describe("Texte zur Reihenfolge sagen, was der Code tut", () => {
  const alle = [
    sortiertSatz("Depot"),
    sortiertSatz("Girokonto"),
    sortiertSatz("Sparplan"),
    sortiertSatz(),
    reihenfolgeAntwort("Depot"),
    reihenfolgeAntwort("Konto"),
    reihenfolgeAntwort("Sparplan"),
    sortiertSatzGeschaeft(),
    reihenfolgeAntwortGeschaeft(),
    LAND_SPRACHE.at.rangHinweis,
    LAND_SPRACHE.ch.rangHinweis,
  ];

  it("nirgends „unabhängig“, „laut Anbieter“, „Bankkonto“ oder Gedankenstrich", () => {
    for (const t of alle) expect(t).not.toMatch(/unabhängig|laut Anbieter|Bankkonto|[–—]/i);
  });

  it("die Note kennt kein Geld, die Reihenfolge nennt den Link beim Gleichstand und auf Platz 1 und 2", () => {
    for (const t of [reihenfolgeAntwort("Depot"), reihenfolgeAntwort("Konto"), reihenfolgeAntwort("Sparplan")]) {
      expect(t).toContain("In die Note geht kein Geld ein");
      expect(t).toContain("Bei gleicher Note steht zuerst, was du über unseren Link eröffnen kannst");
      expect(t).toContain("Platz 1 bekommt nur");
      expect(t).toContain("Auch Platz 2 steht bei");
      // Platz 2 braucht „gut“ (belegt ohne Zinsen), nicht „abschaltbar“: platzZweiTauglich in rangfolge.ts.
      expect(t).not.toContain("dass der Zins aus ist oder sich abschalten lässt");
    }
    expect(reihenfolgeAntwortGeschaeft()).toContain("Platz 1 bekommt nur ein Konto, das ohne Zinsen, ohne Dispo und ohne Kartenkredit startet");
    expect(reihenfolgeAntwortGeschaeft()).not.toContain("Nur die ersten beiden Plätze stehen bei Konten mit unserem Link");
  });

  it("die Länder-Sätze sagen, dass die Reihenfolge von Hand kommt", () => {
    expect(LAND_SPRACHE.at.rangHinweis).toContain("Die Reihenfolge dieser Liste lege ich selbst fest");
    expect(LAND_SPRACHE.ch.rangHinweis).toContain("Die Reihenfolge dieser Liste lege ich selbst fest");
    expect(LAND_SPRACHE.at.rangHinweis).not.toContain("Voraussetzung ist ein Konto ohne Zinsen");
  });
});

describe("Wie ich Geld verdiene und Werbekennzeichnung", () => {
  it("der Absatz sagt: Note nie, Reihenfolge an drei Stellen, Link ohne Stern bei Anbietern ohne Partnerlink", () => {
    const { container } = zeige(<WieIchGeldVerdiene />);
    const t = text(container);
    expect(t).toContain("Ob ein Anbieter mir Provision zahlt, ändert seine Note nie.");
    expect(t).toContain("Auf die Reihenfolge wirkt ein Partnerlink an drei Stellen");
    expect(t).not.toMatch(/unabhängig|[–—]/i);
    expect(container.querySelector('a[href="/vergleiche/methodik"]')).not.toBeNull();
  });

  it("Anbieter ohne Partnerlink: normaler Link zur eigenen Seite, ohne Stern, ohne /out/, nofollow noopener, neuer Tab", () => {
    expect(anbieterSeite("bitvavo.com")).toBe("https://bitvavo.com");
    expect(anbieterSeite("https://www.bitvavo.com/")).toBe("https://www.bitvavo.com");
    expect(anbieterSeite(undefined)).toBeNull();
    expect(anbieterSeite("kein domain")).toBeNull();
    const { container } = zeige(<AnbieterSeitenKnopf name="Bitvavo" domain="bitvavo.com" className="x" />);
    const a = container.querySelector("a")!;
    expect(a.getAttribute("href")).toBe("https://bitvavo.com");
    expect(a.textContent).toBe("Zu Bitvavo");
    expect(a.getAttribute("rel")).toBe("nofollow noopener");
    expect(a.getAttribute("target")).toBe("_blank");
    cleanup();
    const leer = zeige(<AnbieterSeitenKnopf name="X" domain={undefined} className="x" />);
    expect(leer.container.querySelector("a")).toBeNull();
  });

  it("EmpfehlungsBox: „Werbung“ nur an einem /out/-Link", () => {
    const mit = zeige(<EmpfehlungsBox kategorie="Depot" anbieter="Scalable" linkZiel="/out/scalable" />);
    expect(text(mit.container)).toContain("Werbung. Für dich entstehen keine Mehrkosten.");
    cleanup();
    const ohne = zeige(<EmpfehlungsBox kategorie="Krypto" anbieter="Bitvavo" linkZiel="/vergleich/krypto" />);
    expect(text(ohne.container)).not.toContain("Werbung");
    expect(ohne.container.querySelector("a")?.getAttribute("rel")).toBeNull();
  });
});
