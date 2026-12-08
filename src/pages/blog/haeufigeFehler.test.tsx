import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HaeufigeFehler, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/HaeufigeFehler";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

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
      titleHauptwort: "Häufige Fehler beim halal investieren",
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "06.12.2026",
    });
  });

  it("Antwort zuerst: Titel vorn, Name Hourani und Zahl der Depots aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Die häufigsten Fehler beim halal investieren", namen: ["Dispo"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain(`${depotAnzahl} Depots`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, vier Abschnitte mit zwölf Fehlern wie alt (H3), Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Welche Fehler passieren, bevor du überhaupt anlegst?",
        "Welche Fehler passieren bei der Auswahl?",
        "Welche Fehler passieren nach dem Kauf?",
        "Welche Fehler passieren neben dem Depot?",
        "In welcher Reihenfolge räumst du die Fehler ab?",
        "Häufige Fragen zu Fehlern beim halal investieren",
      ],
      fragenWoertlich: [],
    });
    expect([...c.querySelectorAll('h3[id^="fehler-"]')].length).toBe(12);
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
        "/blog/girokonto-ohne-zinsen",
        "/blog/ertraege-reinigen",
        "/bereinigungsrechner",
        "/zakat-rechner",
        "/blog/nisab",
      ],
      geschwisterMin: 4,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/haeufige-fehler", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Religiöse Aussagen wie alt: keine neue Aussage zur Mehrheit der Gelehrten, kein Allahu a'lam, kein Mahr", () => {
    const t = nb(zeige().textContent);
    expect(t).not.toMatch(/Großteil|Meinung Nummer|Allahu|Mahr|Armreife|AAOIFI/);
    expect(t).toContain("ist gehalten, damit zu tilgen");
    expect(t).toContain("ist aber ein Zuschlag auf dein Guthaben, und damit dasselbe wie Zins");
    expect(t).not.toMatch(/Cannabis|Rüstungskonzern/);
    expect(t).not.toContain("dient ausschließlich zu Bildungszwecken");
    expect(t).not.toContain("weder Anlageberatung noch Fatwa");
    expect(t).not.toContain("gibt Positionen von Sheikh Ibrahim Hourani wieder");
    expect(t).toContain("Zu früh zu zahlen ist unproblematisch, zu spät nicht.");
    expect(t).not.toContain("Kein Gelehrter würde dich tadeln");
  });

  it("Hourani sparsam (SEO110-01): keine Folge, keine Zeitangabe im sichtbaren Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|von Minute|ilmCast, Folge/);
    expect((t.match(/Hourani/g) ?? []).length).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
