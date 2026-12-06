import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalKreditOhneZinsen, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/HalalKreditOhneZinsen";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { giroAnzahl, giroOhneDispo, giroOhneZinsen } from "@/data/giroRatgeber";
import { GIRO, MATCH_ZIEL_KONTO, NR_EINS } from "./bankDaten";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W2, Zeile L13: /blog/halal-kredit als Guide im neuen Design (05-system.md Abschnitt 3.5 und 4). */
describe("/blog/halal-kredit", () => {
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
      <MemoryRouter initialEntries={["/blog/halal-kredit"]}>
        <HalalKreditOhneZinsen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Kopf: Hauptwort „Halal Kredit“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Girokonto, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Halal Kredit in 2026: der komplette Guide zum Kredit ohne Zinsen");
    pruefeKopf(c, { hauptwort: "Halal Kredit", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Girokonto", veroeffentlicht: "16.08.2026", aktualisiert: "06.12.2026", jahrInH1: true });
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Halal Kredit", namen: [NR_EINS.name], moneyPage: GIRO });
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toContain(`Platz 1 von ${giroAnzahl} Konten`);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die KI-Frage und die Nebenwörter wörtlich, Absätze kurz, keine Verbotswörter, „islamische Bank“ nur mit der KT Bank", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Ist ein Kredit haram und welche halal Alternativen gibt es?",
        "Warum ist ein Kredit haram?",
        "Ist ein Kredit mit 0 Prozent halal?",
        "Kredit ohne Zinsen halal?",
        "Ist der Ratenkauf beim Händler erlaubt?",
        "Was kostet ein Kredit im Vergleich zum Sparplan?",
        "Wie komme ich zu Auto oder Möbeln, ohne einen Kredit zu nehmen?",
        "Wann ist ein Kauf über die Bank kein Kredit?",
        "Woran erkenne ich Zinsen in einem Angebot?",
        "Gibt es einen islamischen Kredit?",
        "Gibt es in Deutschland einen halal Kredit?",
        "Darf ich in einer Notlage einen Kredit nehmen?",
        "Ich habe schon einen Kredit. Was jetzt?",
        "Welches Girokonto nehme ich statt Dispo und Kredit?",
        "Häufige Fragen",
      ],
      fragenWoertlich: ["Ist ein Kredit haram und welche halal Alternativen gibt es?", "Kredit ohne Zinsen halal?", "Gibt es einen islamischen Kredit?", "Gibt es in Deutschland einen halal Kredit?"],
    });
    const frage = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Ist ein Kredit haram und welche halal Alternativen gibt es?")!;
    const antwort = nb(frage.closest("section")!.querySelector("p")!.textContent);
    const zweiSaetze = antwort.split(/(?<=[.!?])\s+/).slice(0, 3).join(" ");
    expect(zweiSaetze).toContain(NR_EINS.name);
    expect(zweiSaetze).toContain(String(giroAnzahl));
  });

  it("Tabelle der drei vorderen Konten ohne Platz-Spalte, mit Quelle und Stand", () => {
    const c = zeige();
    const tabelle = [...c.querySelectorAll("table")].find((t) => /Kontoführung/.test(t.textContent ?? "") && /Zinsen/.test(t.textContent ?? "") && !/Platz 1 von/.test(t.textContent ?? ""))!;
    expect([...tabelle.querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Konto", "Kontoführung", "Zinsen"]);
    expect([...tabelle.querySelectorAll("th, td")].filter((x) => /Platz|\bvon \d+$/.test(nb(x.textContent)))).toEqual([]);
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(3);
    expect(nb(tabelle.closest("figure")!.textContent)).toContain("Stand 06.12.2026");
  });

  it("Aufrufe: Top 3 der Konten zum Freebie, Selbsttest der Konten, Platz 1 direkt zum Partner, Karte und Schluss zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufe(c, {
      top3Titel: `Meine Top 3 Konten für Muslime aus ${giroAnzahl}`,
      top3Ziel: TOP3_ZIEL_KONTO,
      matchTitel: selbsttestTitel("konto", giroAnzahl),
      matchZiel: MATCH_ZIEL_KONTO,
      einsTitel: `Platz 1 von ${giroAnzahl} Konten: ${NR_EINS.name}`,
      einsZiel: NR_EINS.link!,
      nr1Ziel: NR_EINS.link!,
    });
    for (const sel of ['[data-vorlage="schluss-aufruf"]', '[data-vorlage="aufruf-rechts"]']) {
      expect(nb(c.querySelector(sel)!.textContent), sel).toContain("Spar statt Kredit: keine Zinsen, kein Dispo, für jeden kostenlos");
    }
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
  });

  it("Links: Money Page, Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [GIRO, "/blog/ratenzahlung-haram", "/blog/auto-kaufen-ohne-zinsen", "/blog/haus-kaufen-ohne-zinsen", "/blog/zinsen-im-islam", "/blog/islamische-bank-deutschland", "/blog/kreditkarte-halal"],
      geschwisterMin: 4,
    });
    expect(c.querySelector('a[href="/blog/auto-kaufen-ohne-zinsen-halal"]')).toBeNull();
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization, VideoObject; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/halal-kredit", faqFragen: FRAGEN.map((f) => f.frage) });
    expect([...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent).join("")).toContain('"VideoObject"');
  });

  it("Inhalt: Rechner Kredit oder Sparplan, Geldbild und Video bleiben, Zahlen aus den Daten", () => {
    const c = zeige();
    expect(c.querySelector('[data-vorlage="rechner-kredit-sparplan"]')).not.toBeNull();
    expect(nb(text(c).querySelector('figure svg[role="img"]')!.getAttribute("aria-label"))).toMatch(/^Kredit: Die Bank gibt dir heute 10\.000 €/);
    expect(c.querySelector('button[aria-label^="Video abspielen"]')).not.toBeNull();
    const t = nb(text(c).textContent);
    expect(t).toContain(`${giroOhneZinsen} von ${giroAnzahl} Konten`);
    expect(t).toContain(`Bei ${giroOhneDispo} wird dir nach der Eröffnung kein Dispo eingeräumt`);
  });
});
