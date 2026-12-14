import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HalalKreditOhneZinsen, { DATEN_AUSSAGEN, FRAGEN, KT_VERBRAUCHER, META, TITEL, TITLE_TAG, WEGE } from "@/pages/wissen/HalalKreditOhneZinsen";
import { GIRO, NR_EINS, giroAnzahl } from "./bankDaten";
import { nb, ohneQuellen, pruefeAntwortZuerst, pruefeAufbau, pruefeBrueckeGiro, pruefeKopf, pruefeLinks, pruefeQuellenGelehrte, pruefeSchema } from "./wissenPruefung";

/**
 * SEO117 (08.12.2026), zweiter Neubau nach Elias SEO117-12 (Vault raw/2026-12-08-elias-seo117-12-halal-kredit-nur-geld-leihen.md): „Bei Kredit geht es rein
 * um grundlegend Geld leihen“ (Studium, Uni, große Ausgaben). Auto und Haus nur je ein Satz mit Link, keine Abschnitte zu Ijara, Musharaka und Co.,
 * KT Bank ehrlich: kein Bargeld, nur gegen Rechnung. Aufrufe nach SEO116-04 und SEO116-09 wie zuvor.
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
    expect(TITEL).toBe("Halal Kredit 2026: Wo du Geld ohne Zinsen leihen kannst");
    pruefeKopf(c, { hauptwort: "Halal Kredit", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Girokonto", veroeffentlicht: "16.08.2026", aktualisiert: "09.12.2026", jahrInH1: true });
  });

  it("Hook zuerst (Elias SEO118-09: „Das Studium kostet mehr als gedacht. Eine große Ausgabe kommt früher als geplant“), dann die Antwort mit dem Hauptwort, Wege und KT Bank ehrlich, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Halal Kredit", namen: [], moneyPage: GIRO });
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Das Studium kostet mehr als gedacht\. Eine große Ausgabe kommt früher als geplant\./);
    const t = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(t).toMatch(/^Ein Halal Kredit geht, wenn du dir Geld leihst und genau diesen Betrag zurückzahlst/);
    expect(t).toContain("BAföG");
    expect(t).toContain("Die KT Bank zahlt kein Bargeld aus");

  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften in der Reihenfolge der Leserfragen, nur Geld leihen, keine Blöcke zu Vertragsarten, Auto und Haus nur verlinkt", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Gibt es einen Halal Kredit?",
        "Warum ist ein normaler Kredit nicht halal?",
        "Wie funktioniert ein Kredit ohne Zinsen?",
        "Gibt die KT Bank einen Halal Kredit?",
        "Und wenn ich ein Auto oder ein Haus kaufen will?",
        "Häufige Fragen",
      ],
      fragenWoertlich: [
        "Gibt es einen Halal Kredit?",
        "Ist ein Kredit mit 0 Prozent halal?",
        "Wie finanziere ich mein Studium ohne Zinsen?",
        "Wo leihe ich mir Geld für eine große Ausgabe?",
        "Wie funktioniert die Finanzierung der KT Bank?",
        "Ist der Aufschlag nicht auch nur ein Zins?",
      ],
    });
    const ueberschriften = [...c.querySelectorAll("h2, h3")].map((h) => nb(h.textContent)).join(" | ");
    // Elias SEO117-12: „auf einmal mit Ijara, Musharaka und so angefangen. Macht doch keinen Sinn.“
    expect(ueberschriften).not.toMatch(/Ijara|Musharaka|Murabaha|Tawarruq|Baufinanzierung|Autofinanzierung/);
    expect(nb(text(c).textContent)).not.toMatch(/Ijara|Musharaka|Sieben Wege|Sparplan|Halal ETF|Depot-Vergleich/);
    // Auto und Haus: je ein Satz mit Link auf die eigene Seite, nichts weiter
    const autoHaus = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Und wenn ich ein Auto oder ein Haus kaufen will?")!.parentElement!;
    expect(autoHaus.querySelectorAll("p").length).toBe(2);
    expect([...autoHaus.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/blog/auto-kaufen-ohne-zinsen", "/blog/haus-kaufen-ohne-zinsen"]);
  });

  it("Tabellen: Wege zum Geld ohne Halal-Urteil, KT VerbraucherFinanzierung ehrlich mit Stand, kein Rechenbeispiel mit erfundenem Aufschlag", () => {
    const c = zeige();
    const tabellen = [...text(c).querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    const wege = tabellen.find((t) => /Was du wissen musst/.test(t.textContent ?? ""))!;
    expect([...wege.querySelectorAll("tbody tr")].length).toBe(WEGE.length);
    expect(nb(wege.textContent)).not.toMatch(/\bhalal\b|\bharam\b|erlaubt|verboten/i);
    expect(nb(wege.textContent)).toContain("BAföG");
    const kt = tabellen.find((t) => /5\.000 bis 80\.000 €/.test(t.textContent ?? ""))!;
    expect([...kt.querySelectorAll("tbody tr")].length).toBe(KT_VERBRAUCHER.length);
    expect(nb(kt.textContent)).toContain("Bargeld");
    expect(nb(kt.closest("figure")!.textContent)).toContain("Stand 08.12.2026");
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
    expect(nb(c.textContent)).not.toMatch(/ausgedacht|kein Angebot einer Bank/);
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
    // SEO118-09: nach der Brücke der Dispo mit Zinssatz, „Deswegen habe ich … verglichen“ und die Top 3, rechts derselbe Satz, Platz 1 erst im Schluss nach dem Grund.
    pruefeBrueckeGiro(c, { anteilMin: 0.15, anteilMax: 0.5 });
    expect(b).toMatch(/Kredite findest du aber nicht nur, wenn du sie willst, sondern auch unbewusst in deinem Girokonto/);
    // Die Brücke steht dort, wo der Leser gerade gelernt hat, dass ein Kredit Zins ist (Abschnitt „Warum ist ein normaler Kredit nicht halal?“), im ersten Drittel bis zur Hälfte.
    expect(bruecken[0].closest("section")!.querySelector("h2")!.textContent).toBe("Warum ist ein normaler Kredit nicht halal?");
    const r = document.createRange();
    r.setStart(t, 0);
    r.setEndBefore(bruecken[0]);
    const anteil = nb(r.cloneContents().textContent).length / nb(t.textContent).length;
    expect(anteil).toBeGreaterThan(0.15);
    expect(anteil).toBeLessThan(0.5);
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toContain(`Finde dein zinsfreies Girokonto: mein Platz 1 unter ${giroAnzahl} Girokonten`);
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
      "https://www.kt-bank.de/privatkunden/finanzierung/verbraucherfinanzierung/",
      "https://www.kt-bank.de/kundenservice/faq/verbraucherfinanzierung/",
      "https://www.kt-bank.de/kundenservice/zertifikate/",
      "https://www.gesetze-im-internet.de/baf_g/__18.html",
      "https://daka-darlehensantrag.de/",
      "https://www.verbraucherzentrale-berlin.de/sites/default/files/migration_files/media236385A.pdf",
      "https://iifa-aifi.org/en/2302.html",
      "https://www.kt-bank.de/dokumente/kt-verbraucherfinanzierung-tawarruq/",
      "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3077366",
    ])
      expect(hrefs, p).toContain(p);
    expect(hrefs).not.toContain("/blog/kt-bank-erfahrungen");
  });

  it("Gelehrte: kein Name im Text außer in den Quellen, kein Zitat mit Folge oder Minute, KT-Urteil nur mit Gutachten und Gegenstimme", () => {
    const c = zeige();
    expect(ohneQuellen(c)).not.toMatch(/Hourani|ilmCast/);
    // SEO118-09: genau ein wörtliches Zitat des Gelehrten, bei der Kernfrage 0 Prozent, ohne Namen (Quelle unten)
    const zitate = [...ohneQuellen(c).matchAll(/Ein deutscher Islamgelehrter sagt dazu: „([^“]+)“/g)];
    expect(zitate.length).toBe(1);
    expect(zitate[0][1]).toBe("Und weil da 0% Zinsen steht, denken die Leute, es ist halal. Aber das ist nicht so. Es bleibt trotzdem haram.");
    pruefeQuellenGelehrte(c);
    const kt = nb([...c.querySelectorAll("h3")].find((h) => h.textContent === "Ist der Aufschlag nicht auch nur ein Zins?")!.parentElement!.textContent);
    expect(kt).toContain("Gutachten");
    expect(kt).toContain("Gelehrte sehen das nicht alle so");
  });

  it("KT Bank ohne Werbung (Elias SEO118-07): nur der eigene Ethikrat bestätigt, keine Bewertung von außen gefunden, Baufinanzierung zugeschrieben, zwei echte Bilder in der Mitte", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).not.toContain("kommt auch die KT Bank in Frage");
    expect(t).toMatch(/einzige Halal-Bestätigung kommt bisher von ihrem eigenen Ethikrat/);
    expect(t).toMatch(/außerhalb der Bank haben wir nicht gefunden/);
    expect(t).toMatch(/Baufinanzierung, die es in Deutschland gibt, sagt ein Gelehrter/);
    const kurz = nb([...c.querySelectorAll("h2")].find((h) => h.textContent === "Kurz gesagt")!.parentElement!.textContent);
    expect(kurz).toContain("Die einzige Halal-Bestätigung kommt bisher von ihrem eigenen Ethikrat");
    const bilder = [...text(c).querySelectorAll('[data-vorlage="bildschirmfoto"] img')].map((i) => i.getAttribute("src"));
    expect(bilder).toEqual(["/blog/halal-kredit/kt-verbraucherfinanzierung.jpg", "/blog/halal-kredit/kt-gutachten-ethikrat.jpg"]);
    for (const i of text(c).querySelectorAll('[data-vorlage="bildschirmfoto"] img')) expect(i.getAttribute("alt")!.length).toBeGreaterThan(40);
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/halal-kredit", faqFragen: FRAGEN.map((f) => f.frage) });
  });
});
