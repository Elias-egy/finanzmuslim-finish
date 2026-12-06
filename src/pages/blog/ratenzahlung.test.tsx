import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import RatenzahlungHaram, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/RatenzahlungHaram";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { giroOhneDispo, giroOhneZinsen } from "@/data/giroRatgeber";
import { ANKER_GIRO, GIRO, giroAnzahl } from "./bankDaten";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** Elias, Rückmeldung 06.12.2026: Die Norisbank steht nur in Beiträgen über das Konto selbst, dieser Beitrag führt zum Depot-Vergleich (Muster „Auto kaufen ohne Zinsen“). */
const NR_EINS = topDrei()[0].anbieter;
const DEPOT = "/vergleich/depot";

/** SEO107 Nacht (06.12.2026), Helfer W2, Zeile L15: /blog/ratenzahlung-haram als Erklärer im neuen Design (05-system.md Abschnitt 3.4 und 4). */
describe("/blog/ratenzahlung-haram", () => {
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
      <MemoryRouter initialEntries={["/blog/ratenzahlung-haram"]}>
        <RatenzahlungHaram />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, Title unter 60 (die gemessene Live-Fassung), Meta 150 bis 160, Rubrik Girokonto, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Ist Ratenzahlung haram? Klarna, PayPal und die eine Frage, die 2026 entscheidet");
    expect(TITLE_TAG).toBe("Ist Ratenzahlung haram? Die eine Frage, die entscheidet");
    pruefeKopf(c, { hauptwort: "Ist Ratenzahlung haram?", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Girokonto", veroeffentlicht: "15.08.2026", aktualisiert: "06.12.2026", jahrInH1: true });
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, Money Page im ersten Drittel, Länge des Erklärers", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Ist Ratenzahlung haram?", namen: [NR_EINS.name], moneyPage: DEPOT });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain(`Platz 1 von ${depotAnzahl} Depots`);
    expect(text(c).querySelector(`a[href="${GIRO}"]`)!.textContent).toBe(ANKER_GIRO);
    expect(c.textContent).not.toContain("Norisbank");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, KI-Frage und Nebenwörter wörtlich, Absätze kurz, keine Verbotswörter, nie „islamische Bank“", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Ist Ratenzahlung haram?",
        "Darf der Ratenpreis höher sein als der Barpreis?",
        "Ist eine Null-Prozent-Finanzierung halal?",
        "Ist Klarna haram?",
        "Gibt es bei PayPal eine Ratenzahlung ohne Zinsen?",
        "Wie prüfe ich es an der Kasse in dreißig Sekunden?",
        "Wie spare ich statt in Raten zu zahlen?",
        "Häufige Fragen",
      ],
      fragenWoertlich: ["Ist Ratenzahlung haram?", "Ist Klarna haram?", "Gibt es bei PayPal eine Ratenzahlung ohne Zinsen?", "Woran erkenne ich, ob eine Bank dabei ist?", "Ist Ratenzahlung im Islam erlaubt?"],
    });
    expect(nb(text(c).textContent)).not.toMatch(/islamische Bank/i);
    // Antwort unter der KI-Frage: in den ersten Sätzen, unter 240 Zeichen
    const frage = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Ist Ratenzahlung haram?")!;
    const antwort = nb(frage.closest("section")!.querySelector("p")!.textContent);
    expect(antwort).toMatch(/^Ratenzahlung ist nicht automatisch verboten\./);
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest der Depots, Platz 1 direkt zum Partner, Karte und Schluss zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufe(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      einsTitel: `Platz 1 von ${depotAnzahl} Depots: ${NR_EINS.name}`,
      einsZiel: NR_EINS.link!,
      nr1Ziel: NR_EINS.link!,
    });
    expect(folgt(c.querySelector('[data-vorlage="partner-hinweis"]')!, c.querySelector('[data-vorlage="fragen-offen"]')!)).toBe(true);
  });

  it("Links: Money Page, Geschwister mit dem Namen des Registers, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: [GIRO, "/blog/ist-leasing-haram", "/blog/zinsen-im-islam", "/blog/kreditkarte-halal", "/blog/dispo-und-schulden", "/blog/girokonto-ohne-zinsen"], geschwisterMin: 4 });
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/ratenzahlung-haram", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(7);
  });

  it("Inhalt: Beispiel mit Zahlen, Produkte laut Anbieter mit Stand ohne Zinssätze, Zahlen aus den Daten", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).toContain("Das Sofa kostet bar 1.000 € und in 12 Raten zu 100 € zusammen 1.200 €");
    expect(t).toContain("Stand der Seiten 16.09.2026");
    expect(t).toContain(`${giroOhneZinsen} von ${giroAnzahl} Konten`);
    expect(t).toContain(`${giroOhneDispo} wird dir nach der Eröffnung kein Dispo eingeräumt`);
    expect(t).not.toMatch(/10,8\d ?%|11,\d\d ?%|12,49/);
    const tabelle = [...text(c).querySelectorAll("table")].find((x) => x.textContent!.includes("PayPal: Ratenzahlung"))!;
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(6);
  });
});

const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
