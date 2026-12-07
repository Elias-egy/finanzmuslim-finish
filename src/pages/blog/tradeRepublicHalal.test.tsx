import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradeRepublicHalal, { ALTERNATIVEN, DATEN_AUSSAGEN, META, TITEL, TITLE_TAG, TR_ETFS, TR_PLATZ, TR_ZINS_QUELLE } from "./TradeRepublicHalal";
import { nbsp, pruefeAufrufe, pruefeBilderUndLinks, pruefeKopf, pruefeText } from "./musterPruefung";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { kreditSache, zinsHinweis } from "@/data/zinsHinweise";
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

  it("SEO107 Z04: Title, H1 und erster Satz beginnen mit dem Hauptwort „Trade Republic Zinsen deaktivieren“, ein H1, Title-Tag unter 60 ohne Jahr, Jahr in der H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITEL).toBe("Trade Republic Zinsen deaktivieren: ist Trade Republic 2026 dann halal?");
    expect(TITLE_TAG).toBe("Trade Republic Zinsen deaktivieren: ist es dann halal?");
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(TITEL.startsWith("Trade Republic Zinsen deaktivieren")).toBe(true);
    expect(c.querySelector('[data-vorlage="beitragstext"] p')!.textContent!.startsWith("Trade Republic Zinsen deaktivieren:")).toBe(true);
    pruefeKopf(c, TITEL, TITLE_TAG, META, { aktualisiert: "07.12.2026" });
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
      "Gibt es eine Trade Republic Alternative mit mehr Halal ETFs?",
      "Welche Trade Republic Alternative passt zu dir?",
      "Was ist eine gute Trade Republic Alternative für Muslime?",
      "Fazit",
      "Häufige Fragen zu Trade Republic und halal",
      "Quellen",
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
    for (const href of ["/blog/halal-etf", "/blog/halal-investieren", "/vergleich/depot"]) expect(c.querySelector(`a[href="${href}"]`), href).not.toBeNull();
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
    const alt = c.querySelector('[data-liste="tr-alternativen"]')!;
    expect([...alt.querySelectorAll("thead th")].map((th) => nbsp(th.textContent))).toEqual(["Depot", "Halal ETFs und Fonds", "Order"]);
    expect([...alt.querySelectorAll("th, td")].filter((x) => /Platz/.test(nbsp(x.textContent)))).toEqual([]);
    expect(nbsp(alt.querySelector("figure")!.textContent)).toContain("Stand 06.12.2026");
    const ki = c.querySelector("h2#gute-trade-republic-alternative")!;
    expect(ki.textContent!.endsWith("?")).toBe(true);
    const satz = ki.closest("section")!.querySelector("p")!.textContent!.split(/(?<=\.)\s/)[0];
    expect(satz.length).toBeLessThan(300);
    expect(satz).toContain("Trade Republic Alternative");
  });

  // SEO107 Z04: ki_fragen der Bauliste als Frage, Antwort im ersten Satz unter 300 Zeichen, Anfang der Seite wortgleich das Hauptwort
  it("SEO107 Z04: die KI-Fragen stehen wörtlich, der erste Satz der Antwort ist kürzer als 300 Zeichen, die Frage zu den Zinsen trägt die Antwort „Ja“ nur mit dem Beleg", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')];
    const frage = h3.find((h) => h.textContent === "Kann ich bei Trade Republic die Zinsen ausschalten?")!;
    expect(frage).toBeDefined();
    const antwort = frage.nextElementSibling!.textContent ?? "";
    expect(antwort.split(/(?<=\.)\s/)[0].length).toBeLessThan(300);
    expect(antwort.startsWith("Ja, das geht in der App.")).toBe(DATEN_AUSSAGEN.zinsenNurAufWunsch);
    expect(h3.find((h) => h.textContent === "Ist Trade Republic halal?")).toBeDefined();
    // Die Aussage zu den Zinsen im ersten Satz hängt am Link auf die Zinsseite von Trade Republic
    const erster = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erster.textContent).toContain("Ja, das geht in der App. Auf der Zinsseite von Trade Republic steht, dass Zinsen erst laufen, wenn du sie selbst einschaltest");
    expect(erster.textContent!.length).toBeLessThan(300);
  });

  // B3 (Prüfung 8, M2): was die alte Seite /blog/trade-republic-alternative hatte, zurück in der Bauart der Bestenlisten, alles aus den Daten
  it("B3 M2: je Alternative ein Eintrag mit Partnerlink aus den Daten (Trading 212 ohne Partner zum Depot-Vergleich), dem Zins-Satz aus den Daten und den flatex-Auflagen", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll('[data-vorlage="beitragstext"] article[data-vorlage="eintrag"]')];
    expect(artikel.length).toBe(ALTERNATIVEN.length);
    ALTERNATIVEN.forEach((a, i) => {
      const t = nbsp(artikel[i].textContent);
      expect(artikel[i].querySelector("h3")!.textContent).toBe(`${String(i + 1).padStart(2, "0")}. ${a.name}`);
      // was dort mit Zinsen ist und was du einstellst: der Satz aus den Daten (zinsHinweise.ts, Beleg des Anbieters in quellen.zinsfreiAbStart)
      const zins = zinsHinweis("depot", a);
      expect(zins, a.id).toBeTruthy();
      expect(t, a.id).toContain(zins!);
      if (a.werte.kreditAbStart === "teils" && kreditSache(a)) expect(t, a.id).toContain(kreditSache(a)!);
      expect(t, a.id).toContain(`Platz ${depotReihe.findIndex((x) => x.id === a.id) + 1} von ${depotAnzahl}`);
      const name = artikel[i].querySelector("p a")!;
      if (a.link) {
        expect(name.getAttribute("href"), a.id).toBe(a.link);
        expect(name.getAttribute("rel"), a.id).toBe("sponsored nofollow");
        expect(name.textContent, a.id).toBe(`${a.name}*`);
      } else {
        expect(name.getAttribute("href"), a.id).toBe("/vergleich/depot");
      }
    });
    // flatex (financeAds, 30.11.2026): kein „am besten für“, Pflicht-Fußnoten, Risikohinweis am Link in Textgröße, nur einmal
    const flatex = artikel.find((a) => a.querySelector("h3")!.textContent!.includes("flatex"));
    if (flatex) {
      const f = nbsp(flatex.textContent);
      expect(f).toMatch(/Was Muslime an flatex mögen könnten:/);
      expect(f).not.toMatch(/Am besten für/);
      expect(f).toContain("exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs");
      expect(f).toContain("zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten");
      const link = flatex.querySelector('a[href="/out/flatex"]')!;
      expect(link.closest("p")!.querySelector("[data-flatex-risiko]")!.textContent).toBe("Investieren birgt Verlustrisiken.");
      expect(c.querySelectorAll("[data-flatex-risiko]").length).toBe(1);
    }
    // die Tabelle springt zu den Einträgen
    const zeilen = [...c.querySelectorAll('[data-liste="tr-alternativen"] tbody tr th a')];
    expect(zeilen.map((z) => z.getAttribute("href"))).toEqual(artikel.map((a) => `#${a.id}`));
    // kein Kleingedrucktes „ab 500 €: 0 €“ in Tabelle und Einträgen
    expect(nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent)).not.toMatch(/ab [\d.]+ ?€: ?0/);
  });

  it("B3 M2: der Depot-Vergleich ist nach der Antwort im Einstieg, in der Mitte der Liste, in der Antwort auf die KI-Frage und im Fazit verlinkt", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const absaetze = [...text.querySelectorAll(":scope p")];
    // Einstieg: der zweite Absatz mit Elias' freigegebenem Satz
    expect(nbsp(absaetze[1].textContent)).toContain("Das beste Depot, um als Muslim langfristig ein gutes Portfolio aufzubauen, findest du im Halal Depot Vergleich.");
    expect(absaetze[1].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(nbsp(absaetze[1].textContent)).not.toContain("Hier steht, was das für dich heißt");
    // Mitte: Satz-Aufruf nach dem dritten Eintrag
    const satz = text.querySelector('[data-vorlage="aufruf-satz"]')!;
    expect(satz.querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(satz.closest("section")!.querySelector("h2")!.id).toBe("trade-republic-alternative");
    // KI-Frage und Fazit
    for (const id of ["gute-trade-republic-alternative", "fazit"]) {
      expect(c.querySelector(`h2#${id}`)!.closest("section")!.querySelector('a[href="/vergleich/depot"]'), id).not.toBeNull();
    }
    // keine gestrichene Aufruf-Bauart
    expect(nbsp(text.textContent)).not.toMatch(/Den ganzen Vergleich findest du|zeigt der Vergleich|findest du unter/);
  });

  it("B3 M2: „Welche Trade Republic Alternative passt zu dir?“, Apps und zwei Fragen der alten Seite, Aussagen aus den Daten, ItemList im Schema", () => {
    const c = zeige();
    const welche = nbsp(c.querySelector("h2#welche-alternative-passt")!.closest("section")!.textContent);
    expect(welche).toMatch(/Du willst möglichst viele Halal ETFs: \S/);
    expect(welche).toMatch(/Du willst die kleinste Order: Bei .* kostet sie [\d,]+ €/);
    expect(welche).toContain("Du willst auch Sukuk:");
    expect(c.querySelector("h3#apps-wie-trade-republic")).not.toBeNull();
    const fragen = [...c.querySelectorAll("h3")].map((h) => h.textContent);
    expect(fragen).toContain("Zahlt eine Trade Republic Alternative Zinsen?");
    expect(fragen).toContain("Kann ich Trade Republic behalten und ein zweites Depot eröffnen?");
    expect(nbsp(c.textContent)).not.toMatch(/Depotübertrag/);
    // Seo.tsx schreibt das Schema als Liste mit einem @graph-Objekt (Skill seo-beitrag, SEO68)
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const liste = knoten.find((x: { "@type": string }) => x?.["@type"] === "ItemList");
    expect(liste.itemListElement.map((x: { name: string }) => x.name)).toEqual(ALTERNATIVEN.map((a) => a.name));
  });
});
