import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalInvestieren, { DATEN_AUSSAGEN, ETFS, META, TITEL, TITLE_TAG } from "./HalalInvestieren";
import { nbsp, pruefeBilderUndLinks, pruefeKopf, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { beitragName } from "@/data/wissenBeitraege";
import { ANKER_OESTERREICH, ANKER_VERGLEICH } from "@/data/ankertexte";
import { pruefeAntwortZuerst } from "./wissenPruefung";

/** SEO103 Nacht: Muster „Kompletter Guide“ D7 nach ENDSYSTEM.md 2.5 Vorlage 1. */
describe("/blog/halal-investieren", () => {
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
      <MemoryRouter initialEntries={["/blog/halal-investieren"]}>
        <HalalInvestieren />
      </MemoryRouter>,
    ).container;

  it("M17: „Islamic“ im Namen ist kein Erkennungszeichen, der Text verweist auf die geprüfte Liste", () => {
    const c = zeige();
    expect(c.textContent).not.toMatch(/Du erkennst ihn meist/);
    expect(c.textContent).toContain(`Welche geprüft sind, steht in unserer Liste unter ${beitragName("/blog/halal-etf")}`);
  });

  it("Titel wortgleich die Karte D7, ein H1, Title-Tag unter 60 und mit „Halal investieren“ vorn, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITEL).toBe("Halal investieren in 2026: der komplette Guide für Anfänger");
    expect(TITLE_TAG.startsWith("Halal investieren")).toBe(true);
    // SEO117 R4 (funnel-landkarte Rang 22): „islamkonform“ (GSC 173) und „Geld anlegen“ im Title-Tag; „halal investieren deutschland“ im Text
    expect(TITLE_TAG).toBe("Halal investieren 2026: islamkonform Geld anlegen");
    expect(c.textContent).toContain("Zum halal Investieren in Deutschland kannst du");
    pruefeKopf(c, TITEL, TITLE_TAG, META, { aktualisiert: "09.12.2026" }); // SEO117 Runde 3, Runde 8
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
    expect(ETFS.length).toBe(7);
  });

  it("Abschnittsfolge nach ENDSYSTEM 2.5 c (Vorlage 1): Kurz gesagt, Auf einen Blick, Was ist, So fängst du an, Unterthemen, Checkliste, Was du noch wissen musst, Fragen", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt",
      "Halal investieren auf einen Blick",
      "Was heißt halal oder islamkonform investieren?",
      "Wie kann ich als Muslim investieren?", // GS2 A3
      "Wie fange ich an, halal zu investieren?",
      "Wie viel Geld brauche ich zum Start?",
      "Halal investieren mit 50, 100 oder 500 € im Monat", // SEO117 Runde 3 (wettbewerb-runde3.md, halal investieren Punkt 2)
      "ETF für Anfänger: so funktioniert ein Halal ETF",
      "Aktien für Anfänger: einzelne Halal-Aktien",
      "Gold und islamische Anleihen als Beimischung",
      "Das passende Depot für Anfänger",
      "Checkliste: bevor du anfängst",
      "Was du noch wissen musst",
      "Häufige Fragen zu halal investieren",
      "Quellen",
    ]);
    // SEO118-09: Aufruf 1 (Selbsttest) nach „Auf einen Blick“, Aufruf 2 (Top 3) nach dem Depot-Abschnitt; der frühe Block „Meine Top 3“ ist weg
    const bloecke = [...c.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.length).toBe(2);
    const vor = (h: string, b: Element) => Boolean(c.querySelector(`#${h}`)!.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(vor("auf-einen-blick", bloecke[0]) && !vor("was-ist-halal-investieren", bloecke[0])).toBe(true);
    expect(vor("depot-fuer-anfaenger", bloecke[1]) && !vor("checkliste", bloecke[1])).toBe(true);
  });

  it("Tabelle: Kosten zuerst, mehr als zwei Merkmale, Zahlen aus den Daten", () => {
    const c = zeige();
    // SEO117 Runde 3 (halal investieren Punkt 1): Einordnung vor „Passt zu“, die erste Tabelle ist „Auf einen Blick“ (die zweite die Raten-Tabelle).
    const blick = c.querySelector("table")!;
    const kopf = [...blick.querySelectorAll("thead th")].map((t) => t.textContent);
    expect(kopf).toEqual(["Anlage", "Kosten im Jahr", "Zur Auswahl", "Einordnung", "Passt zu"]);
    const zeilen = [...blick.querySelectorAll("tbody tr")].map((r) => nbsp(r.textContent));
    expect(zeilen[0]).toContain("0,30 % bis 0,75 %, 30 € bis 75 €");
    expect(zeilen[0]).toContain("7 ETFs");
    expect(nbsp(c.textContent)).toContain(`${depotOhneZinsen} der ${depotAnzahl} Depots`);
  });

  it("Aufrufe, Links, Bilder und Text nach der Prüfliste", () => {
    const c = zeige();
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    // Titelbild (SEO104, Elias SEO103-01): ein Guide hat das F-Bild, nie die drei Einzelbilder; Teilen-Bild ist das F-Bild als JPG
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-illustration"]')).not.toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
    // Links in die passenden Beiträge
    for (const href of ["/blog/halal-etf", "/vergleich/depot", "/blog/sind-aktien-haram", "/blog/ertraege-reinigen", "/blog/halal-aktien"]) expect(c.querySelector(`a[href="${href}"]`), href).not.toBeNull();
  });

  it("SEO112 (Prüfer B 8, 9, 10): erster Satz mit Hauptwort und Antwort, Depot-Vergleich im ersten Drittel, Halal Aktien verlinkt, „islamkonform investieren“ in einer H2", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Halal investieren heißt", namen: [], moneyPage: "/vergleich/depot" });
    const erster = nbsp(c.querySelector('[data-antwort-zuerst]')!.textContent);
    expect(erster).toContain("Halal investieren heißt, dein Geld in einem Depot ohne Zinsen anzulegen, in geprüfte Anlagen wie einen Halal ETF ab 0,30 % im Jahr.");
    // SEO118-09: die Hook davor spricht den Pain Point an
    expect(nbsp(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime wollen mit dem Investieren anfangen und wissen nicht, wo sie ohne Zinsen starten\. Hier siehst du/);
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent).some((h) => /islamkonform investieren/.test(h ?? ""))).toBe(true);
    expect(c.querySelector('a[href="/blog/halal-aktien"]')!.textContent).toBe(beitragName("/blog/halal-aktien"));
  });

  // SEO118 R10 B5: Gold-ETC-Satz führt in den Edelmetalle-Vergleich, der Depot-Abschnitt nach Österreich, Linktexte gleich Seitenname
  it("SEO118 R10 B5: Links in den Edelmetalle-Vergleich und in den Depot-Vergleich Österreich", () => {
    const c = zeige();
    expect(c.querySelector('a[href="/vergleich/edelmetalle"]')!.textContent).toBe(ANKER_VERGLEICH["/vergleich/edelmetalle"]);
    expect(c.querySelector('a[href="/at/vergleich/depot"]')!.textContent).toBe(ANKER_OESTERREICH["/at/vergleich/depot"]);
  });
});
