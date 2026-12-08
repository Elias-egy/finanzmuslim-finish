import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalKreditOhneZinsen, { DATEN_AUSSAGEN, FRAGEN, KT_PRODUKTE, META, MODELLE, TITEL, TITLE_TAG } from "@/pages/wissen/HalalKreditOhneZinsen";
import { GIRO, NR_EINS, giroAnzahl } from "./bankDaten";
import { nb, ohneQuellen, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeQuellenGelehrte, pruefeSchema } from "./wissenPruefung";

/**
 * SEO117 (08.12.2026): /blog/halal-kredit grundlegend neu nach Elias SEO117-06 (Vault raw/2026-12-08-elias-seo117-06-halal-kredit-intern-weiter-satz-ueber-uns.md):
 * Fragen der Leser in ihrer Reihenfolge, Modelle mit Beispiel, ehrliche Kritik am Aufschlag, KT Bank mit Produkten und Gutachten, keine „drei Wege Geld lagern“.
 * Aufrufe nach SEO116-04 und SEO116-09: eine Brücke zum Girokonto mit genau einem Aufruf danach, Karte rechts und Schluss zu Platz 1 der Girokonten.
 */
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
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("Kopf: Hauptwort „Halal Kredit“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Girokonto, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Halal Kredit in 2026: Gibt es ihn und wie funktioniert er?");
    pruefeKopf(c, { hauptwort: "Halal Kredit", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Girokonto", veroeffentlicht: "16.08.2026", aktualisiert: "08.12.2026", jahrInH1: true });
  });

  it("Antwort zuerst: Hauptwort vorn, Antwort auf „geht das?“ mit dem Anbieter, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Halal Kredit", namen: [], moneyPage: GIRO });
    const t = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(t).toContain("Halal kann nur ein Kauf sein");
    expect(t).toContain("KT Bank");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften in der Reihenfolge der Leserfragen, jede H2 eine Frage, Absätze kurz, keine Verbotswörter, „islamische Bank“ nur mit der KT Bank", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Gibt es einen Halal Kredit?",
        "Warum ist ein normaler Kredit nicht halal?",
        "Wie funktioniert ein Kredit ohne Zinsen?",
        "Ist der Aufschlag nicht auch nur ein Zins?",
        "Welche Anbieter gibt es in Deutschland?",
        "Was passt für Auto, Haus oder Anschaffung?",
        "Was tun, wenn kein Anbieter zu dir passt?",
        "Häufige Fragen",
      ],
      fragenWoertlich: [
        "Gibt es einen Halal Kredit?",
        "Ist ein Kredit mit 0 Prozent halal?",
        "Was ist Murabaha?",
        "Was ist Musharaka?",
        "Was ist Ijara?",
        "Was ist Tawarruq?",
        "Was bietet die KT Bank an?",
        "Ist die Finanzierung der KT Bank halal?",
      ],
    });
    // Elias SEO117-06: keine Füllung „Geld investieren oder Geld lagern“, kein Rechner Kredit oder Sparplan, keine Liste „sieben Wege“.
    expect(c.querySelector('[data-vorlage="rechner-kredit-sparplan"]')).toBeNull();
    expect(nb(text(c).textContent)).not.toMatch(/Sieben Wege|Sparplan|Halal ETF|Depot-Vergleich/);
  });

  it("Tabellen: Modelle mit Ablauf und Eigentum ohne Urteil, Beispiel deutlich als Beispiel, KT-Produkte mit Stand", () => {
    const c = zeige();
    const tabellen = [...text(c).querySelectorAll("table")];
    const modelle = tabellen.find((t) => /Wem gehört die Sache\?/.test(t.textContent ?? ""))!;
    expect([...modelle.querySelectorAll("tbody tr")].length).toBe(MODELLE.length);
    expect(nb(modelle.textContent)).not.toMatch(/\bhalal\b|\bharam\b|erlaubt|verboten/i);
    const beispiel = tabellen.find((t) => /Du zahlst zurück/.test(t.textContent ?? ""))!;
    expect(nb(beispiel.closest("figure")!.textContent)).toMatch(/Beispielzahlen/);
    expect(nb(beispiel.closest("figure")!.textContent)).toMatch(/kein Angebot einer Bank/);
    const kt = tabellen.find((t) => /FahrzeugFinanzierung/.test(t.textContent ?? ""))!;
    expect([...kt.querySelectorAll("tbody tr")].length).toBe(KT_PRODUKTE.length);
    expect(nb(kt.closest("figure")!.textContent)).toContain("Stand 08.12.2026");
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
  });

  it("Aufrufe (SEO116-04, SEO116-09): genau eine Brücke zum Girokonto, direkt danach genau ein Aufruf Platz 1, Karte rechts und Schluss zur Nr. 1", () => {
    const c = zeige();
    const t = text(c);
    const bruecken = [...t.querySelectorAll('[data-vorlage="bruecke-girokonto"]')];
    expect(bruecken.length).toBe(1);
    const b = nb(bruecken[0].textContent);
    expect(b).toMatch(/tagtäglich mit Zinsen/);
    expect(b).toMatch(/kurzen Check und zehn Minuten Wechsel/);
    expect(b).toMatch(/Girokonto/);
    expect(b, "kein Bank-Name in der Brücke").not.toContain(NR_EINS.name);
    const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((k) => k.getAttribute("data-form"))).toEqual(["eins"]);
    expect(t.querySelectorAll('[data-form="match"], [data-vorlage="aufruf-satz"]').length).toBe(0);
    expect(bruecken[0].nextElementSibling).toBe(bloecke[0]);
    expect(nb(bloecke[0].textContent)).toContain(`Platz 1 von ${giroAnzahl} Girokonten: ${NR_EINS.name}`);
    const knopf = bloecke[0].querySelector("a")!;
    expect(knopf.getAttribute("href")).toBe(NR_EINS.link);
    expect(knopf.getAttribute("rel")).toBe("sponsored nofollow");
    // Die Brücke steht dort, wo der Leser gerade gelernt hat, dass ein Kredit Zins ist (Abschnitt „Warum ist ein normaler Kredit nicht halal?“), im ersten Drittel bis zur Hälfte.
    expect(bruecken[0].closest("section")!.querySelector("h2")!.textContent).toBe("Warum ist ein normaler Kredit nicht halal?");
    const r = document.createRange();
    r.setStart(t, 0);
    r.setEndBefore(bruecken[0]);
    const anteil = nb(r.cloneContents().textContent).length / nb(t.textContent).length;
    expect(anteil).toBeGreaterThan(0.15);
    expect(anteil).toBeLessThan(0.5);
    for (const sel of ['[data-vorlage="schluss-aufruf"]', '[data-vorlage="aufruf-rechts"]']) {
      expect(nb(c.querySelector(sel)!.textContent), sel).toContain(`Finde dein zinsfreies Girokonto: mein Platz 1 unter ${giroAnzahl} Girokonten`);
      const a = c.querySelector(`${sel} a`)!;
      expect(a.textContent).toBe("Ich möchte starten");
      expect(a.getAttribute("href")).toBe(NR_EINS.link);
    }
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("Links: Money Page, Geschwister, KT-Seiten und Quellen extern, nur Adressen, die es gibt, keine Erfahrungsseite, die nicht live ist", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [GIRO, "/blog/ratenzahlung-haram", "/blog/auto-kaufen-ohne-zinsen", "/blog/haus-kaufen-ohne-zinsen", "/blog/zinsen-im-islam", "/blog/islamische-bank-deutschland", "/blog/kreditkarte-halal"],
      geschwisterMin: 4,
    });
    const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    for (const p of [
      "https://www.kt-bank.de/privatkunden/finanzierung/fahrzeugfinanzierung/",
      "https://www.kt-bank.de/kundenservice/zertifikate/",
      "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf",
      "https://iifa-aifi.org/en/2302.html",
    ])
      expect(hrefs, p).toContain(p);
    expect(hrefs).not.toContain("/blog/kt-bank-erfahrungen");
  });

  it("Gelehrte: kein Name im Text außer in den Quellen, kein Zitat mit Folge oder Minute, KT-Urteil nur mit Gutachten und Gegenstimme", () => {
    const c = zeige();
    expect(ohneQuellen(c)).not.toMatch(/Hourani|ilmCast/);
    pruefeQuellenGelehrte(c);
    const kt = nb([...c.querySelectorAll("h3")].find((h) => h.textContent === "Ist die Finanzierung der KT Bank halal?")!.parentElement!.textContent);
    expect(kt).toContain("Gutachten");
    expect(kt).toContain("Gelehrte sehen das nicht alle so");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/halal-kredit", faqFragen: FRAGEN.map((f) => f.frage) });
  });
});
