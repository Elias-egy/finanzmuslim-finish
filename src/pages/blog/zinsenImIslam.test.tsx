import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import ZinsenImIslam, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/ZinsenImIslam";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeBrueckeGiro, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W4, Zeile L38: /blog/zinsen-im-islam im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/zinsen-im-islam", () => {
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
      <MemoryRouter initialEntries={["/blog/zinsen-im-islam"]}>
        <ZinsenImIslam />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Zinsen im Islam 2026: Was ist Riba und warum sind Zinsen haram?");
    expect(TITLE_TAG).toBe("Zinsen im Islam: Was ist Riba und warum sind Zinsen haram?");
    pruefeKopf(c, {
      hauptwort: "Zinsen im Islam",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
      jahrInH1: true,
    });
    expect(TITLE_TAG).not.toMatch(/2026/);
  });

  it("Hook (SEO118-09), Antwort mit Hauptwort, Name und Zahl aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Zinsen im Islam", namen: [], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe("Viele Muslime wissen, dass Zinsen verboten sind, aber nicht, wo sie im Alltag stecken. Hier siehst du, warum Zinsen haram sind und welche Verträge betroffen sind.");
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toMatch(/^Ja, Zinsen im Islam sind haram\./);
    expect(erste).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
    expect(erste).not.toMatch(/laut Anbieter/i);
    expect(erste).toContain("Riba");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die Nebenwörter riba und sind zinsen haram stehen als H2, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist Riba?",
        "Sind Zinsen haram?",
        "Warum sind Zinsen haram?",
        "Ist jeder Aufschlag für spätere Zahlung Zins?",
        "Welche zwei Arten von Riba gibt es?",
        "Welche Verträge fallen unter Zinsen und welche nicht?",
        "Was tue ich, wenn ich schon Zinsen bekommen habe?",
        "Gibt es in Deutschland eine Alternative zu Zinsen?",
        "Häufige Fragen zu Zinsen im Islam",
      ],
      fragenWoertlich: ["Was ist Riba?", "Sind Zinsen haram?", "Warum sind Zinsen haram?", "Was sagt Allah zu Zinsen?", "Warum darf man im Islam keine Zinsen zahlen?", "Sind Zinsen beim Hauskauf im Islam erlaubt?", "Ist es im Islam erlaubt, Zinsen zu spenden?"],
    });
  });

  it("Tabellen: Ratenkauf gegen Darlehen und die Vertragsliste mit Ja und Nein", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    const kopf = (t: Element) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent));
    expect(kopf(tabellen[0])).toEqual(["Fall", "Ratenkauf beim Händler", "Darlehen von der Bank"]);
    expect(kopf(tabellen[1])).toEqual(["Vertrag", "Zins?"]);
    const zeilen = [...tabellen[1].querySelectorAll("tbody tr")];
    const ja = zeilen.filter((z) => nb(z.querySelectorAll("td")[0]?.textContent) === "Zins, also betroffen").length;
    const nein = zeilen.filter((z) => nb(z.querySelectorAll("td")[0]?.textContent) === "Kein Zins, also erlaubt").length;
    expect([ja, nein]).toEqual([8, 8]);
  });

  it("Aufrufe (SEO117 R4, SEO116-09): Brücke unter „Warum sind Zinsen haram?“ zum Girokonto mit genau einem Aufruf (Platz 1 der Girokonten), keine Depot-Blöcke, Karte rechts und Schluss zu Platz 1 des Girokonto-Vergleichs", () => {
    const c = zeige();
    pruefeBrueckeGiro(c);
    const bruecke = c.querySelector('[data-vorlage="bruecke-girokonto"]')!;
    expect(bruecke.closest("section")!.querySelector("h2")!.textContent).toBe("Warum sind Zinsen haram?");
    expect(nb(bruecke.textContent)).toContain("Und Zinsen stecken nicht nur im Kredit.");
  });

  it("Links: Money Page, Girokonto-Beitrag, Leasing und Gharar (Linkplan), Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/blog/girokonto-ohne-zinsen", "/blog/haus-kaufen-ohne-zinsen", "/blog/ist-leasing-haram", "/blog/gharar", "/blog/ratenzahlung-haram", "/blog/halal-investieren", "/blog/halal-etf"],
      geschwisterMin: 4,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/zinsen-im-islam", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(9);
  });

  it("riba gehört nur dieser Seite: kein weiterer Beitrag mit dem Titel „Was ist Riba“ im Routenplan, die alte Adresse leitet hierher", async () => {
    const { weiterleitungen } = await import("@/data/routen");
    expect(weiterleitungen).toContainEqual({ von: "/wissen/was-ist-riba", nach: "/blog/zinsen-im-islam" });
  });

  it("Zahlen: kein Eurobetrag von Hand außer den erfundenen Beispielen des alten Beitrags", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?(?:€|Euro)/g)].map((m) => m[0].replace(/\s/g, ""));
    // „100 €“ und „110 €“ stehen als Text im Erklärbild IlluZins (Beispielgeld, erfunden wie im Rechtshinweis).
    const erlaubt = new Set(["100Euro", "10Euro", "1.000€", "1.200€", "10.000Euro", "100€", "110€"]);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b} in ${t.match(new RegExp(`.{0,40}${b.replace(/(\d)(€|Euro)/, '$1\\s?$2')}`))?.[0]}`).toBe(true);
  });
});
