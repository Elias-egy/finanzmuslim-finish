import { fireEvent, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import AltersvorsorgeHalal, {
  AAOIFI_21,
  ALTERSVORSORGEDEPOTS,
  DATEN_AUSSAGEN,
  IIFA_ANLEIHEN,
  IIFA_VERSICHERUNG,
  ISLAMQA_RENTENKASSE,
  META,
  MIT_AVD,
  RENDITE_SATZ,
  SCHLUSS_GRUND,
  TITEL,
  TITLE_TAG,
} from "./AltersvorsorgeHalal";
import { nbsp, ohneKarte, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { DEPOT_HALAL_SATZ, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { FLATEX_RISIKO, FLATEX_SPARPLAN_KOSTEN, FLATEX_VERWAHR } from "@/data/flatexHinweise";
import { beitragName } from "@/data/wissenBeitraege";
import { BEITRAG_QUELLEN } from "@/data/beitragQuellen";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { pruefeAntwortZuerst, pruefeTop3Rechts } from "./wissenPruefung";

/** GS1 Nr. 6 (13.12.2026): /blog/altersvorsorge-halal, Hauptwort „altersvorsorge halal“ (Google-Familie), Altersvorsorgedepot nur Nebenwort, nur Depots mit Altersvorsorgedepot auf der Anbieterseite. */
describe("/blog/altersvorsorge-halal", () => {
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
      <MemoryRouter initialEntries={["/blog/altersvorsorge-halal"]}>
        <AltersvorsorgeHalal />
      </MemoryRouter>,
    ).container;
  const platz = (id: string) => depotReihe.findIndex((x) => x.id === id) + 1;

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Kopf: Title, H1 und Antwort tragen das Hauptwort, Jahr, Title unter 60, Meta 150 bis 160, H1 gleich Name im Register", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Altersvorsorge halal 2026:")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length, META).toBeGreaterThanOrEqual(150);
    expect(META.length, META).toBeLessThanOrEqual(160);
    // Hourani nie in Title oder Meta, nie auf der Seite
    expect(`${TITEL} ${META}`).not.toMatch(/Hourani/);
    expect(c.textContent).not.toMatch(/Hourani/);
    expect(beitragName("/blog/altersvorsorge-halal")).toBe(TITEL);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    pruefeAntwortZuerst(c, { hauptwort: "Altersvorsorge halal", namen: MIT_AVD.map((x) => x.a.name), moneyPage: "/vergleich/depot" });
    expect(nbsp(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime sorgen fürs Alter vor/);
    const antwort = nbsp(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(antwort).toMatch(/^Altersvorsorge halal hängt am Vertrag\./);
    expect(antwort).toContain("ab 2027");
    expect(nbsp(c.querySelector("p[data-antwort-zuerst]")!.nextElementSibling!.textContent)).toContain(`Platz ${platz(MIT_AVD[0].a.id)} von ${depotAnzahl}`);
  });

  it("nur Depots mit Altersvorsorgedepot auf der Anbieterseite, in der Reihenfolge des Vergleichs, Platz 1 (S Broker) steht nicht auf der Seite", () => {
    expect(MIT_AVD.map((x) => x.a.id)).toEqual(["flatex-depot", "smartbroker-plus-depot", "scalable-capital-free-broker"]);
    const plaetze = MIT_AVD.map((x) => platz(x.a.id));
    expect([...plaetze].sort((p, q) => p - q)).toEqual(plaetze);
    for (const k of ALTERSVORSORGEDEPOTS) expect(k.quelle).toMatch(/^https:\/\/.*altersvorsorgedepot/);
    const c = zeige();
    const tab = c.querySelector('[data-liste="altersvorsorgedepot-vergleich"]')!;
    const zeilen = [...tab.querySelectorAll("tbody tr")];
    expect(zeilen.map((z) => nbsp(z.querySelector("th")!.textContent).replace(/\*$/, ""))).toEqual(MIT_AVD.map((x) => x.a.name));
    MIT_AVD.forEach((x, i) => expect(nbsp(zeilen[i].textContent)).toContain(`${platz(x.a.id)} von ${depotAnzahl}`));
    expect(nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent)).not.toMatch(/S Broker|Trade Republic|DKB|comdirect|Consorsbank|ING /);
  });

  it("Abschnitte: Fragen als H2, Muslim-Bezug, Halal nur zugeschrieben mit Link (IIFA, AAOIFI, IslamQA), kein eigenes Urteil über die Zulage", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Altersvorsorge halal",
      "Ist eine Rentenversicherung haram?",
      "Ist Riester Rente halal?",
      "Ist die betriebliche Altersvorsorge halal?",
      "Was gilt beim Altersvorsorgedepot?",
      "Welche Depots bieten ein Altersvorsorgedepot an?",
      "Wie viel Zulage bekommst du?",
      "Wie läuft die Auszahlung im Alter?",
      "Wie wechselst du von Riester ins Altersvorsorgedepot?",
      "Fazit",
      "Häufige Fragen zur Altersvorsorge",
      "Quellen",
    ]);
    const t = nbsp(c.textContent);
    for (const href of [IIFA_VERSICHERUNG, IIFA_ANLEIHEN, AAOIFI_21, ISLAMQA_RENTENKASSE]) {
      const a = c.querySelector(`[data-vorlage="beitragstext"] a[href="${href}"]`);
      expect(a, href).not.toBeNull();
      expect(a!.getAttribute("rel")).toContain("noopener");
    }
    expect(t).toContain(DEPOT_HALAL_SATZ);
    expect(t).toContain("Beschluss 9 (9/2)");
    expect(t).toContain("Beschluss 60 (11/6)");
    // Die staatliche Zulage bekommt kein Halal-Wort, die Seite sagt nur, wie hoch sie ist
    const zulage = c.querySelector(`#wie-viel-zulage-bekommst-du`)!.closest("section")!;
    expect(nbsp(zulage.textContent)).not.toMatch(/halal|haram|erlaubt|verboten/i);
    // keine Aussage „ich habe getestet“, kein „laut“
    expect(ohneKarte(c)).not.toMatch(/\blaut\b|getestet|ich habe|Elias hat/i);
    expect(t).not.toMatch(/Bankkonto/);
    expect(c.querySelector('a[href="/blog/sind-versicherungen-haram"]')!.textContent).toBe(beitragName("/blog/sind-versicherungen-haram"));
    expect(c.querySelector('a[href="/blog/halal-etf"]')!.textContent).toBe(beitragName("/blog/halal-etf"));
  });

  it("Gesetzeslage: Zahlen der Seite stehen in den Fragen und Antworten des Bundesfinanzministeriums (Grundzulage, Kinderzulage, Bonus, Start)", () => {
    const t = nbsp(zeige().textContent);
    expect(t).toContain("höchstens 540 € Grundzulage");
    expect(t).toContain("bis 300 € Kinderzulage");
    expect(t).toContain("einmal 200 €");
    expect(t).toContain("mindestens 10 € im Monat");
    expect(t).toContain("ab dem 1. Januar 2027");
    expect(t).toContain("bis 360 € Eigenbeitrag im Jahr 50 Cent je Euro und bis 1.800 € weitere 25 Cent");
    expect(t).not.toMatch(/Frühstart/);
  });

  it("Tabellen: Anbieterseiten mit Modellen, Kosten und Start; flatex mit Fußnote und Kostenhinweis", () => {
    const c = zeige();
    const kosten = c.querySelector('[data-liste="altersvorsorgedepot-kosten"]')!;
    expect([...kosten.querySelectorAll("tbody tr")].length).toBe(MIT_AVD.length);
    const t = nbsp(c.textContent);
    expect(t).toContain(FLATEX_VERWAHR);
    expect(t).toContain(FLATEX_SPARPLAN_KOSTEN);
    expect(t).not.toMatch(/am besten für/i);
    expect(t).toContain("Core und Flex ab 01.01.2027, Plus im 1. Quartal 2027");
  });

  it("Aufrufe: Altersvorsorgedepot-Depots oben zum Vergleich, Selbsttest, dann nichts; rechts Top 3, im Schluss der Grund für das erste Depot mit Altersvorsorgedepot; flatex-Risikohinweis am Knopf", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bloecke = [...text.querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match"]);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(nbsp(bloecke[1].textContent)).toContain(selbsttestTitel("depot", depotAnzahl));
    expect(text.querySelectorAll('[data-form="eins"]').length).toBe(0);
    pruefeTop3Rechts(c, "depot");
    const eins = MIT_AVD[0].a;
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nbsp(schluss.textContent)).toContain(`Platz ${platz(eins.id)} unter ${depotAnzahl} Depots`);
    expect(nbsp(schluss.querySelector('[data-vorlage="platz-eins-grund"]')!.textContent)).toBe(SCHLUSS_GRUND);
    const a = schluss.querySelector("a")!;
    expect(a.getAttribute("href")).toBe(eins.link);
    expect(a.getAttribute("rel")).toBe("sponsored nofollow");
    expect(a.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("[data-flatex-risiko]")?.textContent).toBe(FLATEX_RISIKO);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("Rechner: Zulage und Kapital folgen den Reglern, die Rendite ist als Annahme ausgewiesen, der Vergleichssatz nennt Quelle und Stand", () => {
    const c = zeige();
    const r = c.querySelector('[data-rechner="altersvorsorge-zulage"]')!;
    expect(r).not.toBeNull();
    // Start: 50 € im Monat, keine Kinder, nicht unter 25: 600 € im Jahr, Zulage 180 + 60 = 240 €
    expect(nbsp(r.querySelector("[data-zulage-jahr]")!.textContent)).toMatch(/^240\s?€$/);
    fireEvent.change(r.querySelector("#av-monat")!, { target: { value: "150" } });
    expect(nbsp(r.querySelector("[data-zulage-jahr]")!.textContent)).toMatch(/^540\s?€$/);
    fireEvent.change(r.querySelector("#av-monat")!, { target: { value: "10" } });
    expect(nbsp(r.querySelector("[data-zulage-jahr]")!.textContent)).toMatch(/^60\s?€$/);
    expect(nbsp(r.querySelector("[data-rechner-hinweis]")!.textContent)).toContain("Die Rendite ist eine Annahme, keine Prognose");
    expect(nbsp(RENDITE_SATZ ?? "")).toMatch(/iShares MSCI World Islamic hat in 5 Jahren \+75,47 % gemacht, das sind rund 11,9 % im Jahr \(justETF, 30\.10\.2026\)/);
    expect(nbsp(r.textContent)).toContain("Das ist die Vergangenheit");
  });

  it("Quellen: höchstens 8 Zeilen mit Link, Gremien mit Nummer und Jahr, kein Gelehrter außer den Gremien", () => {
    const liste = BEITRAG_QUELLEN["altersvorsorge-halal"];
    expect(liste.length).toBeLessThanOrEqual(8);
    expect(liste.every((q) => q.url && q.stand === "13.12.2026")).toBe(true);
    expect(liste.map((q) => q.url)).toEqual(
      expect.arrayContaining([IIFA_VERSICHERUNG, IIFA_ANLEIHEN, AAOIFI_21, ISLAMQA_RENTENKASSE, "https://www.bundesfinanzministerium.de/Content/DE/FAQ/reform-der-privaten-altersvorsorge.html"]),
    );
    expect(JSON.stringify(liste)).not.toMatch(/Hourani|ilmCast/);
  });

  it("FAQ: Antworten aus dem Ministerium, genau eine Halal-Frage, ETFs aus einem ungeförderten Depot nicht übertragbar", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')];
    const antwort = (frage: string) => {
      const h = h3.find((x) => x.textContent === frage);
      expect(h, frage).toBeDefined();
      return nbsp(h!.nextElementSibling!.textContent);
    };
    expect(h3.filter((h) => /halal/i.test(h.textContent ?? "")).map((h) => h.textContent)).toEqual(["Ist ein Altersvorsorgedepot halal?"]);
    expect(antwort("Kann ich meine ETFs ins Altersvorsorgedepot übertragen?")).toContain("Aus einem normalen Depot nicht");
    expect(antwort("Was passiert mit meinem Rürup-Vertrag?")).toContain("nicht vorgesehen");
    expect(antwort("Ab wann gibt es das Altersvorsorgedepot?")).toContain("1. Januar 2027");
  });

  it("Links, Bilder und Text nach der Prüfliste", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    pruefeText(c);
  });
});
