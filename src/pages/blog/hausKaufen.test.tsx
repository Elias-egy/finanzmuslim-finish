import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import HausKaufenOhneZinsen, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/HausKaufenOhneZinsen";
import { topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeBrueckeGiro, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W2, Zeile L16: /blog/haus-kaufen-ohne-zinsen als Guide im neuen Design (05-system.md Abschnitt 3.5 und 4). */
const NR_EINS = topDrei()[0].anbieter;
const DEPOT = "/vergleich/depot";

describe("/blog/haus-kaufen-ohne-zinsen", () => {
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
      <MemoryRouter initialEntries={["/blog/haus-kaufen-ohne-zinsen"]}>
        <HausKaufenOhneZinsen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Kopf: Hauptwort „Haus kaufen ohne Zinsen“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Haus kaufen ohne Zinsen: Islamische Baufinanzierung 2026");
    expect(TITLE_TAG).toBe("Haus kaufen ohne Zinsen 2026: Islamische Baufinanzierung");
    pruefeKopf(c, { hauptwort: "Haus kaufen ohne Zinsen", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Depot", veroeffentlicht: "15.08.2026", aktualisiert: "09.12.2026", jahrInH1: true, titleHauptwort: "Haus kaufen ohne Zinsen" });
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, Money Page im ersten Drittel, Länge des Guides", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Haus kaufen ohne Zinsen", namen: [], moneyPage: DEPOT });
    // SEO118-09: Hook zuerst, Antwort ohne „Hauptwort“-Vorsatz
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe(
      "Ein Haus ist die größte Anschaffung deines Lebens, und die Bank bietet dir sofort den Baukredit an. Hier siehst du, welche Wege es als Muslim ohne Zinsen gibt.",
    );
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Beim Haus kaufen ohne Zinsen ist der normale Baukredit/);
    // SEO112: kein Anbieter und kein Platz im ersten Absatz (Elias)
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).not.toMatch(/Platz 1 von/);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, vier KI-Fragen und Nebenwörter wörtlich, keine „islamische Bank“, nur die KT Bank heißt islamisch", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Wie kann ich als Muslim in Deutschland ein Haus kaufen, ohne Zinsen?",
        "Warum ist ein normaler Baukredit ein Problem?",
        "Wie funktioniert Murabaha bei einem Haus?",
        "Ist Mietkauf halal?",
        "Wie funktioniert der gemeinsame Hauskauf mit einem Partner?",
        "Gilt die Fatwa von 1999 auch für mich?",
        "Gibt es eine islamische Baufinanzierung in Deutschland?",
        "Bietet die KT Bank eine Baufinanzierung an?",
        "Kann ich ein Haus direkt vom Eigentümer in Raten kaufen?",
        "Worauf muss ich im Vertrag achten?",
        "Wie spare ich als Muslim für ein Haus, ohne dass Zinsen anfallen?",
        "Häufige Fragen",
      ],
      fragenWoertlich: [
        "Wie kann ich als Muslim in Deutschland ein Haus kaufen, ohne Zinsen?",
        "Wie spare ich als Muslim für ein Haus, ohne dass Zinsen anfallen?",
        "Bietet die KT Bank eine Baufinanzierung an?",
        "Gibt es eine islamische Baufinanzierung in Deutschland?",
      ],
    });
    const t = nb(text(c).textContent);
    expect(t).not.toMatch(/islamische[nrsm]? Bank\b/);
    // KI-Frage 1: Name und Zahl in den ersten Sätzen
    const frage = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Wie kann ich als Muslim in Deutschland ein Haus kaufen, ohne Zinsen?")!;
    const zwei = nb(frage.closest("section")!.querySelector("p")!.textContent);
    // SEO112: kein Anbieter im ersten Absatz (Elias), der Name steht nur im Aufruf-Block und unter „Wie spare ich …“
    expect(zwei).not.toContain(NR_EINS.name);
  });

  it("Aufrufe (SEO116-09): Brücke vom Baukredit zum Girokonto mit genau einem Aufruf (Platz 1 der Girokonten), keine Depot-Blöcke, Karte rechts und Schluss zu Platz 1 des Girokonto-Vergleichs", () => {
    const c = zeige();
    pruefeBrueckeGiro(c, { anteilMin: 0.15, anteilMax: 0.45 });
    const bruecke = c.querySelector('[data-vorlage="bruecke-girokonto"]')!;
    expect(bruecke.closest("section")!.querySelector("h2")!.textContent).toBe("Warum ist ein normaler Baukredit ein Problem?");
    expect(nb(bruecke.textContent)).toContain("Und Zinsen stecken nicht nur im Baukredit.");
  });

  it("Links: Money Page, ETF Sparplan Vergleich (Linkplan), Geschwister mit Registernamen, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [DEPOT, "/vergleich/etf-sparplan", "/blog/ratenzahlung-haram", "/blog/ist-leasing-haram", "/blog/sind-versicherungen-haram", "/blog/islamische-bank-deutschland", "/blog/halal-investieren"],
      geschwisterMin: 4,
    });
    expect(text(c).querySelector('a[href="/vergleich/etf-sparplan"]')!.textContent).toBe("ETF Sparplan Vergleich");
    expect(text(c).querySelector('a[href="/vergleich/depot"]')!.textContent).toBe("Die besten Halal-Depots im Vergleich");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/haus-kaufen-ohne-zinsen", faqFragen: FRAGEN.map((f) => f.frage) });
  });

  it("Inhalt: Zahlen aus den Daten, Quelle der Aussagen, Beispiel mit erfundenen Zahlen", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
    expect(t).toContain("Stand September 2025");
    expect(t).toContain("260.000 Euro");
    expect(t).toContain("Ein Beispiel zum Durchrechnen");
    expect(nb(c.querySelector("footer, [data-vorlage='fuss']")?.textContent ?? c.textContent)).toContain("Die Zahlen in den Beispielen sind erfunden");
  });

  it("Hourani sparsam (Elias SEO110-01): keine Folge, keine Zeitangabe, kein ilmCast im Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast/);
    expect(t.split("Hourani").length - 1).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
