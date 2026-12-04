import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradeRepublicHalal, { DATEN_AUSSAGEN, META, TITEL, TITLE_TAG, TR_ETFS, TR_PLATZ } from "./TradeRepublicHalal";
import { nbsp, pruefeAufrufe, pruefeBilderUndLinks, pruefeKopf, pruefeText } from "./musterPruefung";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, tradeRepublic } from "@/data/depotRatgeber";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/** SEO103 Nacht: Muster „Erfahrung“ C5 nach ENDSYSTEM.md 2.4. */
describe("/blog/trade-republic-halal", () => {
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
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/trade-republic-halal"]}>
        <TradeRepublicHalal />
      </MemoryRouter>,
    ).container;
  const tr = tradeRepublic as RohAnbieter;

  it("M15: kein eigenes Halal-Urteil im Einstieg, der belegte Satz aus den Daten steht erst unter „Kurz gesagt“", () => {
    const c = zeige();
    expect(c.textContent).not.toMatch(/hängt nicht an der App/);
    expect(c.querySelector('[data-vorlage="beitragstext"] p')!.textContent).not.toContain(DEPOT_HALAL_SATZ);
  });

  it("Titel wortgleich die Karte C5, ein H1, Title-Tag unter 60 mit der Frage vorn, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITEL).toBe("Ist Trade Republic halal? Erfahrungen 2026 mit Zinsen, Kosten und Halal ETFs");
    expect(TITLE_TAG.startsWith("Ist Trade Republic halal?")).toBe(true);
    pruefeKopf(c, TITEL, TITLE_TAG, META);
    // SEO104: das Erfahrungsbild, EIN Querformat-Bild aus einer Datei (Elias SEO103-04), Teilen-Bild dasselbe
    const bild = c.querySelector('[data-vorlage="beitragskopf"] [data-vorlage="titelbild-foto"]')!;
    expect(bild.getAttribute("src")).toBe("/bilder/blog/trade-republic-halal/titelbild.jpg");
    expect(bild.getAttribute("alt")).toMatch(/Trade Republic/);
    expect(c.querySelectorAll('[data-vorlage="beitragskopf"] img').length).toBe(2); // Titelbild und Foto von Elias
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/trade-republic-halal/titelbild.jpg");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen, Zahlen aus dem Depot-Vergleich", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
    const e = anzahl(tr, "halalEtfsFonds")!;
    expect(TR_ETFS.length).toBe(e.x);
    const c = zeige();
    const zeilen = [...c.querySelectorAll("table tbody tr")].map((r) => nbsp(r.textContent));
    expect(zeilen[0]).toContain("Depot 0 €, ETF-Sparplan 0 €, Order 1 €");
    expect(zeilen[1]).toContain("abschaltbar");
    expect(zeilen.join("|")).toContain(`${TR_PLATZ} von ${depotAnzahl}`);
    expect([...c.querySelectorAll('ul[data-liste="tr-etfs"] li')].map((l) => l.textContent)).toEqual(TR_ETFS);
  });

  it("Abschnittsfolge nach ENDSYSTEM 2.4 c, ohne „Was Nutzer sagen“ und ohne „Meine Erfahrung“ (offen)", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Trade Republic für Muslime",
      "Was ist Trade Republic?",
      "Was du bei Trade Republic bekommst",
      "Passt Trade Republic zu dir als Muslim?",
      "Alternativen aus unserem Vergleich",
      "Fazit",
      "Häufige Fragen zu Trade Republic und halal",
    ]);
    expect(c.textContent).not.toMatch(/Meine Erfahrung|Was Nutzer sagen/);
  });

  it("Aufrufe, Links, Bilder und Text nach der Prüfliste", () => {
    const c = zeige();
    pruefeAufrufe(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    // Elias SEO103-05: Top 3 ohne Zeile; der Platz von Trade Republic steht im Text
    expect(c.querySelector('[data-vorlage="aufruf-block"]')!.textContent).not.toContain("steht bei uns auf Platz");
    expect(c.querySelector('[data-vorlage="beitragstext"]')!.textContent).toContain(`liegt Trade Republic auf Platz ${TR_PLATZ} von`);
    for (const href of ["/blog/halal-etf", "/blog/trade-republic-alternative", "/vergleich/depot"]) expect(c.querySelector(`a[href="${href}"]`), href).not.toBeNull();
  });
});
