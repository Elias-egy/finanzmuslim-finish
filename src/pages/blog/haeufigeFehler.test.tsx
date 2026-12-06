import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HaeufigeFehler, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/HaeufigeFehler";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L50: /blog/haeufige-fehler im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. Kein gemessenes Hauptwort. */
describe("/blog/haeufige-fehler", () => {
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
  const nr1 = topDrei()[0];
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/haeufige-fehler"]}>
        <HaeufigeFehler />
      </MemoryRouter>,
    ).container;

  it("Kopf: „Die häufigsten Fehler beim halal investieren“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Die häufigsten Fehler beim halal investieren");
    pruefeKopf(c, {
      hauptwort: "Die häufigsten Fehler beim halal investieren",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "06.12.2026",
    });
  });

  it("Antwort zuerst: Titel vorn, Name Hourani und Zahl der Depots aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Die häufigsten Fehler beim halal investieren", namen: ["Hourani"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain(`${depotAnzahl} Depots`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, sieben Fehler, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Warum kommt der Dispo vor dem Investieren?",
        "Reicht es, wenn Islamic im Namen steht?",
        "Warum reicht eine einzelne Aktie nicht?",
        "Was ist mit dem Verrechnungskonto neben dem Depot?",
        "Warum gehört das Reinigen der Erträge dazu?",
        "Wann wird die Zakat auf dein Vermögen fällig?",
        "Darfst du einen Neukundenbonus mitnehmen?",
        "Häufige Fragen zu Fehlern beim halal investieren",
      ],
      fragenWoertlich: [],
    });
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest der Depots, Platz 1 direkt zum Partner, Karte und Schluss zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufe(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      einsTitel: `Platz ${nr1.platz} von ${depotAnzahl} Depots: ${nr1.anbieter.name}`,
      einsZiel: nr1.anbieter.link!,
      nr1Ziel: nr1.anbieter.link!,
    });
    expect(nb(c.querySelector('[data-vorlage="aufruf-block"][data-form="eins"]')!.textContent)).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
  });

  it("Links: Money Page, Dispo, ETF, Aktien, Girokonto, Reinigen, Rechner, Nisab, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [
        "/vergleich/depot",
        "/blog/dispo-und-schulden",
        "/blog/halal-etf",
        "/blog/sind-aktien-haram",
        "/blog/girokonto-ohne-zinsen",
        "/blog/ertraege-reinigen",
        "/bereinigungsrechner",
        "/zakat-rechner",
        "/blog/nisab",
      ],
      geschwisterMin: 6,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/haeufige-fehler", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Der alte Text ohne Quelle ist weg: kein Warten, keine Rücklage von drei bis sechs Monaten, keine Rendite der letzten Jahre, keine Beispiele zu Cannabis und Rüstung, keine Zahl Zwölf, kein Inflationsrechner", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Waschmaschine|drei bis sechs|Cannabis|Rüstungskonzern|Buchverlust|Zwölf|zwölf|Inflationsrechner|Freibrief/);
    expect(c.querySelectorAll("h2").length).toBe(9);
  });
});
