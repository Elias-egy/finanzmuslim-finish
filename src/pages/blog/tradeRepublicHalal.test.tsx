import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradeRepublicHalal, { DATEN_AUSSAGEN, META, TITEL, TITLE_TAG, TR_ETFS, TR_GIRO_PLATZ, TR_PLATZ, TR_ZINS_QUELLE } from "./TradeRepublicHalal";
import { NR_EINS as GIRO_NR_EINS, giroAnzahl } from "./bankDaten";
import { nbsp, pruefeBilderUndLinks, pruefeKopf, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { pruefeAntwortZuerst } from "./wissenPruefung";
import { DEPOT_HALAL_SATZ, anzahl, tradeRepublic } from "@/data/depotRatgeber";
import { beitragName } from "@/data/wissenBeitraege";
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
    expect(c.querySelector('[data-vorlage="beitragstext"] p[data-antwort-zuerst]')!.textContent).not.toContain(DEPOT_HALAL_SATZ);
  });

  // SEO117 R4 (funnel-landkarte Rang 14): Name der Adresse „Trade Republic halal“ vorn (Elias SEO69), „Zinsen deaktivieren“ wortgleich dahinter; kein „Erfahrungen“ (Elias entscheidet noch).
  it("SEO117 R4: Title, H1 und erster Satz beginnen mit dem Hauptwort „Trade Republic halal“, „Zinsen deaktivieren“ im Title, ein H1, Title-Tag unter 60, Jahr, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITEL).toBe("Trade Republic halal? Zinsen deaktivieren und Halal ETFs 2026");
    expect(TITLE_TAG).toBe("Trade Republic halal? Zinsen deaktivieren in der App 2026");
    expect(TITLE_TAG).not.toBe(TITEL);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG).toContain("Zinsen deaktivieren");
    expect(TITEL).not.toMatch(/Erfahrung/);
    expect(META.startsWith("Trade Republic halal?")).toBe(true);
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort „Trade Republic halal“, nicht mehr als Einstieg „Trade Republic halal?“
    pruefeAntwortZuerst(c, { hauptwort: "Trade Republic halal", namen: ["Trade Republic"], moneyPage: "/vergleich/depot" });
    expect(nbsp(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Du hast Trade Republic auf dem Handy und fragst dich, ob du das als Muslim nutzen darfst\. Hier siehst du/);
    expect(c.querySelector("p[data-antwort-zuerst]")!.textContent).toMatch(/^Ob Trade Republic halal ist, hängt an den Zinsen\./);
    pruefeKopf(c, TITEL, TITLE_TAG, META, { aktualisiert: "09.12.2026" });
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
    // lesbar für KI: kein Rang in der Tabelle, der Platz steht im Text
    expect(zeilen.join("|")).not.toMatch(/Platz/);
    expect(nbsp(c.querySelector("table")!.closest("figure")!.textContent)).toContain("Stand 06.12.2026");
    expect([...c.querySelectorAll('ul[data-liste="tr-etfs"] li')].map((l) => l.textContent)).toEqual(TR_ETFS);
  });

  it("Abschnittsfolge mit den H2 der gemessenen Wörter (B1 Paket 1), ohne „Was Nutzer sagen“ und ohne „Meine Erfahrung“ (offen)", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Trade Republic für Muslime",
      "Was ist Trade Republic?",
      "Was bekommst du bei Trade Republic?",
      "Wie kannst du bei Trade Republic die Zinsen deaktivieren?",
      "Ist Trade Republic halal?",
      "Wo bekommst du mehr Halal ETFs?",
      "Fazit",
      "Häufige Fragen zu Trade Republic und halal",
      "Quellen",
    ]);
    expect(c.textContent).not.toMatch(/Meine Erfahrung|Was Nutzer sagen/);
  });

  it("Aufrufe, Links, Bilder und Text nach der Prüfliste", () => {
    const c = zeige();
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    // Elias SEO103-05: Top 3 ohne Zeile; der Platz von Trade Republic steht im Text
    expect(c.querySelector('[data-vorlage="aufruf-block"]')!.textContent).not.toContain("steht bei uns auf Platz");
    expect(c.querySelector('[data-vorlage="beitragstext"]')!.textContent).toContain(`liegt Trade Republic auf Platz ${TR_PLATZ} von`);
    for (const href of ["/blog/halal-etf", "/blog/halal-investieren", "/vergleich/depot"]) expect(c.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    // SEO116: die Alternativen stehen auf der eigenen Seite, von hier verlinkt
    expect(c.querySelector('a[href="/blog/trade-republic-alternative"]')).not.toBeNull();
  });

  it("B1 Antwort zuerst: der erste Absatz nennt Trade Republic, eine Zahl und verlinkt den Beleg der Zinsseite von Trade Republic", () => {
    const c = zeige();
    const p = c.querySelector('[data-vorlage="beitragstext"] p[data-antwort-zuerst]')!;
    expect(p.textContent).toContain("Trade Republic");
    expect(p.textContent).toMatch(/\d/);
    expect(TR_ZINS_QUELLE).toMatch(/^https:\/\/traderepublic\.com\//);
    expect(p.querySelector("a")!.getAttribute("href")).toBe(TR_ZINS_QUELLE);
  });

  // SEO107 Z04: ki_fragen der Bauliste als Frage, Antwort im ersten Satz unter 300 Zeichen, Anfang der Seite wortgleich das Hauptwort
  it("SEO107 Z04: die KI-Fragen stehen wörtlich, der erste Satz der Antwort ist kürzer als 300 Zeichen, die Frage zu den Zinsen trägt die Antwort „Ja“ nur mit dem Beleg", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')];
    const frage = h3.find((h) => h.textContent === "Kann ich bei Trade Republic die Zinsen ausschalten?")!;
    expect(frage).toBeDefined();
    const antwort = frage.nextElementSibling!.textContent ?? "";
    expect(antwort.split(/(?<=\.)\s/)[0].length).toBeLessThan(300);
    // SEO117 R1: Nebenwort „trade republic zinsen abschalten“ (Karte trade-republic-halal) wortgleich in der FAQ-Antwort.
    expect(antwort.startsWith("Ja, du kannst die Zinsen in der App abschalten.")).toBe(DATEN_AUSSAGEN.zinsenNurAufWunsch);
    expect(h3.find((h) => h.textContent === "Ist Trade Republic halal?")).toBeDefined();
    // Die Aussage zu den Zinsen im ersten Satz hängt am Link auf die Zinsseite von Trade Republic
    const erster = c.querySelector('[data-vorlage="beitragstext"] p[data-antwort-zuerst]')!;
    // SEO117 R4: die Aussage zum Abschalten steht ohne eigenes Halal-Urteil direkt hinter der Titelfrage, belegt durch die Zinsseite
    expect(erster.textContent).toContain("Die Zinsen deaktivierst du in der App, sie laufen erst, wenn du sie selbst einschaltest (Zinsseite von Trade Republic).");
    expect(erster.textContent!.length).toBeLessThan(300);
  });

  // SEO116: Abgrenzung zu /blog/trade-republic-alternative (Hauptwort „trade republic alternative“, 1.600 Suchen): hier keine Liste, keine H2 mit dem Hauptwort der anderen Seite
  it("SEO116: keine Liste der Alternativen und keine H2 mit „Trade Republic Alternative“, der Abschnitt „Wo bekommst du mehr Halal ETFs?“ führt mit dem Titel der Seite dorthin", () => {
    const c = zeige();
    expect(c.querySelectorAll('article[data-vorlage="eintrag"]').length).toBe(0);
    expect(c.querySelector('[data-liste="tr-alternativen"]')).toBeNull();
    for (const h of c.querySelectorAll("h2, h3")) expect(h.textContent, h.textContent ?? "").not.toMatch(/Trade Republic Alternative|Apps wie Trade Republic/);
    const mehr = c.querySelector("h2#mehr-halal-etfs")!.closest("section")!;
    const link = mehr.querySelector('a[href="/blog/trade-republic-alternative"]')!;
    expect(link.textContent).toBe(beitragName("/blog/trade-republic-alternative"));
    expect(mehr.querySelector('a[href="/vergleich/depot"]')).not.toBeNull();
    expect(nbsp(mehr.textContent)).not.toMatch(/Trading 212/);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((x) => [JSON.parse(x.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    expect(knoten.find((x: { "@type": string }) => x?.["@type"] === "ItemList")).toBeUndefined();
    const fragen = [...c.querySelectorAll("h3")].map((h) => h.textContent);
    expect(fragen).not.toContain("Zahlt eine Trade Republic Alternative Zinsen?");
    expect(fragen).not.toContain("Kann ich Trade Republic behalten und ein zweites Depot eröffnen?");
  });

  it("Einstieg und Fazit führen in den Depot-Vergleich", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const absaetze = [...text.querySelectorAll(":scope p")];
    // SEO118-09: absaetze[0] ist die Hook, [1] die Antwort, [2] der Satz zum Depot-Vergleich
    expect(nbsp(absaetze[2].textContent)).toContain("Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im Halal Depot Vergleich.");
    expect(absaetze[2].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(c.querySelector("h2#fazit")!.closest("section")!.querySelector('a[href="/vergleich/depot"]')).not.toBeNull();
  });

  // SEO118 R10 B1 (bauliste-runde10.md): die Frage zum Girokonto, erster Satz aus den Daten, Platz und Platz 1 aus dem Girokonto-Vergleich, Link mit dem Seitennamen.
  it("SEO118 R10 B1: „Ist das Trade Republic Girokonto halal?“ antwortet aus dem Girokonto-Vergleich und führt mit dem Seitennamen dorthin", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Ist das Trade Republic Girokonto halal?")!;
    expect(h3).toBeDefined();
    const antwort = nbsp(h3.parentElement!.textContent).replace(h3.textContent!, "");
    expect(antwort.startsWith("Beim Trade Republic Girokonto bekommst du keine Zinsen, solange die Zinsfunktion in der App aus ist")).toBe(true);
    expect(nbsp(h3.parentElement!.querySelector("p")!.textContent).split(/(?<=\.)\s/)[0].length).toBeLessThan(300);
    expect(antwort).toContain(`Platz ${TR_GIRO_PLATZ} von ${giroAnzahl}`);
    expect(antwort).toContain(GIRO_NR_EINS.name);
    expect(antwort).not.toMatch(/laut Anbieter|Bankkonto|ist halal|ist haram/);
    const link = h3.parentElement!.querySelector('a[href="/vergleich/girokonto"]')!;
    expect(link.textContent).toBe("Halal Girokonto Vergleich");
    // Schema: die Frage steht auch im FAQPage
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((x) => [JSON.parse(x.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const faq = knoten.find((x: { "@type": string }) => x?.["@type"] === "FAQPage");
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toContain("Ist das Trade Republic Girokonto halal?");
  });
});
