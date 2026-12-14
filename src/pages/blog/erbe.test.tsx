import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Erbe, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/Erbe";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeBrueckeGiro, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W5, Zeile L40: /blog/erbe im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/erbe", () => {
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
      <MemoryRouter initialEntries={["/blog/erbe"]}>
        <Erbe />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Islamisches Erbrecht“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Islamisches Erbrecht: was in Deutschland zählt");
    pruefeKopf(c, {
      hauptwort: "Islamisches Erbrecht",
      titel: TITEL,
      titleTag: TITLE_TAG,
      titleHauptwort: "Erbe im Islam",
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "16.08.2026",
      aktualisiert: "09.12.2026",
    });
  });

  it("Antwort zuerst: Hauptwort vorn, Name Hourani und Zahl, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Islamisches Erbrecht", namen: ["Gelehrt"], moneyPage: "/vergleich/depot" });
    // SEO118-09: Hook zuerst, Antwort ohne „Hauptwort:“-Vorsatz
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe("Viele Muslime wissen nicht, dass ohne Testament in Deutschland deutsches Recht gilt, auch für ihren Nachlass. Hier siehst du, wie das islamische Erbrecht den Nachlass verteilt.");
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toMatch(/^Islamisches Erbrecht ist eine feste Reihenfolge, wie Gelehrte es erklären: Erst Bestattung/);
    expect(erste).toContain("1/3");
    expect(erste).toContain("Deutschland");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die Nebenwörter „erbe im islam“, „erbrecht islam“ und „islamisches testament“ stehen als H2, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was ist islamisches Erbrecht?",
        "Wie wird das Erbe im Islam aufgeteilt?",
        "Wer erbt nach dem Erbrecht im Islam?",
        "Erbt ein Mann im Islam immer doppelt so viel wie eine Frau?",
        "Gilt das islamische Erbrecht in Deutschland automatisch?",
        "Wie schreibe ich ein islamisches Testament?",
        "Was regelst du zu Lebzeiten?",
        "Häufige Fragen zum Erbe im Islam",
      ],
      fragenWoertlich: ["Was ist islamisches Erbrecht?", "Wie wird das Erbe im Islam aufgeteilt?", "Wie schreibe ich ein islamisches Testament?", "Wie viel erbt die Ehefrau im Islam?"],
    });
  });

  it("Tabellen: das Beispiel eines Gelehrten und die elf Zeilen der alten Anteilstabelle", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    expect([...tabellen[0].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Wer", "Anteil", "So sagt er es"]);
    const zeilen = [...tabellen[0].querySelectorAll("tbody tr")].map((z) => nb(z.textContent));
    expect(zeilen.length).toBe(3);
    expect(zeilen[0]).toContain("Tochter");
    expect(zeilen[0]).toContain("1/2");
    expect(zeilen[1]).toContain("Mutter");
    expect(zeilen[1]).toContain("1/6");
    expect(zeilen[2]).toContain("Vater");
    expect([...tabellen[1].querySelectorAll("thead th")].map((h) => nb(h.textContent))).toEqual(["Wer", "In welchem Fall", "Anteil"]);
    const alt = [...tabellen[1].querySelectorAll("tbody tr")].map((z) => nb(z.textContent));
    expect(alt.length).toBe(11);
    expect(alt[0]).toContain("Ehefrau");
    expect(alt[0]).toContain("1/8");
    expect(alt[10]).toContain("Sohn doppelt so viel wie Tochter");
  });

  it("Religiöse Aussagen wie alt: Märtyrer-Hadith, offene Zakat im Nachlass, Antwort zuerst, keine Dreierreihen", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).toContain("Selbst dem, der auf dem Weg Gottes fällt, werde alles vergeben, mit Ausnahme seiner Schulden");
    expect(t).toContain("gegenüber Menschen wie gegenüber Gott, etwa noch offene Zakat");
    expect(t).toContain("Beides wird aus dem Nachlass beglichen, bevor irgendetwas verteilt wird");
    expect(t).not.toContain("Fast jede verwandte Person");
    expect(t).not.toContain("Jede verwandte Person gehört zu den Haupterben");
    expect(t).toContain("Das Testament betrifft also Menschen oder Einrichtungen, die ohnehin nichts erben würden, und umfasst bis zu einem Drittel der Erbmasse.");
    expect(t).toContain("Die Anteile stehen weitgehend fest und sind nicht Verhandlungssache.");
    expect(t).toContain("keinen großen Freiraum für Interpretationen");
    expect(t).not.toContain("Gelehrte haben solche Fälle gesammelt");
    expect(t).toContain("angemessen und ohne Aufwand");
    expect(t).toContain("Warum erbt der Sohn dort, wo die Regel gilt, doppelt so viel?");
    expect(t).toContain("Der Anteil hängt also an einer Pflicht.");
    // SEO115 (Elias 07.12.): die Hinweise „keine Fatwa“, „Bildungszwecke“ und Ähnliches sind raus, die Quellenzeile bleibt
    expect(t).toContain("Dieser Beitrag ist eine stark vereinfachte Übersicht.");
    expect(t).not.toContain("zu Bildungszwecken");
    expect(t).toContain("bei Enkeln, Halbgeschwistern, vorverstorbenen Kindern, mehreren Ehen oder Auslandsvermögen gelten abweichende Regeln.");
    expect(t).not.toContain("Zwischen den Rechtsschulen bestehen Unterschiede");
    expect(t).not.toContain("gibt Positionen von Sheikh Ibrahim Hourani wieder");
    expect(t).not.toContain("diese Seite nennt keine weiteren Anteile");
    expect(t).not.toContain("ob man irgendwo Schulden hat");
    const h2 = (txt: string) => [...c.querySelectorAll("h2")].find((h) => nb(h.textContent) === txt)!;
    const erster = (txt: string) => nb(h2(txt).closest("section")!.querySelector("p")!.textContent);
    expect(erster("Wie wird das Erbe im Islam aufgeteilt?")).toMatch(/^In vier Stufen: Bestattung, Schulden, Testament bis 1\/3/);
    expect(erster("Wer erbt nach dem Erbrecht im Islam?")).toMatch(/^Wer erbt, hängt davon ab, wer da ist/);
  });

  it("Aufrufe (SEO117 Runde 5, Elias SEO116-09): Brücke von der Liste der Konten zum Girokonto mit genau einem Aufruf (Platz 1 der Girokonten), keine Depot-Blöcke, Karte rechts und Schluss zu Platz 1 des Girokonto-Vergleichs", () => {
    const c = zeige();
    pruefeBrueckeGiro(c, { anteilMin: 0.5, anteilMax: 0.95 });
    const bruecke = c.querySelector('[data-vorlage="bruecke-girokonto"]')!;
    expect(bruecke.closest("section")!.querySelector("h2")!.textContent).toBe("Was regelst du zu Lebzeiten?");
    expect(nb(bruecke.textContent)).toContain("Ganz oben auf deiner Liste steht fast immer ein Girokonto.");
    expect(nb(c.textContent)).not.toMatch(/\blaut\b/i);
  });

  it("Links: Money Page, Zakat Rechner, Nisab, Zakat auf Aktien und Versicherungen, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: ["/vergleich/depot", "/zakat-rechner", "/blog/nisab", "/blog/zakat-auf-aktien-etf-krypto", "/blog/sind-versicherungen-haram"],
      geschwisterMin: 3,
    });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/erbe", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(9);
  });

  it("Zahlen: kein Eurobetrag im Text, das Erklärbild nennt nur Stufen", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    expect([...t.matchAll(/\d[\d.,]*\s?(?:€|Euro)/g)].map((m) => m[0])).toEqual([]);
  });

  it("Der alte Text ohne Quelle ist weg: kein „Miteigentümer“, keine Anteile für Ehepartner, keine Aussage zur Einordnung der 2:1-Regel „heute diskutiert“", () => {
    const t = nb(zeige().textContent);
    expect(t).not.toMatch(/heute diskutiert|bekannte Überlieferung|Fall in Ägypten|Gelehrter in Ägypten/);
  });

  it("Hourani sparsam (SEO110-01): keine Folge, keine Zeitangabe im sichtbaren Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast, Folge/);
    expect((t.match(/Hourani/g) ?? []).length).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
