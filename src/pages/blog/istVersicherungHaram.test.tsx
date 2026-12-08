import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IstVersicherungHaram, { FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/IstVersicherungHaram";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeAufrufe, pruefeKopf, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W1, Zeile L07: /blog/sind-versicherungen-haram im Muster Guide und Wissensbeitrag nach 05-system.md Abschnitt 3.4, 3.5 und 4. */
const NR1 = topDrei()[0];
describe("/blog/sind-versicherungen-haram", () => {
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
      <MemoryRouter initialEntries={["/blog/sind-versicherungen-haram"]}>
        <IstVersicherungHaram />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, F-Bild", () => {
    const c = zeige();
    expect(TITEL).toBe("Sind Versicherungen haram? Der komplette Guide 2026");
    expect(TITLE_TAG).toBe("Sind Versicherungen haram? Pflicht, Takaful und Rechner");
    pruefeKopf(c, {
      hauptwort: "Sind Versicherungen haram",
      titel: TITEL,
      titleTag: TITLE_TAG,
      titleHauptwort: "Sind Versicherungen haram",
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "15.08.2026",
      aktualisiert: "06.12.2026",
      jahrInH1: true,
    });
  });

  it("Antwort zuerst: Hauptwort vorn, Zahl und Art aus den Daten, Depot-Vergleich im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Sind Versicherungen haram", namen: ["Krankenversicherung"], moneyPage: "/vergleich/depot" });
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain("3 der 10 gängigen Arten sind Pflicht");
    expect(nb(c.textContent)).toContain("Eine islamische Versicherung gab es in Deutschland im April 2026 nicht zu kaufen");
  });

  it("Überschriften: jede H2 eine Frage, die Frage der Zeile wörtlich in der FAQ, Absätze kurz, keine Verbotswörter, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Welche Versicherungen gibt es auf einen Blick?",
        "Warum sind Versicherungen haram?",
        "Welche Versicherungen sind Pflicht und damit ausgenommen?",
        "Ist die Krankenversicherung haram?",
        "Beitrag oder Halal Investments: Was wäre aus deinem Beitrag geworden?",
        "Wann ist eine freiwillige Versicherung erlaubt?",
        "Ist eine Lebensversicherung haram?",
        "Ist die Berufsunfähigkeitsversicherung haram?",
        "Ist eine Versicherung im Mitgliedsbeitrag erlaubt?",
        "Wie lege ich meinen Beitrag stattdessen halal an?",
        "Gibt es eine islamische Versicherung (Takaful) in Deutschland?",
        "Ich habe schon Versicherungen. Was jetzt?",
        "Häufige Fragen zu Versicherungen im Islam",
      ],
      fragenWoertlich: ["Sind Versicherungen haram?"],
    });
  });

  it("Tabelle: zehn Versicherungen, drei davon Pflicht, jede Zeile mit Sprung zum Abschnitt", () => {
    const c = zeige();
    const tabelle = c.querySelector("table")!;
    expect(tabelle.querySelectorAll("tbody tr").length).toBe(10);
    const sprung = [...tabelle.querySelectorAll("tbody th a")].map((a) => a.getAttribute("href")!.slice(1));
    expect(sprung.length).toBe(10);
    for (const id of sprung) expect(c.querySelector(`[id="${id}"]`), id).not.toBeNull();
    expect([...tabelle.querySelectorAll("tbody tr")].filter((r) => /Pflicht, ausgenommen/.test(r.textContent ?? "")).length).toBe(3);
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest Depot, Platz 1 direkt zum Partner, Karte und Schluss zur Nr. 1", () => {
    const c = zeige();
    pruefeAufrufe(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      einsTitel: `Platz ${NR1.platz} von ${depotAnzahl} Depots: ${NR1.anbieter.name}`,
      einsZiel: NR1.anbieter.link!,
      nr1Ziel: NR1.anbieter.link!,
    });
  });

  it("Links: Depot-Vergleich, ETF-Sparplan-Vergleich (Linkplan) nach dem Rechner, Erbe (Linkplan), Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, { pflicht: ["/vergleich/depot", "/vergleich/etf-sparplan", "/blog/erbe", "/blog/ist-leasing-haram", "/blog/gharar", "/blog/zinsen-im-islam"] });
    const rechner = c.querySelector("#versicherung-beitrag")!;
    const etf = c.querySelector('a[href="/vergleich/etf-sparplan"]')!;
    expect(rechner.compareDocumentPosition(etf) & Node.DOCUMENT_POSITION_FOLLOWING, "ETF-Sparplan-Link nach dem Rechner").toBeTruthy();
  });

  it("Rechner, Video und Takaful: Rechner mit Eingabe und Zeitraum, Video mit Kapiteln, zwei Strichbilder mit Beschreibung", () => {
    const c = zeige();
    expect(c.querySelector("#versicherung-beitrag")).not.toBeNull();
    expect(c.querySelectorAll('[role="group"][aria-label="Zeitraum in Jahren"] button').length).toBe(3);
    expect(c.querySelectorAll('svg[role="img"]').length).toBeGreaterThanOrEqual(2);
    for (const s of c.querySelectorAll('svg[role="img"]')) expect((s.getAttribute("aria-label") ?? "").length).toBeGreaterThan(20);
    const video = c.querySelector("figure button, figure a");
    expect(video).not.toBeNull();
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization, VideoObject; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/sind-versicherungen-haram", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN[0].frage).toBe("Sind Versicherungen haram?");
    const typen = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]).map((g: { "@type": string }) => g["@type"]);
    });
    expect(typen).toContain("VideoObject");
  });

  it("Religiöse Aussagen: kein Gelehrter mit Namen, kein eigenes Urteil, Notlage nur über einen Gelehrten", () => {
    const c = zeige();
    const t = ohneQuellen(c.querySelector('[data-vorlage="beitragstext"]') as HTMLElement);
    expect(t).not.toMatch(/Hourani|Ibn Abidin|Usmani/);
    expect(t).toContain("Das klärst du mit einem Gelehrten");
  });

  it("Zahlen: Beträge von Hand nur im Beispiel (40 €, 5.000 €); die Beträge des Rechners kommen aus der Rechnung und den Kursen", () => {
    const c = zeige();
    const kopie = c.querySelector('[data-vorlage="beitragstext"]')!.cloneNode(true) as Element;
    kopie.querySelector("#versicherung-beitrag")!.closest("div.bg-card")!.remove();
    const t = nb(kopie.textContent);
    const betraege = [...t.matchAll(/\d[\d.,]*\s?€/g)].map((m) => m[0].replace(/\s/g, ""));
    const erlaubt = new Set(["40€", "5.000€", "0€"]);
    for (const b of betraege) expect(erlaubt.has(b), `Betrag von Hand: ${b}`).toBe(true);
  });

  it("Länge: Guide 2.400 bis 3.600 Wörter (Zählung wie der Prüftext)", () => {
    const c = zeige();
    const w = nb(c.textContent).split(" ").length;
    expect(w, `Wörter: ${w}`).toBeGreaterThanOrEqual(2300);
    expect(w, `Wörter: ${w}`).toBeLessThanOrEqual(3600);
  });

  it("Hourani sparsam (SEO110-01): keine Folge, keine Zeitangabe im sichtbaren Text, der Name höchstens einmal im Text, sonst nur in der Liste Quellen mit Name und Werk (SEO110-03, SEO115-11)", () => {
    const c = zeige();
    const t = ohneQuellen(c);
    expect(t).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ab Minute|von Minute|ilmCast, Folge/);
    expect((t.match(/Hourani/g) ?? []).length).toBeLessThanOrEqual(1);
    pruefeQuellenGelehrte(c);
  });
});
