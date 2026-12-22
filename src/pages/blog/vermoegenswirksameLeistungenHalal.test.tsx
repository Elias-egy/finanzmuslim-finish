import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import VermoegenswirksameLeistungenHalal, {
  BBBANK_VL,
  BMF_VERMBG,
  COMDIRECT_VL,
  COMMERZBANK_VL,
  CONSORS_VL,
  DATEN_AUSSAGEN,
  FINVESTO_VL,
  FNZ_COMGEST,
  FNZ_VL_FAEHIG,
  KORAN_ZINS,
  COMGEST_PROSPEKT,
  GESETZ_VERMBG_PARAGRAF2,
  VERBRAUCHERZENTRALE,
  META,
  SCALABLE_VL,
  SMARTBROKER_FAQ,
  TITEL,
  TITLE_TAG,
  WUESTENROT,
  ZULAGE,
  ZULAGE_HOECHSTENS,
} from "./VermoegenswirksameLeistungenHalal";
import { nbsp, ohneKarte, pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufbau, pruefeAntwortZuerst } from "./wissenPruefung";
import { pruefeAufrufeSeo118, pruefeBrueckeDepot } from "./aufrufeSeo118";
import { topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl, depotOhneZinsen, depotReihe } from "@/data/depotRatgeber";
import { halalAnlagen } from "@/data/halalAnlagen";
import { beitragName } from "@/data/wissenBeitraege";
import { BEITRAG_QUELLEN, quellenZeilen } from "@/data/beitragQuellen";
import { ANKER_BEITRAG, ANKER_VERGLEICH } from "@/data/ankertexte";

/**
 * GS2 Nr. 7 (14.12.2026): /blog/vermoegenswirksame-leistungen-halal, Hauptwort „vermögenswirksame leistungen halal“ (Ahrefs 0 bis 10), VL-Wörter nur Nebenwörter.
 * Halal nur zugeschrieben (Koran Sure 2:275, Seiten der Anbieter, Fondsdaten der FNZ Bank), nie ein eigenes Urteil. Tabelle: Platz aus den Daten, „Nein“ nur wo der Anbieter es schreibt.
 */
describe("/blog/vermoegenswirksame-leistungen-halal", () => {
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
      <MemoryRouter initialEntries={["/blog/vermoegenswirksame-leistungen-halal"]}>
        <VermoegenswirksameLeistungenHalal />
      </MemoryRouter>,
    ).container;
  const platzHaus = (haus: string) => depotReihe.findIndex((x) => x.haus === haus) + 1;

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
    // jede Halal-Anlage der Kategorie Aktien hat genau einen Eintrag (Fondsdaten der FNZ Bank, gelesen 14.12.2026), nur der Comgest Growth Europe S ist VL-fähig
    const aktien = halalAnlagen.filter((a) => a.kategorie === "aktien").map((a) => a.isin);
    expect(aktien.length).toBe(12);
    expect(Object.keys(FNZ_VL_FAEHIG).sort()).toEqual([...aktien].sort());
    expect(Object.entries(FNZ_VL_FAEHIG).filter(([, v]) => v).map(([k]) => k)).toEqual(["IE00B4ZJ4634"]);
  });

  it("Kopf: Title, H1 und Antwort tragen das Hauptwort, Jahr, Title unter 60, Meta 150 bis 160, Name im Register gleich H1, Rubrik Depot", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Vermögenswirksame Leistungen halal 2026:")).toBe(true);
    expect(TITLE_TAG.length, TITLE_TAG).toBeLessThan(60);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length, META).toBeGreaterThanOrEqual(150);
    expect(META.length, META).toBeLessThanOrEqual(160);
    expect(`${TITEL} ${META}`).not.toMatch(/Hourani/);
    expect(c.textContent).not.toMatch(/Hourani/);
    expect(beitragName("/blog/vermoegenswirksame-leistungen-halal")).toBe(TITEL);
    expect(ANKER_BEITRAG["/blog/vermoegenswirksame-leistungen-halal"]).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    pruefeAntwortZuerst(c, { hauptwort: "Vermögenswirksame Leistungen halal", namen: ["finvesto"], moneyPage: "/vergleich/depot" });
    expect(nbsp(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime bekommen vermögenswirksame Leistungen/);
    const antwort = nbsp(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(antwort).toMatch(/^Ob vermögenswirksame Leistungen halal sind, hängt am Vertrag: Bausparvertrag und Banksparplan tragen Zinsen, der Fondssparplan kauft Fondsanteile\./);
    expect(antwort).toContain("1 von 12");
  });

  it("Abschnitte: jede H2 außer Kurz gesagt, Fazit-Frage, FAQ und Quellen ist eine Frage, Absätze höchstens 240 Zeichen, keine Gedankenstriche", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Was sind vermögenswirksame Leistungen?",
        "Ist ein Bausparvertrag haram?",
        "Ist ein Banksparplan mit VL halal?",
        "Welcher VL-Weg geht ohne Zinsen?",
        "Welche Depots nehmen VL an?",
        "Wie viel Arbeitnehmersparzulage bekommst du?",
        "Wie legst du VL an?",
        "Was bleibt für deine VL?",
        "Häufige Fragen zu vermögenswirksamen Leistungen",
      ],
      fragenWoertlich: ["Sind vermögenswirksame Leistungen halal?", "Wo kann ich vermögenswirksame Leistungen anlegen?", "Kann ich mit VL einen Halal ETF besparen?"],
    });
  });

  it("Halal nur zugeschrieben: Zins mit Koran-Link und Wüstenrot, kein eigenes Urteil, kein Bausparvertrag-Rat, kein Hourani, kein laut, kein Bankkonto", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    for (const href of [KORAN_ZINS, WUESTENROT, COMDIRECT_VL, BMF_VERMBG]) {
      const a = text.querySelector(`a[href="${href}"]`);
      expect(a, href).not.toBeNull();
      expect(a!.getAttribute("rel")).toContain("noopener");
    }
    const t = nbsp(ohneKarte(text));
    expect(t).toContain("Zins nennt der Koran in Sure 2, Vers 275 verboten");
    expect(t).toContain("Ein Bausparvertrag beruht auf Zinsen: In der Sparphase bekommst du Guthabenzinsen");
    expect(t).toContain("Wir empfehlen den Bausparvertrag für deine VL nicht");
    expect(t).not.toMatch(/Ausnahme/);
    expect(text.querySelector(`a[href="${VERBRAUCHERZENTRALE}"]`)).not.toBeNull();
    // kein eigenes Halal- oder Haram-Urteil im Fließtext (die Frage in der Überschrift und im FAQ-Titel sind erlaubt)
    for (const p of [...text.querySelectorAll("p, li")].filter((x) => !x.closest('[data-vorlage="quellen"]'))) expect(nbsp(p.textContent), nbsp(p.textContent)).not.toMatch(/\b(ist|sind) (eindeutig |ganz )?(haram|halal|verboten|erlaubt)\b/i);
    expect(nbsp(ohneKarte(c))).not.toMatch(/\blaut\b|Bankkonto|getestet|Hourani|ich habe|Elias hat/i);
    // flatex nie vorn oder beste, nie als Ziel der Aufrufe
    expect(nbsp(c.textContent)).not.toMatch(/flatex[^.]{0,60}(vorn|beste|am besten)/i);
    expect(c.querySelector('a[href="/blog/zinsen-im-islam"]')!.textContent).toBe(beitragName("/blog/zinsen-im-islam"));
    expect(c.querySelector('a[href="/blog/halal-etf"]')!.textContent).toBe(beitragName("/blog/halal-etf"));
  });

  it("Halal ETFs für VL: finvesto 1 von 12 (Comgest Growth Europe S, aktiv, Kosten), Islamic ETFs über den normalen Sparplan, kein Zertifikat behauptet", () => {
    const c = zeige();
    const t = nbsp(c.textContent);
    expect(t).toContain("Bei 11 der 12 Halal ETFs und Fonds aus unserer Liste steht dort Nein.");
    expect(t).toContain("Er ist ein aktiver Fonds, kein ETF, und kostet 2,16 % im Jahr.");
    expect(t).toContain("Ein Halal-Zertifikat haben wir nicht gefunden.");
    // Vorbehalt auch im Fazit, Prospekt der Anbieterseite verlinkt
    const fazit = nbsp([...c.querySelectorAll("section")].find((s) => s.querySelector("h2")?.textContent === "Was bleibt für deine VL?")!.textContent);
    expect(fazit).toContain("den sein Prospekt Shariah Fund nennt. Ein Halal-Zertifikat haben wir nicht gefunden.");
    expect(c.querySelector(`a[href="${COMGEST_PROSPEKT}"]`)!.textContent).toBe("Verkaufsprospekt");
    expect(COMGEST_PROSPEKT).toMatch(/^https:\/\/www\.comgest\.com\//);
    expect(t).toContain("kaufst du im normalen ETF-Sparplan, neben dem VL-Vertrag");
    const comgest = halalAnlagen.find((a) => a.isin === "IE00B4ZJ4634")!;
    expect(c.querySelector(`a[href="/halal-anlagen/${comgest.slug}"]`)).not.toBeNull();
    expect(c.querySelector(`a[href="${FNZ_COMGEST}"]`)).not.toBeNull();
  });

  it("Tabelle: Depots nach ihrem Platz im Vergleich, Platz aus den Daten, Nein nur mit Zitat des Anbieters, S Broker und flatex nur als keine Angabe", () => {
    const c = zeige();
    const tab = c.querySelector('[data-liste="vl-depots"]')!;
    const zeilen = [...tab.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(7);
    const plaetze = zeilen.map((z) => Number(nbsp(z.querySelectorAll("td")[0].textContent).split(" von ")[0]));
    expect([...plaetze].sort((a, b) => a - b)).toEqual(plaetze);
    const nameDe = (z: Element) => nbsp(z.querySelector("th")!.textContent).replace(/\*$/, "");
    expect(zeilen.map(nameDe)).toEqual(["Smartbroker+", "Scalable Capital", "Consorsbank", "BBBank", "comdirect", "finvesto", "Commerzbank"]);
    const haeuser = ["smartbroker", "scalable", "consorsbank", "bbbank", "comdirect", "finvesto", "commerzbank"];
    zeilen.forEach((z, i) => expect(nbsp(z.querySelectorAll("td")[0].textContent)).toBe(`${platzHaus(haeuser[i])} von ${depotAnzahl}`));
    const zeile = (n: string) => nbsp(zeilen.find((z) => nameDe(z) === n)!.textContent);
    expect(zeile("Smartbroker+")).toContain("SMARTBROKER+ bietet keine VL-fähigen Produkte an.");
    expect(zeile("Scalable Capital")).toContain("Vermögenswirksame Leistungen können nicht über Scalable Capital investiert werden.");
    expect(zeile("Consorsbank")).toContain("derzeit können Sie bei uns keine Vermögenswirksamen Leistungen anlegen");
    expect(zeile("finvesto")).toContain("1 von 12");
    expect(zeile("BBBank")).toContain("Keine Angabe");
    for (const href of [SMARTBROKER_FAQ, SCALABLE_VL, CONSORS_VL, BBBANK_VL, COMDIRECT_VL, FINVESTO_VL, COMMERZBANK_VL, FNZ_COMGEST]) {
      expect(tab.querySelector(`a[href="${href}"]`), href).not.toBeNull();
    }
    // comdirect-Auflage (financeAds 16.12.2026): kein vergüteter comdirect-Link in einem Beitrag, der einen Fonds nennt
    const comdirectZeile = zeilen.find((z) => nameDe(z) === "comdirect")!;
    expect(comdirectZeile.querySelector('a[href^="/out/"]'), "comdirect ohne Partnerlink").toBeNull();
    expect(c.querySelector('a[href^="/out/comdirect"]'), "nirgends ein comdirect-Partnerlink im Beitrag").toBeNull();
    expect(nbsp(comdirectZeile.querySelector("th")!.textContent)).toBe("comdirect");
    const nr1 = topDrei()[0].anbieter;
    expect(zeilen.map(nameDe), "Platz 1 steht nicht als Anbieter mit VL in der Tabelle").not.toContain(nr1.name);
    const ohne = nbsp([...c.querySelectorAll("p")].find((p) => /nennen die gelesenen Seiten keine VL/.test(p.textContent ?? ""))!.textContent);
    for (const n of ["S Broker", "flatex", "Traders Place", "Trade Republic", "tradegate.direct"]) expect(ohne).toContain(n);
    expect(ohne).not.toMatch(/\bNein\b/);
  });

  it("Zulage: 20 % auf höchstens 400 € sind 80 €, Einkommensgrenze, Sperrfrist, Antrag beim Finanzamt, wie im Gesetz", () => {
    const t = nbsp(zeige().textContent);
    expect(ZULAGE).toEqual({ prozent: 20, grenze: 400, einkommen: 40000, einkommenPaar: 80000 });
    expect(ZULAGE_HOECHSTENS).toBe(80);
    expect(t).toContain("Beim Fondssparplan zahlt der Staat 20 % auf bis zu 400 € im Jahr. Das sind höchstens 80 € Arbeitnehmersparzulage.");
    expect(t).toContain("40.000 € nicht übersteigen, bei Zusammenveranlagung 80.000 €");
    expect(t).toContain("Die Sperrfrist beträgt 7 Jahre, davon zahlst du 6 Jahre ein.");
    expect(t).toContain("Du beantragst sie beim Finanzamt");
    expect(t).toContain("Mindestbetrag von 13 € im Monat");
    // drei Wege: Bausparvertrag 9 % auf 470 € sind 42,30 €
    const wege = [...zeige().querySelectorAll('[data-liste="drei-wege"] tbody tr')].map((z) => nbsp(z.textContent));
    expect(wege.length).toBe(3);
    expect(wege[0]).toContain("9 % auf bis zu 470 €, höchstens 42,30 €");
    expect(wege[1]).toContain("Keine");
    expect(wege[2]).toContain("20 % auf bis zu 400 €, höchstens 80 €");
  });

  it("Aufrufe: Selbsttest, Brücke mit Girokonto ohne Zinsen, Top 3 Depots direkt danach, rechts Top 3, Schluss mit Grund zu Platz 1 aus den Daten", () => {
    const c = zeige();
    const nr1 = topDrei()[0].anbieter;
    pruefeAufrufeSeo118(c, { nr1Ziel: nr1.link! });
    pruefeBrueckeDepot(c, { nr1Name: nr1.name, anteilMin: 0.3, anteilMax: 0.9 });
    const bruecke = nbsp(c.querySelector('[data-vorlage="bruecke-depot"]')!.textContent);
    expect(bruecke).toContain("Girokonto ohne Zinsen findest du im");
    expect(bruecke).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots nutzt du ohne Zinsen.`);
    expect(c.querySelector(`[data-vorlage="bruecke-depot"] a[href="/vergleich/girokonto"]`)!.textContent).toBe(ANKER_VERGLEICH["/vergleich/girokonto"]);
    const schluss = nbsp(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent);
    expect(schluss).toContain(`mein Platz 1 unter ${depotAnzahl} Depots`);
    // der Aufruf sagt nirgends, dass Platz 1 VL annimmt: VL kommt nur als „neben dem VL-Vertrag“ vor (kein VL-Depot bei Platz 1)
    expect(schluss).toContain("Halal-Depot neben dem VL-Vertrag");
    expect(schluss.replace("neben dem VL-Vertrag", "")).not.toMatch(/VL|vermögenswirksam/i);
    // ein flatex-Risikohinweis ist nur nötig, wenn flatex das Ziel ist
    expect(nr1.id).not.toBe("flatex-depot");
  });

  it("Quellen: zehn Aussagen in höchstens acht Zeilen, alle gelesen am 14.12.2026 (Koran 07.12.2026 wie auf zinsen-im-islam), Gesetz, Anbieter, FNZ, kein Hourani", () => {
    const liste = BEITRAG_QUELLEN["vermoegenswirksame-leistungen-halal"];
    expect(liste.length).toBeGreaterThanOrEqual(8);
    expect(liste.every((q) => q.stand === "14.12.2026" || q.url === KORAN_ZINS)).toBe(true);
    expect(liste.map((q) => q.url).filter(Boolean)).toEqual(
      expect.arrayContaining([BMF_VERMBG, KORAN_ZINS, WUESTENROT, "https://www.finvesto.de/fonds-etfs/fonds-vl/", FNZ_COMGEST, VERBRAUCHERZENTRALE, GESETZ_VERMBG_PARAGRAF2]),
    );
    expect(JSON.stringify(liste)).not.toMatch(/Hourani|ilmCast/);
    expect(quellenZeilen(liste).length).toBeLessThanOrEqual(8);
  });

  it("FAQ: sechs Fragen, die Antworten stehen im Gesetz oder in den Daten der Anbieter, Frage zu Halal ETFs nennt 1 von 12", () => {
    const c = zeige();
    const h3 = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(h3).toEqual([
      "Sind vermögenswirksame Leistungen halal?",
      "Wo kann ich vermögenswirksame Leistungen anlegen?",
      "Kann ich mit VL einen Halal ETF besparen?",
      "Muss mein Arbeitgeber vermögenswirksame Leistungen zahlen?",
      "Sind vermögenswirksame Leistungen steuerfrei?",
      "Was passiert nach sieben Jahren?",
    ]);
    const antwort = (f: string) => nbsp([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === f)!.nextElementSibling!.textContent);
    expect(antwort("Kann ich mit VL einen Halal ETF besparen?")).toContain("1 von 12");
    expect(antwort("Muss mein Arbeitgeber vermögenswirksame Leistungen zahlen?")).toContain("§ 10");
    // VL sind steuer- und sozialversicherungspflichtiger Lohn (§ 2 Abs. 6), steuerfrei ist nur die Arbeitnehmersparzulage (§ 13)
    const steuer = antwort("Sind vermögenswirksame Leistungen steuerfrei?");
    expect(steuer).toMatch(/^Nein\. Die VL selbst sind steuer- und sozialversicherungspflichtiger Lohn, so § 2 Abs\. 6/);
    expect(steuer).toContain("Steuerfrei ist nur die Arbeitnehmersparzulage");
    // 40 € ist keine Obergrenze des Gesetzes, sondern was Arbeitgeber meist zahlen; Ruhezeit bei finvesto kommt nach den sechs Jahren Einzahlung
    const text = nbsp(c.textContent);
    expect(text).toContain("Arbeitgeber zahlen meist zwischen 6,65 € und 40 € im Monat, das sind bis zu 480 € im Jahr.");
    expect(text).not.toContain("Du kannst bis zu 40 €");
    expect(antwort("Was passiert nach sieben Jahren?")).toContain("Bei finvesto zahlt dein Arbeitgeber 6 Jahre ein, nach höchstens einem Jahr Ruhezeit");
    // der Schluss führt zu Platz 1: ausdrücklich für alles neben dem VL-Vertrag
    expect(nbsp(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toContain("neben dem VL-Vertrag");
  });

  it("Links, Bilder und Text nach der Prüfliste", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    pruefeText(c);
  });
});
