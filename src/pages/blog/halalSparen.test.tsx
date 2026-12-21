import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalSparen, { DATEN_AUSSAGEN, FRAGEN, JUSTETF_GELDMARKT, KT_BETEILIGUNGSKONTO, META, TITEL, TITLE_TAG } from "@/pages/wissen/HalalSparen";
import GirokontoOhneZinsen from "@/pages/wissen/GirokontoOhneZinsen";
import { kursStand } from "@/lib/kurse";
import { giroAnzahl } from "./bankDaten";
import { nb, ohneKarte, ohneQuellen, pruefeAntwortZuerst, pruefeAufbau, pruefeBrueckeGiro, pruefeKopf, pruefeLinks, pruefeQuellenGelehrte, pruefeSchema, quellenText } from "./wissenPruefung";

/** GS1 Nr. 8 (13.12.2026): /blog/halal-sparen im Muster Wissensbeitrag mit Brücke zum Girokonto (Hauptwort „halal sparen“, Google-Test D27 verschieden von „halal investieren“). */
describe("/blog/halal-sparen", () => {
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
  const zeige = (Seite: () => JSX.Element = HalalSparen, pfad = "/blog/halal-sparen") =>
    render(
      <MemoryRouter initialEntries={[pfad]}>
        <Seite />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Halal sparen“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Girokonto, Jahr in der H1", () => {
    const c = zeige();
    pruefeKopf(c, { hauptwort: "Halal sparen", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Girokonto", veroeffentlicht: "13.12.2026", aktualisiert: "13.12.2026", jahrInH1: true });
    expect(TITEL).toBe("Halal sparen 2026: wohin mit dem Geld ohne Tagesgeld und Sparbuch");
    expect(TITLE_TAG).not.toMatch(/Hourani/);
    expect(META).not.toMatch(/Hourani/);
  });

  it("Antwort zuerst: Hook, dann die Antwort mit dem Hauptwort, die Money Page Girokonto im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Halal sparen", namen: [], moneyPage: "/vergleich/girokonto" });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain("Tagesgeld, Festgeld und Sparbuch lässt du weg");
    expect(erste).toContain("Notgroschen");
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.nextElementSibling!.textContent)).toContain(`${giroAnzahl} Girokonten`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, Nebenwörter wortgleich, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist an Tagesgeld, Festgeld und Sparbuch das Problem?",
        "Wo parke ich meinen Notgroschen ohne Zinsen?",
        "Gibt es ein halal Sparkonto oder ein zinsfreies Sparbuch?",
        "Welche Tagesgeld Alternative gibt es für Muslime?",
        "Ist Gold eine Rücklage ohne Zinsen?",
        "Wohin mit Geld, das du lange nicht brauchst?",
        "Warum ist ein Geldmarkt-ETF kein Ersatz für Tagesgeld?",
        "Häufige Fragen zum Sparen ohne Zinsen",
      ],
      fragenWoertlich: ["Gibt es ein halal Sparkonto oder ein zinsfreies Sparbuch?", "Welche Tagesgeld Alternative gibt es für Muslime?", "Wo parke ich meinen Notgroschen ohne Zinsen?"],
    });
  });

  it("Wörter: halal sparen, sparen ohne zinsen und sparkonto ohne zinsen stehen hier, „ist tagesgeld haram“ und „tagesgeld halal“ bleiben auf der Giro-Seite (D36)", () => {
    const t = nb(zeige().textContent).toLowerCase();
    expect(t).toContain("halal sparen");
    expect(t).toContain("sparen ohne zinsen");
    expect(t).toContain("sparkonto ohne zinsen");
    expect(t).toContain("halal sparkonto");
    expect(t).toContain("zinsfreies sparbuch");
    expect(t).not.toMatch(/ist tagesgeld (oder ein sparkonto )?haram/);
    expect(t).not.toContain("tagesgeld halal");
    expect(t).not.toContain("tagesgeld haram");
  });

  it("D36: die Giro-Seite führt „sparkonto ohne zinsen“ nicht mehr, sie verweist hierher", () => {
    const c = zeige(GirokontoOhneZinsen, "/blog/girokonto-ohne-zinsen");
    const t = nb(c.textContent).toLowerCase();
    expect(t).not.toContain("sparkonto ohne zinsen");
    expect(t).not.toContain("sparen ohne zinsen");
    expect(c.querySelector('a[href="/blog/halal-sparen"]')).not.toBeNull();
  });

  it("Tabellen: Wohin mit welchem Geld (5 Zeilen) und die drei Bausteine mit Kosten und Wertänderung je Baustein", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    const kopf = (t: Element) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent));
    expect(kopf(tabellen[0])).toEqual(["Wofür", "Wohin", "Warum"]);
    expect(kopf(tabellen[1])).toEqual(["Baustein", "Kosten im Jahr", "1 Jahr", "5 Jahre"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(5);
    expect(tabellen[1].querySelectorAll("tbody tr").length).toBe(3);
    expect(nb(tabellen[1].parentElement!.textContent)).toContain(kursStand);
  });

  it("Aufrufe (SEO118-09): Brücke zum Girokonto mit genau einem Top-3-Block, rechts derselbe Satz, im Schluss der Grund und der Knopf zu Platz 1", () => {
    const c = zeige();
    pruefeBrueckeGiro(c, { anteilMin: 0.15, anteilMax: 0.5 });
    // Die Brücke steht bei „Wo parke ich meinen Notgroschen ohne Zinsen?“ im ersten Drittel bis zur Hälfte, nicht am Ende
    const h2 = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Wo parke ich meinen Notgroschen ohne Zinsen?")!;
    expect(h2.parentElement!.querySelector('[data-vorlage="bruecke-girokonto"]')).not.toBeNull();
  });

  it("Belege: KT BeteiligungsKonto nur mit den Worten der Bank, Geldmarkt-ETF nur als Bauart, kein eigenes Urteil, kein „laut“", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    expect(t).toContain("Islamrechtlich geprüft und zertifiziert.");
    expect(t).toContain("nicht der gesetzlichen Einlagensicherung");
    expect(t).toContain("Ein Urteil von Gelehrten zu Geldmarkt-ETFs habe ich nicht gefunden.");
    expect(c.querySelector(`a[href="${KT_BETEILIGUNGSKONTO}"]`)).not.toBeNull();
    expect(c.querySelector(`a[href="${JUSTETF_GELDMARKT}"]`)).not.toBeNull();
    expect(t).not.toMatch(/laut\s/);
    // kein Halal-Urteil über Anbieter oder Produkte im eigenen Namen
    expect(t).not.toMatch(/ist halal\b|sind halal\b|ist haram\b|sind haram\b/);
    expect(ohneQuellen(c)).not.toMatch(/Hourani/);
  });

  it("Links: Money Page, Geschwister, nur Adressen, die es gibt, Linktexte gleich dem Titel der Zielseite", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [
        "/vergleich/girokonto",
        "/vergleich/edelmetalle",
        "/vergleich/depot",
        "/blog/girokonto-ohne-zinsen",
        "/blog/zinsen-im-islam",
        "/blog/islamische-bank-deutschland",
        "/blog/kt-bank-erfahrungen",
        "/blog/halal-gold-kaufen",
        "/blog/goldsparplan",
        "/blog/halal-etf",
      ],
      geschwisterMin: 6,
    });
    expect(nb(c.querySelector('a[href="/blog/girokonto-ohne-zinsen"]')!.textContent)).toBe("Girokonto ohne Zinsen in 2026: der komplette Guide für Muslime");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/halal-sparen", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Quellen: der Gelehrte nur als „Sheikh Ibrahim Hourani, ilmCast“ im Abschnitt, KT Bank und justETF mit Stand, höchstens 8 Zeilen", () => {
    const c = zeige();
    pruefeQuellenGelehrte(c);
    const q = quellenText(c);
    expect(q).toContain("Produktseite des KT BeteiligungsKontos der KT Bank");
    expect(q).toContain("Ratgeber zum Tagesgeld-ETF von justETF");
    expect(c.querySelectorAll('[data-vorlage="quellen"] li').length).toBeLessThanOrEqual(8);
    expect(ohneQuellen(c)).not.toMatch(/Hourani/);
  });

  it("Zahlen: kein Eurobetrag von Hand außer „ab 200 €“ der KT Bank, Prozente nur je Baustein aus den Daten", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    expect([...t.matchAll(/\d[\d.,]*\s?(?:€|Euro\b)/g)].map((m) => nb(m[0])).filter((x) => x !== "200 €")).toEqual([]);
    expect(t).toMatch(/Yahoo Finance/);
    expect(t).not.toMatch(/Bankkont/);
  });
});
