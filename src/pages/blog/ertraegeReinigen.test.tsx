import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import ErtraegeReinigen, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/ErtraegeReinigen";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { pruefeAufrufeSeo118, pruefeBrueckeDepot } from "./aufrufeSeo118";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L48: /blog/ertraege-reinigen im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/ertraege-reinigen", () => {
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
      <MemoryRouter initialEntries={["/blog/ertraege-reinigen"]}>
        <ErtraegeReinigen />
      </MemoryRouter>,
    ).container;

  it("Kopf: Name der Seite „Dividenden reinigen“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Dividenden reinigen: was du mit Zinsen und Erträgen machst");
    pruefeKopf(c, {
      hauptwort: "Dividenden reinigen",
      titel: TITEL,
      titleTag: TITLE_TAG,
      titleHauptwort: "Erträge reinigen",
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
    });
  });

  it("Antwort zuerst: Name vorn, Hourani und Zahl, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Dividenden reinigen", namen: ["Gelehrt"], moneyPage: "/vergleich/depot" });
    // SEO118-09: die Hook davor spricht den Pain Point an
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime bekommen Zinsen oder Dividenden und wissen nicht, wohin der unreine Anteil gehört\. Hier siehst du/);
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Dividenden reinigen heißt, den unreinen Anteil deiner Erträge weiterzugeben\./);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die KI-Frage „Was mache ich mit Zinsen, die ich von der Bank bekommen habe?“ steht wörtlich als erste H2 nach Kurz gesagt", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was mache ich mit Zinsen, die ich von der Bank bekommen habe?",
        "Wohin geht das unreine Geld?",
        "Warum bleibt bei einer Aktie etwas Unreines übrig?",
        "Wer gibt das Geld bei Aktien weiter, die Firma oder du?",
        "Wie rechnest du den unreinen Anteil aus?",
        "Welche App hilft beim Rechnen?",
        "Wann bereinigst du, und was ist mit den Jahren davor?",
        "Häufige Fragen zum Reinigen der Erträge",
      ],
      fragenWoertlich: ["Was mache ich mit Zinsen, die ich von der Bank bekommen habe?"],
    });
    // Antwort in den ersten zwei Sätzen unter der KI-Frage
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent?.startsWith("Was mache ich mit Zinsen"))!;
    expect(nb(h.parentElement!.querySelector("p")!.textContent)).toMatch(/^Du gibst sie weiter\./);
  });

  it("Tabelle: das Rechenbeispiel, Zahlen erfunden und im Rechtshinweis gesagt", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(1);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Schritt", "Rechnung", "Beispiel"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(5);
    expect(nb(c.textContent)).toContain("Die Zahlen im Beispiel und im Bild sind erfunden.");
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest der Depots, am Ende die Brücke vom Zinsproblem zum Depot mit dem Top-3-Block (SEO118-09), Karte rechts Top 3, im Schluss der Grund und der Knopf zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufeSeo118(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      nr1Ziel: nr1.anbieter.link!,
    });
    pruefeBrueckeDepot(c, { nr1Name: nr1.anbieter.name, anteilMin: 0.5 });
    expect(nb(c.querySelector('[data-vorlage="bruecke-depot"]')!.textContent)).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
  });

  it("Links: Money Page, Geschwister (Zinsen im Islam, Girokonto, Aktien, ETF), Bereinigungsrechner und Screening-Apps, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/blog/zinsen-im-islam", "/blog/girokonto-ohne-zinsen", "/blog/sind-aktien-haram", "/blog/halal-etf", "/bereinigungsrechner", "/vergleich/screening-apps"],
      geschwisterMin: 4,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/ertraege-reinigen", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(11);
  });

  it("Zahlen: Euro nur im erfundenen Beispiel (2.000.000 €, 0,04 €, 8 €) und im Bild, keine Preise der Apps", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const erlaubt = new Set(["2.000.000€", "0,04€", "8€", "300€", "296,40€", "3,60€", "300Euro", "3,60Euro", "6,00€"]);
    for (const m of t.matchAll(/\d[\d.,]*\s?(?:€|Euro)/g)) expect(erlaubt.has(m[0].replace(/\s/g, "")), `Betrag von Hand: ${m[0]}`).toBe(true);
    expect(nb(c.textContent)).not.toMatch(/US-Dollar|Premium-Abo|200 US|50 US/);
  });

  it("Religiöse Aussagen wie alt: strengere Gelehrte statt „Großteil“, Kursgewinne, Thesaurierer, Nachholen, Zakat nicht anrechnen, Spendenquittung, HSBC-Nachtrag", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).toContain("Manche Gelehrte sind strenger und lassen bei Zinsen gar keine Toleranz zu");
    expect(t).not.toMatch(/Großteil|Islamic ETFs beruhen|persönlich nicht/);
    expect(t).toContain("Kursgewinne musst du nicht bereinigen");
    expect(t).toContain("Muss ich bei einem thesaurierenden ETF auch bereinigen?");
    expect(t).toContain("Nachholen, so gut es geht");
    expect(t).toContain("Nicht auf die Zakat anrechnen. Beides sind verschiedene Dinge.");
    expect(t).toContain("Keine Spendenquittung nutzen, wenn du dadurch Steuern sparst");
    expect(t).toContain("Nachtrag zum Verkaufsprospekt vom 22. Dezember 2025");
    expect(t).toContain("weder als Zakat noch als Sadaqa");
    expect(t).not.toMatch(/Zinskonto behalten, wenn|erlaubt dir nicht, ein Zinskonto|erlaubt dir nicht, das Konto/);
    expect(t).toContain("Ob du ein Zinskonto behalten darfst, steht unter Zinsen im Islam.");
    expect(t).toContain("Bei diesen ETFs gibt der Fonds den unreinen Anteil selbst weiter, für ihre Ausschüttungen musst du nichts mehr tun. Bei allen anderen bleibt die Bereinigung bei dir.");
    expect(t).not.toContain("entscheidet diese Seite nicht");
    expect(t).not.toContain("dient ausschließlich zu Bildungszwecken");
    expect(t).not.toContain("gibt Positionen von Sheikh Ibrahim Hourani wieder");
    expect(t).not.toContain("unterschiedliche Auffassungen");
    expect(t).toContain("Warum überhaupt eine Toleranz? Weil sonst fast keine Aktie übrig bliebe.");
    expect(t).toContain("Was bedeutet Aktienbereinigung?");
    expect(t).toContain("Wie viel Prozent muss ich bereinigen?");
    expect(t).toContain("Bei Gold, Silber und Sukuk stellt sich die Frage in der Regel gar nicht");
    expect(t).toContain("Viele Gelehrte schließen ehrenhafte Zwecke aus, einer nennt den Bau einer Moschee und Korankopien.");
    const h = [...c.querySelectorAll("h2")].find((x) => x.textContent === "Wohin geht das unreine Geld?")!;
    expect(nb(h.parentElement!.querySelector("p")!.textContent)).toMatch(/^An Arme, etwa als Essen und Trinken/);
  });

  it("Hourani sparsam (SEO110-01): keine Folge, keine Zeitangabe im sichtbaren Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast, Folge/);
    expect((t.match(/Hourani/g) ?? []).length).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
