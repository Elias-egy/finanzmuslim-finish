import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import GirokontoOhneZinsen, { FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/GirokontoOhneZinsen";
import { giroOhneZinsen } from "@/data/giroRatgeber";
import { ZINSEN_ABSCHALTEN_FRAGE, zinsenAbschaltenJeBank } from "@/data/kiFragen";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { GIRO, MATCH_ZIEL_KONTO, NR_EINS, giroAnzahl } from "@/pages/blog/bankDaten";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W1, Zeile L06: /blog/girokonto-ohne-zinsen im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/girokonto-ohne-zinsen", () => {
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
      <MemoryRouter initialEntries={["/blog/girokonto-ohne-zinsen"]}>
        <GirokontoOhneZinsen />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Bankkonto, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Girokonto ohne Zinsen: Was du 2026 in zehn Minuten umstellst");
    expect(TITLE_TAG).toBe("Girokonto ohne Zinsen: Was du in zehn Minuten umstellst");
    pruefeKopf(c, {
      hauptwort: "Girokonto ohne Zinsen",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Bankkonto",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "06.12.2026",
      jahrInH1: true,
    });
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Girokonto ohne Zinsen", namen: [NR_EINS.name], moneyPage: GIRO });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain(`${giroOhneZinsen} von ${giroAnzahl} Konten`);
    expect(erste).toContain("laut Anbieter");
  });

  it("Überschriften: jede H2 eine Frage, die drei KI-Fragen der Zeile wörtlich (zwei als H2, eine als FAQ), Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        ZINSEN_ABSCHALTEN_FRAGE,
        "Wie stelle ich mein Girokonto in zehn Minuten um?",
        "Ist Tagesgeld haram und was ist die Alternative?",
        "Darf ich einen Neukundenbonus mitnehmen?",
        "Darf ich bei einer normalen Bank bleiben?",
        "Gibt es eine Bank, die nach islamischen Grundsätzen arbeitet?",
        "Schützt ein Girokonto ohne Zinsen vor Inflation?",
        "Häufige Fragen zum Girokonto ohne Zinsen",
      ],
      fragenWoertlich: [
        "Wie kann ich bei meinem Girokonto die Zinsen abschalten?",
        "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?",
        "Ist Tagesgeld haram und was ist die Alternative?",
      ],
    });
  });

  it("Tabelle: je Bank der Satz aus den Daten, ohne Links, Quellen klein unter der FAQ", () => {
    const c = zeige();
    const zeilen = zinsenAbschaltenJeBank();
    const tabelle = c.querySelector("table")!;
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(zeilen.length);
    expect(tabelle.querySelectorAll("a").length).toBe(0);
    for (const z of zeilen) expect(nb(tabelle.textContent)).toContain(nb(z.satz));
    const quellen = c.querySelector("#quellen-zinsen-je-bank")!;
    for (const z of zeilen) expect(quellen.textContent).toContain(`${z.quelle.titel}, ${z.quelle.stand}`);
    expect(c.querySelector("#faq")!.compareDocumentPosition(quellen) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it("Aufrufe: Top 3 der Konten zum Freebie, Selbsttest der Konten, Platz 1 direkt zum Partner, Karte und Schluss zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufe(c, {
      top3Titel: `Meine Top 3 Konten aus ${giroAnzahl}`,
      top3Ziel: TOP3_ZIEL_KONTO,
      matchTitel: selbsttestTitel("konto", giroAnzahl),
      matchZiel: MATCH_ZIEL_KONTO,
      einsTitel: `Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`,
      einsZiel: NR_EINS.link!,
      nr1Ziel: NR_EINS.link!,
    });
  });

  it("Links: Money Page, Geschäftskonto-Vergleich (Linkplan), Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: [GIRO, "/vergleich/geschaeftskonto", "/vergleich/depot", "/blog/islamische-bank-deutschland", "/blog/dispo-und-schulden", "/inflationsrechner"] });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/girokonto-ohne-zinsen", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(9);
  });

  it("Zahlen: kein Eurobetrag von Hand außer dem Rechenbeispiel der Teuerung und 0 € der Nr. 1 aus den Daten", () => {
    const c = zeige();
    const t = nb(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set(["10.000€", "8.200€", "0€", "300€", "500€"]);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
  });
});
