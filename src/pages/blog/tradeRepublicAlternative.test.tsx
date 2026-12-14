import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradeRepublicAlternative, { ALTERNATIVEN, DATEN_AUSSAGEN, KOSTENLOS_DATEN, META, NICHT_EMPFOHLEN, TITEL, TITLE_TAG, TR_PLATZ, WENN_NIMM } from "./TradeRepublicAlternative";
import { nbsp, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufrufeDepotStandard } from "./aufrufeSeo118";
import { pruefeAntwortZuerst } from "./wissenPruefung";
import { anzahl, depotAnzahl, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { kreditKurz, kreditSache, zinsHinweis } from "@/data/zinsHinweise";
import { topDrei } from "@/components/blog/bausteine2";
import { beitragName } from "@/data/wissenBeitraege";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/** SEO116 (08.12.2026): /blog/trade-republic-alternative als eigene Seite, Hauptwort „trade republic alternative“ (Semrush 1.600, KD 18). */
describe("/blog/trade-republic-alternative", () => {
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
      <MemoryRouter initialEntries={["/blog/trade-republic-alternative"]}>
        <TradeRepublicAlternative />
      </MemoryRouter>,
    ).container;
  const tr = tradeRepublic as RohAnbieter;
  const knoten = () =>
    [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Kopf: Title, H1 und erster Satz beginnen mit dem Hauptwort, ein H1, Jahr, Title unter 60, Meta 150 bis 160, H1 gleich Name im Register", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Trade Republic Alternative 2026:")).toBe(true);
    expect(TITLE_TAG.startsWith("Trade Republic Alternative 2026:")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(META.startsWith("Trade Republic Alternative")).toBe(true);
    expect(beitragName("/blog/trade-republic-alternative")).toBe(TITEL);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort, ohne „Trade Republic Alternative:“ vorn
    pruefeAntwortZuerst(c, { hauptwort: "Trade Republic Alternative", namen: [topDrei()[0].anbieter.name], moneyPage: "/vergleich/depot" });
    const hook = c.querySelector("p[data-hook]")!;
    expect(nbsp(hook.textContent)).toMatch(/^Viele Muslime sind bei Trade Republic und finden dort nur \d+ von \d+ Halal ETFs\. Hier siehst du Depots, bei denen du mehr davon kaufst\.$/);
    const erster = c.querySelector("p[data-antwort-zuerst]")!;
    expect(erster.textContent!.startsWith("Als Trade Republic Alternative liegt ")).toBe(true);
    // Antwort im ersten Satz: Name und Platz der Nr. 1 aus den Daten (in meinem Vergleich für Muslime), Zahl von Trade Republic
    const nr1 = topDrei()[0];
    expect(erster.textContent).toContain(`${nr1.anbieter.name} in meinem Vergleich für Muslime auf Platz ${nr1.platz} von ${depotAnzahl}`);
    expect(erster.textContent).toContain(`bei Trade Republic ${anzahl(tr, "halalEtfsFonds")!.x}`);
  });

  it("Trading 212 steht nicht als Empfehlung auf der Seite (Auftrag SEO116), die Zählung vor Trade Republic bleibt die des Vergleichs", () => {
    const c = zeige();
    expect(ALTERNATIVEN.map((a) => a.id)).not.toContain("trading-212-depot");
    expect(NICHT_EMPFOHLEN).toContain("trading-212-depot");
    expect(nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent)).not.toMatch(/Trading 212/);
    expect(nbsp(c.textContent)).toContain(`Vor Trade Republic liegen in unserem Vergleich ${TR_PLATZ - 1} Depots.`);
    // Reihenfolge der Liste ist die des Vergleichs
    const plaetze = ALTERNATIVEN.map((a) => depotReihe.findIndex((x) => x.id === a.id));
    expect([...plaetze].sort((p, q) => p - q)).toEqual(plaetze);
    expect(plaetze.every((p) => p < TR_PLATZ - 1)).toBe(true);
  });

  it("Abschnitte: Kurz gesagt mit Zahlen, Tabelle mit Trade Republic, „Wenn du …, nimm …“ ohne Depot mit Kredit-Hinweis, Liste, KI-Frage, Fragen, Quellen", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt: Trade Republic Alternative",
      "Welche Trade Republic Alternative passt zu dir?",
      "Warum suchen Muslime eine Alternative zu Trade Republic?",
      "Sechs Trade Republic Alternativen mit mehr Halal ETFs",
      "Trade Republic behalten oder wechseln?",
      "Was ist eine gute Trade Republic Alternative für Muslime?",
      "Fazit",
      "Häufige Fragen zur Trade Republic Alternative",
      "Quellen",
    ]);
    const kurz = [...c.querySelectorAll('[data-liste="kurz-gesagt"] li')];
    expect(kurz.length).toBeGreaterThanOrEqual(4);
    for (const li of kurz) expect(li.textContent).toMatch(/\d/);
    const tab = c.querySelector('[data-liste="tr-alternativen"]')!;
    const zeilen = [...tab.querySelectorAll("tbody tr")].map((z) => nbsp(z.querySelector("th")!.textContent));
    expect(zeilen).toEqual([...ALTERNATIVEN.map((a) => a.name), "Trade Republic"]);
    expect(nbsp(tab.querySelector("figure")!.textContent)).toContain("Stand 06.12.2026");
    expect([...tab.querySelectorAll("th, td")].filter((x) => /Platz/.test(nbsp(x.textContent)))).toEqual([]);
    const wenn = c.querySelector('[data-liste="wenn-nimm"]')!;
    expect([...wenn.querySelectorAll("thead th")].map((th) => nbsp(th.textContent))).toEqual(["Wenn du …", "nimm", "Halal ETFs und Fonds", "Order"]);
    expect(WENN_NIMM.length).toBeGreaterThanOrEqual(3);
    for (const l of WENN_NIMM) expect(kreditKurz("depot", l.a), l.a.id).toBeFalsy();
    const ki = c.querySelector("h2#gute-trade-republic-alternative")!;
    const satz = ki.closest("section")!.querySelector("p")!.textContent!.split(/(?<=\.)\s/)[0];
    expect(satz).toContain("Trade Republic Alternative");
    expect(satz.length).toBeLessThan(300);
  });

  it("Einträge: Partnerlink aus den Daten, Zins-Satz aus den Daten, flatex-Auflagen, Platz aus dem Vergleich", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll('[data-vorlage="beitragstext"] article[data-vorlage="eintrag"]')];
    expect(artikel.length).toBe(ALTERNATIVEN.length);
    ALTERNATIVEN.forEach((a, i) => {
      const t = nbsp(artikel[i].textContent);
      expect(artikel[i].querySelector("h3")!.textContent).toBe(`${String(i + 1).padStart(2, "0")}. ${a.name}`);
      expect(t, a.id).toContain(zinsHinweis("depot", a)!);
      if (a.werte.kreditAbStart === "teils" && kreditSache(a)) expect(t, a.id).toContain(kreditSache(a)!);
      expect(t, a.id).toContain(`Platz ${depotReihe.findIndex((x) => x.id === a.id) + 1} von ${depotAnzahl}`);
      const name = artikel[i].querySelector("p a")!;
      if (a.link) {
        expect(name.getAttribute("href"), a.id).toBe(a.link);
        expect(name.getAttribute("rel"), a.id).toBe("sponsored nofollow");
      } else {
        expect(name.getAttribute("href"), a.id).toBe("/vergleich/depot");
      }
    });
    const flatex = artikel.find((a) => a.querySelector("h3")!.textContent!.includes("flatex"));
    if (flatex) {
      const f = nbsp(flatex.textContent);
      expect(f).toMatch(/Was Muslime an flatex mögen könnten:/);
      expect(f).not.toMatch(/Am besten für/);
      expect(f).toContain("exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs");
      expect(f).toContain("zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten");
      expect(c.querySelectorAll("[data-flatex-risiko]").length).toBe(1);
    }
    expect(nbsp(c.querySelector('[data-vorlage="beitragstext"]')!.textContent)).not.toMatch(/ab [\d.]+ ?€: ?0/);
  });

  // SEO118 R11 A4 (Guide D21): „kostenlose“ Alternative als FAQ, Zahl aus depotgebuehr, erstes Depot mit Platz in Liste und Vergleich, flatex nie vorn
  it("SEO118 R11 A4: FAQ „Gibt es eine kostenlose Trade Republic Alternative?“, erster Satz mit der Zahl aus den Daten, Platz der Liste und des Vergleichs, kein vorn", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((x) => x.textContent === "Gibt es eine kostenlose Trade Republic Alternative?")!;
    expect(h).toBeDefined();
    const antwort = nbsp(h.nextElementSibling!.textContent);
    const nullEuro = ALTERNATIVEN.filter((a) => /^0\s?€$/.test(String(a.werte.depotgebuehr ?? "").trim()));
    expect(KOSTENLOS_DATEN.anzahl).toBe(nullEuro.length);
    expect(nullEuro.length).toBeGreaterThan(0);
    expect(antwort.startsWith("Ja, bei ")).toBe(true);
    expect(antwort).toMatch(/Depots dieser Liste kostet die Depotführung 0 €/);
    const erster = nullEuro[0];
    expect(antwort).toContain(`${erster.name} steht auf Platz ${ALTERNATIVEN.indexOf(erster) + 1} der Liste und auf Platz ${depotReihe.findIndex((x) => x.id === erster.id) + 1} von ${depotAnzahl} in unserem Vergleich.`);
    if (nullEuro.some((a) => a.id === "flatex-depot")) expect(antwort).toContain("bei flatex exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs");
    expect(antwort).not.toMatch(/vorn|Testsieger|Nummer 1|beste/i);
    if (KOSTENLOS_DATEN.orderKostetUeberall) expect(antwort).toContain("Für eine Order zahlst du bei allen etwas, so wie bei Trade Republic.");
    // „Alternative zu Trade Republic“ (Karte, Einzahl) steht wortgleich in der H2
    expect([...c.querySelectorAll("h2")].some((x) => /Alternative zu Trade Republic/.test(x.textContent ?? ""))).toBe(true);
  });

  it("Aufrufe, Links, Bilder und Text nach der Prüfliste; Abgrenzung: Link auf die Halal-Seite mit ihrem Titel, keine Frage „Ist Trade Republic halal?“", () => {
    const c = zeige();
    // SEO118-09: Top 3, Selbsttest, Top 3 („Entdecke …“) statt Platz 1 im Text; rechts Top 3, im Schluss der Grund für Platz 1
    pruefeAufrufeDepotStandard(c);
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const halal = c.querySelector('a[href="/blog/trade-republic-halal"]')!;
    expect(halal.textContent).toBe(beitragName("/blog/trade-republic-halal"));
    for (const h of c.querySelectorAll("h2, h3")) expect(h.textContent).not.toMatch(/Ist Trade Republic halal\?|Zinsen deaktivieren/);
    // Video von Elias mit VideoObject, ItemList in der Reihenfolge der Liste
    expect(knoten().find((x: { "@type": string }) => x?.["@type"] === "VideoObject")).toBeDefined();
    const liste = knoten().find((x: { "@type": string }) => x?.["@type"] === "ItemList");
    expect(liste.itemListElement.map((x: { name: string }) => x.name)).toEqual(ALTERNATIVEN.map((a) => a.name));
  });
});
