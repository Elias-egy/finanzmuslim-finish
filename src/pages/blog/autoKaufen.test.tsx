import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import AutoKaufenOhneZinsen, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/AutoKaufenOhneZinsen";
import { DEPOT_TOP3_AUFRUF, PLATZ_EINS_GRUND_DEPOT } from "./aufrufEnde";
import { DESWEGEN_DEPOT } from "./GiroBruecke";
import { TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeTop3Rechts, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W2, Zeile L17: /blog/auto-kaufen-ohne-zinsen als Guide im neuen Design (05-system.md Abschnitt 3.5 und 4). */
const NR_EINS = topDrei()[0].anbieter;
const DEPOT = "/vergleich/depot";

describe("/blog/auto-kaufen-ohne-zinsen", () => {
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
      <MemoryRouter initialEntries={["/blog/auto-kaufen-ohne-zinsen"]}>
        <AutoKaufenOhneZinsen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Kopf: Hauptwort „Auto kaufen ohne Zinsen halal“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Auto kaufen ohne Zinsen halal? Der komplette Guide 2026");
    expect(TITLE_TAG).toBe("Auto kaufen ohne Zinsen halal? Halal Auto finanzieren 2026");
    pruefeKopf(c, { hauptwort: "Auto kaufen ohne Zinsen halal", titel: TITEL, titleTag: TITLE_TAG, meta: META, rubrik: "Depot", veroeffentlicht: "05.09.2026", aktualisiert: "09.12.2026", jahrInH1: true });
  });

  it("Antwort zuerst: Hauptwort vorn, Name und Zahl aus den Daten, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Auto kaufen ohne Zinsen halal", namen: [], moneyPage: DEPOT });
    // SEO118-09: Hook zuerst, Antwort ohne „Hauptwort“-Vorsatz
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe(
      "Du brauchst ein Auto, und die Bank oder der Hersteller bietet dir sofort eine Finanzierung an. Hier siehst du, welche Wege zum Auto ohne Zinsen für dich als Muslim gehen.",
    );
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Auf die Frage „Auto kaufen ohne Zinsen halal\?“ lautet die Antwort: Über einen Bankkredit/);
    // SEO112: kein Anbieter und kein Platz im ersten Absatz (Elias)
    expect(nb(c.querySelector("p[data-antwort-zuerst]")!.textContent)).not.toMatch(/Platz 1 von/);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, zwei KI-Fragen und Nebenwörter wörtlich, Absätze kurz, keine Verbotswörter, „islamische Bank“ nur mit der KT Bank", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Auto kaufen ohne Zinsen halal: welche Möglichkeiten gibt es?",
        "Warum ist eine Autofinanzierung über die Bank haram?",
        "Was steckt hinter 0 Prozent im Autohaus?",
        "Wie kann ich ein Auto ohne Zinsen finanzieren?",
        "Wie kaufst du ein Auto über einen Zwischenhändler?",
        "Woran erkenne ich eine echte Halal-Autofinanzierung?",
        "Gibt es in Deutschland eine halal Autofinanzierung?",
        "Kann ich über die KT Bank ein Auto finanzieren?",
        "Ist Leasing eine Lösung statt Kauf?",
        "Welche Sonderfälle begegnen mir beim Autokauf?",
        "Wie spare ich auf ein Auto, ohne dass Zinsen anfallen?",
        "Häufige Fragen",
      ],
      fragenWoertlich: [
        "Auto kaufen ohne Zinsen halal: welche Möglichkeiten gibt es?",
        "Kann ich über die KT Bank ein Auto finanzieren?",
        "Wie kann ich ein Auto ohne Zinsen finanzieren?",
        "Gibt es in Deutschland eine halal Autofinanzierung?",
        "Ist es möglich, ein Auto halal zu finanzieren?",
      ],
    });
    const t = nb(text(c).textContent);
    expect(t).not.toMatch(/islamische[nrsm]? Bank\b/);
    // KI-Frage 1: Name und Zahl in den ersten Sätzen
    const frage = [...c.querySelectorAll("h2")].find((h) => h.textContent === "Auto kaufen ohne Zinsen halal: welche Möglichkeiten gibt es?")!;
    const antwort = nb(frage.closest("section")!.querySelector("p")!.textContent);
    // SEO112: kein Anbieter im ersten Absatz (Elias), der Name steht nur im Aufruf-Block und unter „Wie spare ich …“
    expect(antwort).not.toContain(NR_EINS.name);
  });

  it("Aufrufe (SEO118-09): Brücke zum Depot am Ende von „Wie spare ich …“ mit genau einem Aufruf (Top 3 der Depots), kein Aufruf direkt zu Platz 1, rechts derselbe Satz, Schluss mit Platz 1 und Grund", () => {
    const c = zeige();
    const t = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bruecke = t.querySelector('[data-vorlage="bruecke-depot"]')!;
    expect(bruecke).not.toBeNull();
    expect(nb(bruecke.textContent)).toContain(DESWEGEN_DEPOT);
    expect(nb(bruecke.textContent), "kein Name von Platz 1 in der Brücke").not.toContain(NR_EINS.name);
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
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(NR_EINS.link!);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("Links: Money Page, Geschwister mit Registernamen, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [DEPOT, "/blog/ratenzahlung-haram", "/blog/ist-leasing-haram", "/blog/zinsen-im-islam", "/blog/haus-kaufen-ohne-zinsen", "/blog/sind-versicherungen-haram", "/blog/islamische-bank-deutschland", "/vorlagen/vertrags-ampel/voll-6kd2", "/sparzielrechner"],
      geschwisterMin: 4,
    });
    expect(text(c).querySelector('a[href="/vergleich/depot"]')!.textContent).toBe("Die besten Halal-Depots im Vergleich");
    expect(c.querySelector('a[href="/blog/auto-kaufen-ohne-zinsen-halal"]')).toBeNull();
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization, VideoObject; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/auto-kaufen-ohne-zinsen", faqFragen: FRAGEN.map((f) => f.frage) });
    expect([...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent).join("")).toContain('"VideoObject"');
  });

  it("Inhalt: Beispiel von Hourani, Fünf-Wege-Tabelle, Prüf-Tabelle, Video, Zahlen aus den Daten", () => {
    const c = zeige();
    const t = nb(text(c).textContent);
    expect(t).toContain("Das Auto kostet 10.000 Euro");
    expect(t).toContain("12.000 Euro bei einem Zinssatz von 0 %");
    expect(t).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
    // Elias, Rückmeldung 06.12.2026: keine Norisbank in diesem Beitrag, auch nicht als „Konto auf Platz 1“
    expect(t).not.toContain("Norisbank");
    const tabellen = [...text(c).querySelectorAll("table")];
    expect(tabellen.length).toBe(2);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(5);
    expect(tabellen[1].querySelectorAll("tbody tr").length).toBe(4);
    expect(c.querySelector('button[aria-label^="Video abspielen"]')).not.toBeNull();
    expect(FRAGEN.length).toBe(10);
  });

  it("Hourani sparsam (Elias SEO110-01): keine Folge, keine Zeitangabe, kein ilmCast im Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|ilmCast/);
    expect(t.split("Hourani").length - 1).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
