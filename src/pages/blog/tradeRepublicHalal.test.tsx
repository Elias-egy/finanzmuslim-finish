import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradeRepublicHalal, { ALTERNATIVEN, DATEN_AUSSAGEN, META, TITEL, TITLE_TAG, TR_ETFS, TR_PLATZ, TR_ZINS_QUELLE } from "./TradeRepublicHalal";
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

  it("B1 Paket 1: Title und H1 beginnen mit dem Hauptwort „Trade Republic halal“, ein H1, Title-Tag unter 60, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITEL).toBe("Trade Republic halal? Was Muslime bei Zinsen und Depot wissen müssen");
    expect(TITLE_TAG).toBe("Trade Republic halal? Zinsen abschalten, 6 Alternativen");
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    pruefeKopf(c, TITEL, TITLE_TAG, META, { jahr: false, aktualisiert: "05.12.2026" });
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

  it("Abschnittsfolge mit den H2 der gemessenen Wörter (B1 Paket 1), ohne „Was Nutzer sagen“ und ohne „Meine Erfahrung“ (offen)", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Trade Republic für Muslime",
      "Was ist Trade Republic?",
      "Was du bei Trade Republic bekommst",
      "Trade Republic Zinsen deaktivieren",
      "Ist Trade Republic halal?",
      "Trade Republic Alternative",
      "Was ist eine gute Trade Republic Alternative für Muslime?",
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
    for (const href of ["/blog/halal-etf", "/vergleich/depot"]) expect(c.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    // B1: die zusammengelegte Seite verlinkt die alte Adresse nicht mehr
    expect(c.querySelector('a[href="/blog/trade-republic-alternative"]')).toBeNull();
  });

  it("B1 Antwort zuerst: der erste Absatz nennt Trade Republic, eine Zahl und verlinkt den Beleg der Zinsseite von Trade Republic", () => {
    const c = zeige();
    const p = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(p.textContent).toContain("Trade Republic");
    expect(p.textContent).toMatch(/\d/);
    expect(TR_ZINS_QUELLE).toMatch(/^https:\/\/traderepublic\.com\//);
    expect(p.querySelector("a")!.getAttribute("href")).toBe(TR_ZINS_QUELLE);
  });

  it("B1 Trade Republic Alternative: Tabelle der sechs Depots vor Trade Republic, die KI-Frage endet mit „?“ und der erste Satz danach ist kürzer als 300 Zeichen", () => {
    const c = zeige();
    expect(ALTERNATIVEN.length).toBe(6);
    const zeilen = [...c.querySelectorAll('[data-liste="tr-alternativen"] tbody tr')];
    expect(zeilen.map((z) => z.querySelector("th")!.textContent)).toEqual(ALTERNATIVEN.map((a) => a.name));
    const ki = c.querySelector("h2#gute-trade-republic-alternative")!;
    expect(ki.textContent!.endsWith("?")).toBe(true);
    const satz = ki.closest("section")!.querySelector("p")!.textContent!.split(/(?<=\.)\s/)[0];
    expect(satz.length).toBeLessThan(300);
    expect(satz).toContain("Trade Republic Alternative");
  });
});
