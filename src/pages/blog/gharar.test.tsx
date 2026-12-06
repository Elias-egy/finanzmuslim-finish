import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Gharar, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/Gharar";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L49: /blog/gharar im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. Kein gemessenes Hauptwort. */
describe("/blog/gharar", () => {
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
      <MemoryRouter initialEntries={["/blog/gharar"]}>
        <Gharar />
      </MemoryRouter>,
    ).container;

  it("Kopf: „Was ist Gharar?“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Was ist Gharar? Die unbekannte Komponente im Vertrag");
    pruefeKopf(c, {
      hauptwort: "Was ist Gharar?",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "06.12.2026",
    });
  });

  it("Antwort zuerst: Name der Seite vorn, Name Hourani und Zahl der Depots aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Was ist Gharar?", namen: ["Hourani"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain(`${depotAnzahl} Depots`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist Gharar?",
        "Ist jede Unklarheit im Vertrag verboten?",
        "Ist Risiko dasselbe wie Gharar?",
        "Was sind klassische Beispiele für Gharar?",
        "Was ist der Unterschied zwischen Gharar und Maysir?",
        "Woran erkennst du, was in einem Vertrag unbekannt ist?",
        "Welche vier Fragen helfen bei jedem Vertrag?",
        "Wann kann ein Gharar-Vertrag erlaubt werden?",
        "Was sagt Hourani zu Optionen, Futures und CFDs?",
        "Häufige Fragen zu Gharar",
      ],
      fragenWoertlich: ["Was ist Gharar?"],
    });
  });

  it("Tabelle: nur die Versicherung, wie Hourani sie durchgeht, sechs Fragen", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Frage", "Bei der Versicherung", "Stand"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(6);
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

  it("Links: Money Page, Maysir, Zinsen, Versicherungen, Trading, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/blog/maysir", "/blog/zinsen-im-islam", "/blog/sind-versicherungen-haram", "/blog/trading-forex-cfd"],
      geschwisterMin: 4,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/gharar", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(9);
  });

  it("Alte Fassung ist das Maß: Beispiele der Überlieferung, Risiko ist nicht Gharar, vier Prüffragen und Pflichtversicherung stehen wie alt, keine eigene Einordnung von Optionen als Gharar", () => {
    const t = nb(zeige().textContent);
    for (const w of ["Der Fisch im Wasser", "Das ungeborene Tier", "Der Steinwurf", "Wassermelone", "Verboten ist nicht das Risiko", "Pflichtversicherungen werden milder beurteilt"]) expect(t).toContain(w);
    expect(t).not.toMatch(/verbreiteter Auffassung/i);
  });
});
