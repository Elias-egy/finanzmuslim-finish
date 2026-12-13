import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import Kinderdepot, { BGB_1626, BGB_1642, BMF_FRUEHSTART, DATEN_AUSSAGEN, GRUNDFREIBETRAG, KINDERDEPOTS, META, MIT_KINDERDEPOT, SCHLUSS_GRUND, TITEL, TITLE_TAG } from "./Kinderdepot";
import { nbsp, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { DEPOT_HALAL_SATZ, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { FLATEX_RISIKO, FLATEX_SPARPLAN_KOSTEN, FLATEX_VERWAHR } from "@/data/flatexHinweise";
import { beitragName } from "@/data/wissenBeitraege";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { pruefeAntwortZuerst, pruefeTop3Rechts } from "./wissenPruefung";

/** SEO117 R5 (08.12.2026): /blog/kinderdepot, Hauptwort „kinderdepot“ (Semrush 3.600), nur Depots mit belegtem Kinderdepot. */
describe("/blog/kinderdepot", () => {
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
      <MemoryRouter initialEntries={["/blog/kinderdepot"]}>
        <Kinderdepot />
      </MemoryRouter>,
    ).container;
  const platz = (id: string) => depotReihe.findIndex((x) => x.id === id) + 1;

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Kopf: Title, H1 und erster Satz beginnen mit dem Hauptwort, Jahr, Title unter 60, Meta 150 bis 160, H1 gleich Name im Register", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Kinderdepot 2026:")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(beitragName("/blog/kinderdepot")).toBe(TITEL);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    // SEO118-09: erst die Hook (Pain Point der Eltern), dann die Antwort mit dem Hauptwort, ohne „Kinderdepot:“ vorn.
    pruefeAntwortZuerst(c, { hauptwort: "Kinderdepot", namen: MIT_KINDERDEPOT.map((x) => x.a.name), moneyPage: "/vergleich/depot" });
    expect(nbsp(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele muslimische Eltern wollen für ihr Kind sparen, aber ohne Zinsen\. Hier siehst du/);
    expect(nbsp(c.querySelector("p[data-antwort-zuerst]")!.textContent)).toMatch(/^Ein Kinderdepot ist ein Depot auf den Namen deines Kindes/);
  });

  it("nur Depots mit belegtem Kinderdepot, in der Reihenfolge des Vergleichs, je mit Seite des Anbieters und Zins-Quelle", () => {
    expect(MIT_KINDERDEPOT.map((x) => x.a.id)).toEqual(["flatex-depot", "scalable-capital-free-broker", "traders-place-depot"]);
    const plaetze = MIT_KINDERDEPOT.map((x) => platz(x.a.id));
    expect([...plaetze].sort((p, q) => p - q)).toEqual(plaetze);
    for (const k of KINDERDEPOTS) {
      expect(k.quelle.kinderdepot).toMatch(/^https:\/\/.*kinder/);
      expect(k.zinsen).toMatch(/0 % Zinsen/);
    }
    const c = zeige();
    const tab = c.querySelector('[data-liste="kinderdepot-vergleich"]')!;
    const zeilen = [...tab.querySelectorAll("tbody tr")];
    expect(zeilen.map((z) => nbsp(z.querySelector("th")!.textContent))).toEqual(MIT_KINDERDEPOT.map((x) => x.a.name));
    MIT_KINDERDEPOT.forEach((x, i) => expect(nbsp(zeilen[i].textContent)).toContain(`${platz(x.a.id)} von ${depotAnzahl}`));
    // S Broker (Platz 1) ohne belegtes Kinderdepot steht nicht auf der Seite
    expect(nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent)).not.toMatch(/S Broker|Trade Republic|DKB|comdirect|Consorsbank/);
  });

  it("Abschnitte und Zahlen: Grundfreibetrag 2026 aus § 32a EStG, Sparer-Pauschbetrag, Halal nur mit DEPOT_HALAL_SATZ", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Kinderdepot",
      "Was ist ein Kinderdepot?",
      "Kinderdepot als Muslim: Worauf achtest du?",
      "Frühstart-Rente: Ist sie halal?",
      "Wie eröffnest du ein Kinderdepot?",
      "ETF Sparplan für Kinder: Welche Halal ETFs?",
      "Kinderdepot oder eigenes Depot?",
      "Welche Steuern gelten beim Kinderdepot?",
      "Was passiert mit dem Kinderdepot, wenn dein Kind 18 wird?",
      "Fazit",
      "Häufige Fragen zum Kinderdepot",
      "Quellen",
    ]);
    const t = nbsp(c.textContent);
    expect(GRUNDFREIBETRAG).toBe("12.348 €");
    expect(t).toContain("Grundfreibetrag von 12.348 € im Jahr 2026");
    expect(t).toContain("1.000 € Kapitalerträge im Jahr ohne Steuer");
    expect(t).toContain(DEPOT_HALAL_SATZ);
    expect(t).toContain("Junior Depot");
    // GS1 Nr. 9: Gesetz seit 16.10.2026 beschlossen (BMF), Abschnitt zur Frühstart-Rente mit Gelehrten-Aussage nur zugeschrieben (IIFA 60), kein eigenes Urteil.
    const fr = c.querySelector(`#${"fruehstart-rente-halal"}`)!.closest("section")!;
    const frT = nbsp(fr.textContent);
    expect(frT).toContain("am 16. Oktober 2026 beschlossen");
    expect(frT).toContain("1. Januar 2027");
    expect(frT).toContain("10 € im Monat");
    expect(frT).toContain("Ein bestehendes Kinderdepot kann die Zahlung nicht aufnehmen");
    expect(frT).toContain("Internationale Islamische Fiqh-Akademie nennt verzinste Anleihen");
    expect(frT).not.toMatch(/ist halal|ist haram|ist erlaubt|ist verboten/);
    expect(fr.querySelector(`a[href="${BMF_FRUEHSTART}"]`)).not.toBeNull();
    expect(fr.querySelector('a[href="/blog/altersvorsorge-halal"]')).not.toBeNull();
    expect(c.querySelector('a[href="/blog/depot-eroeffnen"]')!.textContent).toBe(beitragName("/blog/depot-eroeffnen"));
  });

  it("Aufrufe: Kinderdepot-Depots oben zum Vergleich, Selbsttest, dann der Top-3-Block; rechts Top 3, im Schluss der Grund für das erste Depot mit Kinderdepot; flatex-Pflichten am Knopf zu flatex", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const bloecke = [...text.querySelectorAll('[data-vorlage="aufruf-block"]')];
    // SEO118-09: kein Aufruf im Text direkt zu einem Anbieter, der Top-3-Block ersetzt den alten Platz-1-Block.
    // Die Top 3 stehen einmal: der frühe Block mit den Depots, die ein Kinderdepot haben (passender als die allgemeine Top 3).
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match"]);
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(nbsp(bloecke[1].textContent)).toContain(selbsttestTitel("depot", depotAnzahl));
    expect(text.querySelectorAll('[data-form="eins"]').length).toBe(0);
    pruefeTop3Rechts(c, "depot");
    const eins = MIT_KINDERDEPOT[0].a;
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(nbsp(schluss.textContent)).toContain(`Platz ${platz(eins.id)} unter ${depotAnzahl} Depots`);
    expect(nbsp(schluss.querySelector('[data-vorlage="platz-eins-grund"]')!.textContent)).toBe(SCHLUSS_GRUND);
    {
      const a = schluss.querySelector("a")!;
      expect(a.getAttribute("href")).toBe(eins.link);
      expect(a.getAttribute("rel")).toBe("sponsored nofollow");
      // financeAds 30.11.2026: Risikohinweis an jedem Knopf zu flatex
      expect(schluss.querySelector("[data-flatex-risiko]")?.textContent).toBe(FLATEX_RISIKO);
    }
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    const t = nbsp(c.textContent);
    expect(t).toContain(FLATEX_VERWAHR);
    expect(t).toContain(FLATEX_SPARPLAN_KOSTEN);
    expect(t).not.toMatch(/am besten für/i);
    expect(c.querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
  });

  it("SEO118 R11 A1: KI-Frage für die Kinder und Eigentum nach §§ 1626, 1642 BGB als FAQ, Antwort zuerst aus den Daten, flatex nie vorn, Kinderdepot höchstens einmal je Antwort", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')];
    const antwort = (frage: string) => {
      const h = h3.find((x) => x.textContent === frage);
      expect(h, frage).toBeDefined();
      return nbsp(h!.nextElementSibling!.textContent);
    };
    const kinder = antwort("Wie kann ich als Muslim für meine Kinder Geld anlegen?");
    const eins = MIT_KINDERDEPOT[0].a;
    expect(kinder.startsWith("Du legst es in einem Kinderdepot auf den Namen deines Kindes an, ohne Zinsen aufs Guthaben.")).toBe(true);
    expect(kinder).toContain(`${MIT_KINDERDEPOT.length} Depots aus unserem Vergleich bieten das, ${eins.name} auf Platz ${platz(eins.id)} von ${depotAnzahl}.`);
    expect(kinder).not.toMatch(/vorn|beste|Nummer 1|Testsieger|halal ist|ist halal/i);
    expect((kinder.match(/Kinderdepot/g) ?? []).length).toBe(1);
    const geld = antwort("Wem gehört das Geld im Kinderdepot?");
    expect(geld.startsWith("Das Geld gehört deinem Kind")).toBe(true);
    expect(geld).toContain("§ 1626 BGB");
    expect(geld).toContain("Grundsätzen einer wirtschaftlichen Vermögensverwaltung");
    expect(geld).not.toMatch(/Kinderdepot/);
    expect(c.querySelector(`a[href="${BGB_1642}"]`)!.textContent).toBe("§ 1642 BGB");
    expect(c.querySelector(`a[href="${BGB_1626}"]`)!.textContent).toBe("§ 1626 BGB");
    // GS1 Nr. 9: Frage zur Frühstart-Rente, Antwort zuerst; Satz-Aufruf zum Vergleich im ersten Drittel
    expect(antwort("Bekommt mein Kind die Frühstart-Rente im Kinderdepot?").startsWith("Nein.")).toBe(true);
    expect(antwort("Wie läuft das Kinderdepot bei Scalable Capital?")).toContain("0 % Zinsen");
    expect(c.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/depot");
    // „Ist ein Kinderdepot halal?“ bleibt die eine Halal-Frage.
    expect(h3.filter((h) => /halal/i.test(h.textContent ?? "")).map((h) => h.textContent)).toEqual(["Ist ein Kinderdepot halal?"]);
  });

  it("Links, Bilder und Text nach der Prüfliste", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    pruefeText(c);
  });
});
