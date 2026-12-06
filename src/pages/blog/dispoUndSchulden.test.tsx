import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import DispoUndSchulden, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/DispoUndSchulden";
import { giroOhneDispo } from "@/data/giroRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { TOP3_ZIEL_KONTO } from "@/config/top3Ziel";
import { GIRO, MATCH_ZIEL_KONTO, NR_EINS, giroAnzahl } from "@/pages/blog/bankDaten";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W4, Zeile L31: /blog/dispo-und-schulden im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/dispo-und-schulden", () => {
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
      <MemoryRouter initialEntries={["/blog/dispo-und-schulden"]}>
        <DispoUndSchulden />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Dispo kündigen“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Girokonto, Jahr nur in der H1", () => {
    const c = zeige();
    expect(TITEL).toBe("Dispo kündigen 2026: Die zwei Wege aus dem Minus");
    expect(TITLE_TAG).toBe("Dispo kündigen: Die zwei Wege aus dem Minus");
    pruefeKopf(c, {
      hauptwort: "Dispo kündigen",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Girokonto",
      veroeffentlicht: "05.09.2026",
      aktualisiert: "06.12.2026",
      jahrInH1: true,
    });
    expect(TITLE_TAG).not.toMatch(/2026/);
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Dispo kündigen", namen: [], moneyPage: GIRO });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain(`${giroOhneDispo} von ${giroAnzahl} Konten`);
    expect(erste).not.toContain("laut Anbieter");
    expect(erste).toContain("ab Start");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, Hauptwort und Nebenwort stehen wortgleich, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Warum reicht es nicht, den Dispo auf null zu bringen?",
        "Wie kann ich meinen Dispo kündigen oder sperren?",
        "Was sagt der Bankberater, wenn ich kündigen will?",
        "Wie komme ich in Schritten aus dem Minus?",
        "Sind Schulden im Islam verboten?",
        "In welcher Reihenfolge zahle ich mehrere Schulden zurück?",
        "Wie verhindere ich, dass ich wieder ins Minus rutsche?",
        "Häufige Fragen zu Dispo und Schulden",
      ],
      fragenWoertlich: ["Wie kann ich meinen Dispo kündigen oder sperren?", "Ist ein Dispokredit haram?", "Reicht es, den Dispo auf null zu bringen?"],
    });
    expect(nb(c.textContent)).toMatch(/Dispo sperren|Dispo kündigen oder sperren/);
  });

  it("Tabellen: die zwei Wege nebeneinander und die Lagen, in denen Schulden verschieden eingeordnet werden", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    const kopf = (t: Element) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent));
    expect(kopf(tabellen[0])).toEqual(["Frage", "Weg 1: ablösen und kündigen", "Weg 2: in Schritten heraus"]);
    expect(kopf(tabellen[1])).toEqual(["Lage", "Wie es meist eingeordnet wird"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(4);
    expect(tabellen[1].querySelectorAll("tbody tr").length).toBe(5);
    expect(tabellen[0].querySelectorAll("a").length).toBe(0);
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
  });

  it("Links: Money Page, Haushaltsrechner (Linkplan), Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: [GIRO, "/budgetrechner", "/blog/girokonto-ohne-zinsen", "/blog/zinsen-im-islam", "/blog/kreditkarte-halal", "/blog/erbe"], geschwisterMin: 4 });
    expect(nb(c.querySelector('a[href="/budgetrechner"]')!.textContent)).toBe("Haushaltsrechner");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/dispo-und-schulden", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
    expect(FRAGEN.map((f) => f.frage)).toContain("Muss ich mein Gold verkaufen, um den Dispo zu tilgen?");
  });

  it("P2b: alter Beitrag ist Maß, Schluss und Karte ohne „laut Anbieter“, kein „nicht ins Minus“, kein neues Urteil", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).toContain("Raus aus dem Dispo: ein Konto ohne Dispo und ohne Zinsen, für jeden kostenlos");
    expect(t).not.toContain("laut Anbieter");
    expect(t).not.toContain("auf dem du nicht ins Minus kommst");
    expect(t).not.toMatch(/nicht ins Minus gehen|nicht mehr im Haram|Testament bis zu einem Drittel|zwei Tage im Minus|Lügen ist haram/);
    expect(t).toContain("Wer später wieder kann, sollte deshalb nachzahlen.");
    expect(t).toContain("Gelehrte sagen deutlich: Wer Vermögen hat und im Dispo bleibt, ist verpflichtet, es einzusetzen.");
    for (const h of c.querySelectorAll("h2")) expect(nb(h.textContent)).not.toMatch(/Gold verkaufen/);
    expect([...c.querySelectorAll("a")].filter((a) => nb(a.textContent) === "Ich möchte starten").length).toBeGreaterThanOrEqual(2);
  });

  it("Zahlen: kein Eurobetrag von Hand außer dem erfundenen Rechenbeispiel und den Schritten, die Hourani nennt", () => {
    const c = zeige();
    const t = nb(c.querySelector('[data-vorlage="beitragstext"]')!.textContent);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set(["100€", "30€", "70€", "300€", "500€"]);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
    expect(t).toMatch(/Das Beispiel ist erfunden/);
  });
});
