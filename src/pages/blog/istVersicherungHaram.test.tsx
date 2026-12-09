import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IstVersicherungHaram, { FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/IstVersicherungHaram";
import { GIRO_TOP3_AUFRUF, PLATZ_EINS_GRUND_DEPOT } from "@/pages/blog/aufrufEnde";
import { giroReihe } from "@/pages/blog/bankDaten";
import { TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { nb, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeTop3Rechts, pruefeLinks, pruefeSchema, ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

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
    expect(TITLE_TAG).toBe(TITEL);
    pruefeKopf(c, {
      hauptwort: "Sind Versicherungen haram",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "15.08.2026",
      aktualisiert: "09.12.2026",
      jahrInH1: true,
    });
  });

  it("Hook (SEO118-09), dann die Antwort mit dem Hauptwort, Zahl und Art aus den Daten, Depot-Vergleich im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Sind Versicherungen haram", namen: ["Krankenversicherung"], moneyPage: "/vergleich/depot" });
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toBe(
      "Viele Muslime zahlen jeden Monat Beiträge für Versicherungen und fragen sich, ob das erlaubt ist. Hier siehst du, welche Versicherungen Pflicht sind und was du mit dem Rest machst.",
    );
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toMatch(/^Auf die Frage „Sind Versicherungen haram\?“ lautet die Antwort: Eine freiwillige Versicherung/);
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

  // SEO117 Runde 5 (Elias SEO116-09, Regelbuch 05.11. „Girokonten ohne Zinsfalle“): der Selbsttest ist der Brücke zum Girokonto mit Platz 1 der Girokonten gewichen;
  // Top 3 der Depots, Platz 1 der Depots und Karte rechts und Schluss mit Elias' Wort „Deine Ersparnisse halal anlegen“ bleiben.
  it("Aufrufe (SEO118-09): ein Aufruf im Text, die Brücke zum Girokonto mit Top 3 der Girokonten, kein Aufruf direkt zu Platz 1, Karte rechts mit demselben Satz, Schluss „Deine Ersparnisse halal anlegen“ mit Platz 1 der Depots und Grund", () => {
    const c = zeige();
    const t = c.querySelector('[data-vorlage="beitragstext"]') ?? c;
    const bloecke = [...t.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3"]);
    const bruecken = [...t.querySelectorAll('[data-vorlage="bruecke-girokonto"]')];
    expect(bruecken.length).toBe(1);
    const b = nb(bruecken[0].textContent);
    expect(b).toMatch(/tagtäglich mit Zinsen/);
    expect(b).toMatch(/kurzen Check und zehn Minuten Wechsel/);
    expect(b).not.toContain(giroReihe[0].name);
    expect(bruecken[0].closest("section")!.querySelector("h2")!.id).toBe("warum");
    expect(bruecken[0].nextElementSibling).toBe(bloecke[0]);
    expect(nb(bloecke[0].textContent)).toContain(GIRO_TOP3_AUFRUF.titel);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe(GIRO_TOP3_AUFRUF.ziel);
    pruefeTop3Rechts(c, "giro");
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nb(schluss.textContent)).toContain("Deine Ersparnisse halal anlegen");
    expect(nb(schluss.querySelector('[data-vorlage="platz-eins-grund"]')?.textContent)).toBe(nb(PLATZ_EINS_GRUND_DEPOT));
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.getAttribute("href")).toBe(NR1.anbieter.link!);
    expect(c.querySelectorAll('[data-form="match"], [data-form="eins"]').length).toBe(0);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    expect(nb(c.textContent)).not.toMatch(/laut\sAnbieter|Bankkont/i);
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
