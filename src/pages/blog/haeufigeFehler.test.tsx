import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HaeufigeFehler, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/HaeufigeFehler";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { DEPOT_TOP3_AUFRUF, PLATZ_EINS_GRUND_DEPOT } from "./aufrufEnde";
import { DESWEGEN_DEPOT } from "./GiroBruecke";
import { TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeTop3Rechts, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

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
    // SEO118-09: Hook zuerst
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe(
      "Viele Muslime wollen halal investieren und verlieren am Anfang Jahre durch Warten oder einen offenen Dispo. Hier siehst du die zwölf häufigsten Fehler, damit dir das nicht passiert.",
    );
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

  it("Aufrufe (SEO118-09): Brücke zum Depot nach den ersten drei Fehlern mit genau einem Aufruf (Top 3 der Depots), kein Aufruf direkt zu Platz 1, rechts derselbe Satz, Schluss mit Platz 1 und Grund", () => {
    const c = zeige();
    const t = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bruecke = t.querySelector('[data-vorlage="bruecke-depot"]')!;
    expect(bruecke).not.toBeNull();
    expect(nb(bruecke.textContent)).toContain(DESWEGEN_DEPOT);
    expect(nb(bruecke.textContent), "kein Name von Platz 1 in der Brücke").not.toContain(nr1.anbieter.name);
    for (const p of bruecke.querySelectorAll("p")) expect(nb(p.textContent).length, nb(p.textContent)).toBeLessThanOrEqual(240);
    const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3"]);
    expect(bruecke.nextElementSibling).toBe(bloecke[0]);
    expect(nb(bloecke[0].textContent)).toContain(DEPOT_TOP3_AUFRUF.titel);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    pruefeTop3Rechts(c, "depot");
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent)).toBe(nb(PLATZ_EINS_GRUND_DEPOT));
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(nr1.anbieter.link!);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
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
