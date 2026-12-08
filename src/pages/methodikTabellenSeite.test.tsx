import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VergleichMethodik, { METHODIK_STAND } from "./VergleichMethodik";
import VergleichDepot from "./VergleichDepot";
import VergleichGirokonto from "./VergleichGirokonto";
import VergleichGeschaeftskonto from "./VergleichGeschaeftskonto";
import VergleichEdelmetalle from "./VergleichEdelmetalle";
import VergleichKrypto from "./VergleichKrypto";
import { VergleichEtfSparplan } from "./VergleichAbgeleitet";
import { VERGLEICHE_DE } from "@/lib/methodikTabellen";
import { rangfolge } from "@/lib/rangfolge";
import { VL_PUNKTE } from "@/data/vlAngebot";

// Die Seite führt rund 270 Punkte-Tabellen im HTML (für Google lesbar); jedes Rendern in jsdom dauert dadurch rund eine halbe Sekunde, unter Last länger.
vi.setConfig({ testTimeout: 20000 });

/**
 * Release 2 (08.12.2026, SEO115-16): Die Methodik-Seite führt je Vergleich und je Anbieter eine Punkte-Tabelle mit Kriterium, Wert, Punkten und Quelle (mit Link und
 * Stand), dazu den Rechenweg und eine CSV. Jeder Vergleich verlinkt auf seine Tabelle.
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

describe("Methodik-Seite: Punkte je Anbieter", () => {
  it("sagt den Kernsatz und nennt den Stand der Methodik: Dezember 2026", () => {
    const text = nb(zeige().textContent);
    expect(text).toContain("Alle Anbieter bewerten wir nach denselben festen Kriterien. Die Tabellen nennen zu jedem Wert die Quelle, und jede Note lässt sich nachrechnen.");
    expect(METHODIK_STAND).toBe("Dezember 2026");
    expect(text).toContain("Stand der Methodik: Dezember 2026");
  });

  it("nennt die Regel zu vermögenswirksamen Leistungen in einem Satz, aus der Konstante der Rechnung", () => {
    expect(VL_PUNKTE).toBe(0.5);
    const text = nb(zeige().textContent);
    expect(text).toContain("Hat ein Depot belegt vermögenswirksame Leistungen, steht seine Note 0,5 Punkte höher, angezeigt höchstens 5,0.");
    expect(text.match(/vermögenswirksam/gi)?.length).toBe(2);
  });

  it("hat je Vergleich einen Abschnitt mit Anker, Zahl der Anbieter und CSV", () => {
    const c = zeige();
    for (const v of VERGLEICHE_DE) {
      const abschnitt = c.querySelector(`#tabelle-${v.id}`)!;
      expect(abschnitt, v.id).not.toBeNull();
      const n = rangfolge(v.liste, v.kategorie, { finanzMax: v.max }).gerankt.length;
      expect(abschnitt.querySelectorAll("details")).toHaveLength(n);
      expect(nb(abschnitt.querySelector("h3")?.textContent)).toContain(`${n} Anbieter`);
      expect(nb(abschnitt.querySelector("button")?.textContent)).toBe("CSV herunterladen");
    }
  });

  it("Depot: die Liste beginnt mit S Broker und flatex, die Tabelle zeigt Kriterium, Wert, Punkte und Quelle mit Link und Stand, darunter der Rechenweg", () => {
    const c = zeige();
    const depot = c.querySelector("#tabelle-depot")!;
    const karten = [...depot.querySelectorAll("details")];
    expect(nb(karten[0].querySelector("summary")?.textContent)).toBe("Platz 1: S Broker Direkt-Depot, Note 4,61");
    expect(nb(karten[1].querySelector("summary")?.textContent)).toBe("Platz 2: flatex Depot, Note 4,59");
    expect(karten.some((k) => /Trading 212/.test(k.textContent ?? ""))).toBe(false);
    // Die Tabelle steht im ausgelieferten HTML, auch zugeklappt (für Google und KI-Suchen lesbar).
    expect(karten[0].hasAttribute("open")).toBe(false);
    const tabelle = karten[0].querySelector("table")!;
    expect([...tabelle.querySelectorAll('th[scope="col"]')].map((t) => nb(t.textContent))).toEqual(["Kriterium", "Wert", "Punkte", "Quelle"]);
    const zeile = (name: string) => [...tabelle.querySelectorAll("tbody tr")].find((r) => nb(r.querySelector("th")?.textContent) === name)!;
    const zellen = (name: string) => [...zeile(name).querySelectorAll("td")].map((td) => nb(td.textContent));
    expect(zellen("Halal-ETF oder Halal-Fonds").slice(0, 2)).toEqual(["11 von 12", "10,25 von 12"]);
    expect(zeile("Order, feste Gebühr")).not.toBeUndefined();
    expect(zellen("Note")[1]).toBe("4,61 von 5");
    const link = tabelle.querySelector("tbody a")!;
    expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    expect(nb(tabelle.textContent)).toMatch(/Stand \d{2}\.\d{2}\.\d{4}/);
    const schritte = [...karten[0].querySelectorAll("ol li")].map((l) => nb(l.textContent));
    expect(schritte[0]).toMatch(/^Halal-Teil = 5 × /);
    expect(schritte[1]).toMatch(/^Kosten-Teil = 5 × /);
    expect(schritte[2]).toMatch(/^Note = \(.+\) ÷ 2 = 4,6/);
  });

  it("jeder Anbieter jedes Vergleichs hat seine Tabelle und seinen Rechenweg ohne Klick im HTML", () => {
    const c = zeige();
    const karten = [...c.querySelectorAll("#punkte-je-anbieter details")];
    expect(karten.length).toBeGreaterThan(200);
    for (const k of karten) {
      expect(k.hasAttribute("open"), k.id).toBe(false);
      expect(k.querySelectorAll("table tbody tr").length, k.id).toBeGreaterThan(3);
      expect(k.querySelectorAll("ol li").length, k.id).toBeGreaterThan(0);
    }
  });

  it("die Seite sagt nirgends, dass die Reihenfolge von der Note abweicht, und führt keine Gedankenstriche", () => {
    const text = nb(zeige().textContent);
    for (const verboten of ["weicht", "abweich", "Abweich", "nichts verändert", "Änderungs", "Logbuch"]) expect(text, verboten).not.toContain(verboten);
    expect(text).not.toMatch(/[–—]/);
  });
});

describe("Jeder Vergleich verlinkt auf seine Tabelle", () => {
  const SEITEN: Array<[string, () => JSX.Element, string, string]> = [
    ["Depot", VergleichDepot, "/vergleich/depot", "tabelle-depot"],
    ["ETF-Sparplan", VergleichEtfSparplan, "/vergleich/etf-sparplan", "tabelle-etf-sparplan"],
    ["Girokonto", VergleichGirokonto, "/vergleich/girokonto", "tabelle-girokonto"],
    ["Geschäftskonto", VergleichGeschaeftskonto, "/vergleich/geschaeftskonto", "tabelle-geschaeftskonto"],
    ["Edelmetalle", VergleichEdelmetalle, "/vergleich/edelmetalle", "tabelle-edelmetalle"],
    ["Krypto", VergleichKrypto, "/vergleich/krypto", "tabelle-krypto"],
  ];
  it.each(SEITEN)("%s: ein Link führt auf die Methodik mit dem Anker der eigenen Tabelle", (_, Seite, pfad, anker) => {
    const c = render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    ).container;
    expect(c.querySelector(`a[href="/vergleiche/methodik#${anker}"]`), pfad).not.toBeNull();
    // Der Anker gibt es auf der Methodik-Seite wirklich.
    expect(zeige().querySelector(`#${anker}`), anker).not.toBeNull();
  });
});
