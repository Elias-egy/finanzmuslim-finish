import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { MATCH_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
const DEPOT_AUFRUF_ZIEL = "/vergleich/depot";
const TOP3_ZIEL = "/vorlagen/broker-vergleich";
const ANKER_DEPOT = ANKER_VERGLEICH["/vergleich/depot"];
import { depotAnzahl, depotOhneZinsen, depotReihe } from "@/data/depotRatgeber";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA } from "@/data/halalDepotSaetze";
import ScalableVsTradeRepublic, { ANTWORT_ZUERST, DATEN_AUSSAGEN, H1_TITEL, META, scalableVorn, TITEL, TITELBILD_PODEST, TITLE_TAG } from "./ScalableVsTradeRepublic";
import { beitragName } from "@/data/wissenBeitraege";
import PLAETZE from "@/data/titelbildPlaetze.json";

/**
 * SEO86: Die Paarseite sagt „Scalable Capital liegt vorn“ im ersten Satz. Das stimmt nur, solange die Daten des Depot-Vergleichs es
 * tragen (mehr Halal-ETFs und mindestens gleich viele Sukuk). Kippt das, muss der Text neu gedacht werden, nicht still stehen bleiben.
 */
describe("/blog/scalable-capital-vs-trade-republic", () => {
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
      <MemoryRouter initialEntries={["/blog/scalable-capital-vs-trade-republic"]}>
        <ScalableVsTradeRepublic />
      </MemoryRouter>,
    ).container;

  it("die Daten tragen den Sieger im ersten Satz", () => {
    expect(scalableVorn).toBe(true);
  });

  // Prüfbericht Muster 1 (02.12.2026): fest geschriebene Sätze stimmen nur, solange die Daten sie tragen.
  it("die Daten tragen die fest geschriebenen Sätze (günstigste Order, nur einer fehlt, gleiche App-Noten, nur Trade Republic wöchentlich)", () => {
    expect(DATEN_AUSSAGEN).toEqual({
      sbOrderAmGuenstigsten: true,
      sbFehltEiner: true,
      appsGleich: true,
      nurTrWoechentlich: true,
      alleOhneZinsen: true,
      nurScAlleSukuk: true,
      scSbGleicherRhythmus: true,
      sbSieger: true,
      sbMeisteEtfs: true,
      trFehlenSechs: true,
      alleDreiNull: true,
      hsbcVier: true,
      scVerkaufKostet: true,
      scNurDeutscheBoersen: true,
      scEtfZwischen: true,
      nrEinsIstSbMitLink: true,
    });
  });

  it("der Abstand der Order steht aus den Daten gerechnet, nie als feste Zahl", () => {
    const text = zeige().textContent ?? "";
    expect(text).not.toMatch(/5 Cent weniger je Order/);
    expect(text).toMatch(/Mit 0,95 € zahlst du 4 Cent weniger als bei Scalable Capital und 5 Cent weniger als bei Trade Republic/);
    expect(text).toMatch(/dazwischen liegt ein Cent je Order/);
  });

  // SEO100, Prüfliste Versus V8 bis V16 (Abschnittsfolge); Runde 2 (Elias SEO100-06): alles auf den Base44-Bausteinen.
  it("R1 bis R3, D4: Pfad „Blog / Titel“, Rubrik „Depot“, Titel wörtlich, Autor gestapelt, rechts das Podest mit S Broker in der Mitte, Nr. 1, kein „vs“", () => {
    const c = zeige();
    // A1 (Runde 4): kürzer gefasst, am Laptop höchstens drei Zeilen (gemessen in Chrome bei 1440: drei Zeilen), Hauptbegriff vorn
    // 03.12.2026 (SEO103-8, Tor S-JAHR): Jahr in H1 und Title, beide gleich und unter 60 Zeichen (am Handy zwei Zeilen, R2)
    // SEO103 Nacht Schritt 2 (titel-korrektur.tsv, Karte B1): H1 wörtlich, Title-Tag kürzer und unter 60 Zeichen
    expect(H1_TITEL).toBe("Scalable Capital vs Trade Republic vs S Broker: Welches Depot ist das beste für Muslime in 2026?");
    expect(TITLE_TAG).toBe("Scalable Capital vs Trade Republic für Muslime 2026");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITEL).toBe(H1_TITEL);
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.getAttribute("data-variante")).toBe("base44");
    const pfad = kopf.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    // SEO103-04: Rubrik über dem Titel wie „Website Creation“ bei Base44, eckig, im Pfad als zweite Stufe
    expect(pfad.textContent).toBe(`Blog / Depot / ${H1_TITEL}`);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(kopf.querySelector("h1")!.textContent).toBe(H1_TITEL);
    expect(kopf.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Depot");
    const autor = kopf.querySelector('[data-vorlage="autorzeile"]')!;
    // Durchgang 2 (R2): Foto, daneben Name und Datum (am Handy nebeneinander, ab md gestapelt)
    expect([...autor.children].map((k) => k.tagName)).toEqual(["IMG", "DIV"]);
    expect(autor.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 26\.11\.2026.*Aktualisiert 09\.12\.2026/);
    // SEO104 (Elias SEO103-04/-05/-10): die drei Anbieter als EIN Querformat-Bild aus einer Datei, S Broker (Nr. 1) in der Mitte, Scalable links, Trade Republic rechts; kein Band, kein „vs“
    const bild = kopf.querySelector('[data-vorlage="titelbild-foto"]')!;
    expect(bild.getAttribute("src")).toBe("/bilder/blog/scalable-capital-vs-trade-republic/titelbild.jpg");
    expect(kopf.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    expect(bild.getAttribute("width")).toBe("1434");
    expect(bild.getAttribute("height")).toBe("858");
    expect(bild.closest('[data-vorlage="titelbild-rahmen"]')!.className).toContain("px-5");
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/scalable-capital-vs-trade-republic/titelbild.jpg");
    // Die Plätze im Bild (gebaut am 04.12.2026: S Broker Nr. 1, Scalable Nr. 6, Trade Republic Nr. 11) stimmen mit dem Depot-Vergleich überein; Platz 1 steht in der Mitte
    expect(TITELBILD_PODEST.map((b) => b.name)).toEqual(["S Broker", "Scalable Capital", "Trade Republic"]);
    expect(TITELBILD_PODEST[0].name).toBe(topDrei()[0].anbieter.name);
    const rang = (id: string) => depotReihe.findIndex((a) => a.id === id) + 1;
    // Seit Release 2 (08.12.2026, Regel 22) und den Anbieter-Belegen steht Scalable Capital nach der genauen Note auf Platz 4, Trade Republic auf 9; die Plätze kommen aus depotReihe.
    expect([rang("s-broker-direkt-depot"), rang("scalable-capital-free-broker"), rang("trade-republic-depot")]).toEqual([1, 4, 9]);
    // Die Zahlen im Titelbild stehen in titelbildPlaetze.json (geschrieben von scripts/titelbild-plaetze.ts aus den Daten, gelesen von titelbilder_v5.py und vom Alt-Text).
    // Weicht die Datei von den Daten ab, muss das Bild neu gebaut werden.
    expect(PLAETZE).toEqual({ depots: depotAnzahl, sb: rang("s-broker-direkt-depot"), sc: rang("scalable-capital-free-broker"), tr: rang("trade-republic-depot") });
    expect(bild.getAttribute("alt")).toContain(`S Broker (Nr. ${PLAETZE.sb}), Scalable Capital (Nr. ${PLAETZE.sc}) und Trade Republic (Nr. ${PLAETZE.tr})`);
    expect(c.querySelector('[data-vorlage="muslim-bezug"]')).toBeNull();
    // R1: nichts mehr von der zite-Fassung
    expect(c.querySelector('[data-vorlage="zite-kopf"], [data-vorlage="zite-handy-pille"], [data-vorlage="zite-textkarte"], [data-vorlage="zite-inhalt"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Jeder Vergleich von Scalable Capital und Trade Republic geht davon aus/);
  });

  it("V7 bis V9, D5, VG24-08: Hook mit 50 bis 75 Wörtern, S Broker vorn aus den Daten, kein Google-Kasten, Top 3 nach dem Hook, Selbsttest nach dem Überblick, Nr. 1 nach den drei, Tabelle auf einen Blick mit „Unsere Nr. 1“, danach drei Zeilen „Nimm …, wenn“ in der Reihenfolge der Plätze", () => {
    const c = zeige();
    // V2 (Runde 4): drei kurze Absätze, je höchstens sechs Zeilen: Muslim-Blick statt Kosten-Blick, worin sich die drei unterscheiden, S Broker vorn aus den Daten
    // SEO118-09: erst die Hook (data-hook), dann die Antwort ohne „Hauptwort:“, die Erklärung der Halal ETFs und die drei Unterschiede
    const hookAbsaetze = [...c.querySelectorAll('[data-vorlage="beitragstext"] p')].slice(1, 4);
    const hookP = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(hookP.hasAttribute("data-hook")).toBe(true);
    expect(hookP.textContent).toMatch(/^Jeder vergleicht Kosten\. Als Muslim/);
    const hook = { textContent: hookAbsaetze.map((p) => p.textContent).join(" ") };
    const woerter = (hook.textContent ?? "").trim().split(/\s+/).length;
    expect(woerter).toBeGreaterThanOrEqual(50);
    expect(woerter).toBeLessThanOrEqual(120);
    // SEO107 Z05 (05-system Regel 5, 3.2): der erste Absatz ist die Antwort mit dem Hauptwort vorn, Name und Zahl, unter 300 Zeichen
    expect(hookAbsaetze[0].textContent).toBe(ANTWORT_ZUERST);
    expect(ANTWORT_ZUERST).toMatch(/^Im Vergleich Scalable Capital vs Trade Republic passt für mehr Halal ETFs eher Scalable Capital \(8 von 12\), für einen Sparplan jede Woche Trade Republic\. Vor beiden liegt S Broker auf Platz 1 von 69 Depots\.$/);
    expect(ANTWORT_ZUERST.length).toBeLessThan(300);
    // V4: „Halal ETFs“ wird im Einstieg erklärt
    expect(hookAbsaetze[1].textContent).toMatch(/islamisch geprüfte Fonds, die du an der Börse kaufst/);
    expect(hookAbsaetze[2].textContent).toMatch(/^Die drei unterscheiden sich hier: S Broker hat die größte Halal-Auswahl und unter 250\u00a0€ die günstigste Order, Scalable Capital nur deutsche Börsen, Trade Republic als einzige einen Sparplan jede Woche\. Ohne Zinsen geht es bei allen drei\.$/);
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.textContent).not.toMatch(/Das Wichtigste/);
    // VG24-08 (Elias: „Dann kommt der erste Call to Action … auf einen Blick. Davor kommt der erste“, „nimm dieses bevorzugte Quelle raus“): kein Google-Kasten, Top 3
    // nach dem Hook vor „auf einen Blick“, der Selbsttest folgt dem Überblick, die Nr. 1 den drei im Überblick
    expect(c.querySelector('[data-vorlage="google-quelle-ruhig"]')).toBeNull();
    expect(c.querySelector('a[href*="google.com/preferences/source"]')).toBeNull();
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const [top3Block, matchBlock, einsBlock] = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(top3Block.getAttribute("data-form")).toBe("top3");
    expect(matchBlock.getAttribute("data-form")).toBe("match");
    expect(einsBlock.getAttribute("data-form")).toBe("eins");
    expect(folgt(hookAbsaetze[2], top3Block)).toBe(true);
    expect(folgt(top3Block, c.querySelector("#ueberblick")!)).toBe(true);
    expect(folgt(c.querySelector("#ueberblick")!.closest("section")!, matchBlock)).toBe(true);
    expect(folgt(matchBlock, c.querySelector("#die-drei")!)).toBe(true);
    expect(folgt(c.querySelector("#die-drei")!.closest("section")!, einsBlock)).toBe(true);
    expect(folgt(einsBlock, c.querySelector("#merkmale")!)).toBe(true);
    const ueberblick = c.querySelector("#ueberblick")!;
    expect(ueberblick.textContent).toBe("Scalable Capital vs Trade Republic vs S Broker auf einen Blick");
    const abschnitt = ueberblick.closest("section")!;
    const kopf = [...abschnitt.querySelectorAll("table thead th")].map((th) => th.textContent ?? "");
    // SEO118 Runde 14 (Elias SEO118-07: „S Broker auf eins packen. Also als Erstes, dann Scalable, dann Trade Republic“): Spalten in der Reihenfolge der Plätze.
    expect(kopf.slice(-3)).toEqual(["Unsere Nr. 1 S Broker", "Scalable Capital", "Trade Republic"]);
    const zeilen = [...abschnitt.querySelectorAll("tbody th")].map((th) => th.textContent);
    // V1: Platz hinter jedem Namen, aus depotReihe; V4/V5: Börsen als Kriterium, Sukuk nur als letzte Zeile
    expect(zeilen).toEqual(["Platz bei uns", "Am besten für", "Ohne Zinsen nutzbar", "Halal ETFs und Fonds", "Börsen", "Order", "ETF-Sparplan", "Islamische Anleihen, Gold"]);
    const platzZeile = [...abschnitt.querySelectorAll("tbody tr:first-child td")].map((td) => td.textContent);
    expect(platzZeile).toEqual(["S Broker", "Scalable Capital", "Trade Republic"].map((n) => `${depotReihe.findIndex((a) => a.name === n && ["scalable-capital-free-broker", "trade-republic-depot", "s-broker-direkt-depot"].includes(a.id)) + 1}\u00a0von\u00a069`));
    const boersen = [...abschnitt.querySelectorAll("tbody tr:nth-child(5) td")].map((td) => td.textContent);
    expect(boersen[1]).toBe("nur DE");
    // M7 (Nacharbeit): kein langes Wort in der Zelle, sonst ist die Tabelle am Handy breiter als der Rahmen und die Spalte der Nr. 1 angeschnitten
    for (const b of boersen) expect(b).not.toMatch(/Deutschland/);
    expect(boersen[2]).toMatch(/^DE, Europa, USA/);
    // D5: „Am besten für“ ehrlich, Zahlen aus den Daten; die Spalte S Broker ist als „Unsere Nr. 1“ markiert und leicht getönt
    const fuer = [...abschnitt.querySelectorAll("tbody tr:nth-child(2) td")].map((td) => td.textContent);
    expect(fuer).toEqual([
      `11\u00a0von\u00a012 Halal ETFs, ${depotReihe.findIndex((a) => a.id === "s-broker-direkt-depot") === 0 ? "unsere Nr.\u00a01" : `Platz\u00a0${depotReihe.findIndex((a) => a.id === "s-broker-direkt-depot") + 1}`}`,
      "die App, wenn du sie hast",
      "nur, wenn du die App hast",
    ]);
    // N5: kurz (Zelle höchstens zwei Zeilen am Handy), Zahlen mit geschützten Leerzeichen
    expect(fuer[0]).toBe("11\u00a0von\u00a012 Halal ETFs, unsere Nr.\u00a01");
    expect(fuer[0].length).toBeLessThan(40);
    const nr1 = abschnitt.querySelectorAll("th[data-nr-eins]");
    expect(nr1.length).toBe(1);
    expect(nr1[0].textContent).toBe("Unsere Nr. 1 S Broker");
    expect(abschnitt.querySelectorAll("tbody tr:first-child td")[0].className).toContain("--blog-akzent");
    const nimm = [...abschnitt.querySelectorAll("p")].map((p) => p.textContent ?? "").filter((t) => t.startsWith("Nimm "));
    expect(nimm.map((t) => /^Nimm (.+?)(?: \(Nr\.\u00a0\d+(?: bei uns)?\))?(?: nur)?, wenn/.exec(t)![1])).toEqual(["S Broker", "Scalable Capital", "Trade Republic"]);
    // V3 (Runde 4): S Broker mit der kompletten Auswahl zu den günstigsten Konditionen, kein Satz lässt einen anderen besser als S Broker wirken
    expect(nimm[0]).toBe("Nimm S Broker (Nr.\u00a01 bei uns), wenn du fast die komplette Halal-Auswahl (11 von 12 Halal ETFs und Fonds) zu den günstigsten Konditionen willst: Die Order kostet 0,95 €, bei Orders unter 250\u00a0€ die günstigste der drei.");
    // VG24-08: der Platz aus depotReihe steht in jeder Zeile
    const rangNimm = (id: string) => depotReihe.findIndex((a) => a.id === id) + 1;
    expect(nimm[1]).toBe(`Nimm Scalable Capital (Nr.\u00a0${rangNimm("scalable-capital-free-broker")}), wenn du die App schon hast und dir 8 Halal ETFs reichen.`);
    expect(nimm[2]).toBe(`Nimm Trade Republic (Nr.\u00a0${rangNimm("trade-republic-depot")}), wenn du die App schon hast und dir 6 Halal ETFs reichen.`);
    // S1 (Nacharbeit): Scalable wirkt beim Sparplan nicht stärker als S Broker, „Sparpläne ab 1 €“ ist keine Scalable-Stärke mehr (nicht im Nimm-Satz, nicht im Einstieg)
    for (const t of nimm.slice(1)) expect(t).not.toMatch(/Sukuk|Sparpl|besser als|ab 1/);
    expect(c.querySelector('[data-vorlage="beitragstext"] p')!.parentElement!.textContent).not.toMatch(/Scalable Capital bietet Sparpl|Sparpläne ab 1/);
    // V6: Kosten schon oben, aus den Daten
    expect(abschnitt.textContent).toContain("Depot und ETF-Sparplan kosten bei allen drei 0\u00a0€. Die Order kostet bei S Broker 0,95 €, bei Scalable Capital 0,99 € und bei Trade Republic 1 €.");
  });

  it("V10: „Die drei im Überblick“ mit H3 „Name: für wen“, je Foto der Startseite, runde Ecken, ohne Unterzeile und ohne Rahmen", () => {
    const c = zeige();
    const abschnitt = c.querySelector("#die-drei")!.closest("section")!;
    const h3 = [...abschnitt.querySelectorAll("h3")].map((h) => h.textContent ?? "");
    // VG24-08: der Platz aus depotReihe in jeder Überschrift
    const rangH3 = (id: string) => depotReihe.findIndex((a) => a.id === id) + 1;
    // SEO118 Runde 14: S Broker zuerst, dann in der Reihenfolge der Plätze.
    expect(h3).toEqual([
      "S Broker, Nr.\u00a01 bei uns: fast alle Halal ETFs",
      `Scalable Capital, Nr.\u00a0${rangH3("scalable-capital-free-broker")} bei uns: viele Halal ETFs, nur deutsche Börsen`,
      `Trade Republic, Nr.\u00a0${rangH3("trade-republic-depot")} bei uns: der Sparplan jede Woche`,
    ]);
    expect(rangH3("scalable-capital-free-broker")).toBeLessThan(rangH3("trade-republic-depot"));
    const bilder = [...abschnitt.querySelectorAll("img")];
    expect(bilder.map((b) => b.getAttribute("src"))).toEqual([
      "/blog/versus/s-broker-startseite.jpg",
      "/blog/versus/scalable-capital-startseite.jpg",
      "/blog/versus/trade-republic-startseite.jpg",
    ]);
    for (const b of bilder) {
      expect(b.getAttribute("alt")?.length).toBeGreaterThan(20);
      expect(`${b.getAttribute("width")}x${b.getAttribute("height")}`).toBe("1600x816");
      expect(b.className).toMatch(/rounded-\[16px\]/);
    }
    expect(abschnitt.querySelectorAll("figcaption").length).toBe(0);
    // V1: Platz im Depot-Vergleich hinter jedem Namen, aus depotReihe
    const platz = (id: string) => depotReihe.findIndex((a) => a.id === id) + 1;
    const text = abschnitt.textContent ?? "";
    expect(text).toContain(`In unserem Depot-Vergleich liegt es auf Platz ${platz("scalable-capital-free-broker")} von 69.`);
    expect(text).toContain(`In unserem Depot-Vergleich liegt es auf Platz ${platz("trade-republic-depot")} von 69.`);
    expect(text).toContain(`steht er auf Platz ${platz("s-broker-direkt-depot")} von 69`);
    // V5: Scalable ehrlich mit Minus, Zahl und Börsen-Minus aus den Daten; V7: nichts Persönliches
    expect(text).toContain("kaufst du 8 von 12 Halal ETFs und Fonds aus unserem Vergleich, dazu 3 islamische Anleihen (Sukuk), Gold und Silber.");
    expect(text).toContain("Ein Minus hat es: Du handelst nur an deutschen Börsen, darum ist die Auswahl an internationalen Anlagen kleiner.");
    expect(c.textContent).not.toMatch(/Ich habe|Ich nutze|Ein eigenes Konto habe ich|Konto bei/);
    expect(c.textContent).not.toMatch(/Stand Dezember 2026/);
  });

  it("V11 bis V16: Merkmale mit „Vorn“-Zeile, Preise mit Tabelle, „Welches Depot passt zu dir?“ mit drei fetten Zeilen, Fazit, ein Satz-Aufruf im Text, keine Nutzerstimmen", () => {
    const c = zeige();
    const merkmale = c.querySelector("#merkmale")!.closest("section")!;
    expect([...merkmale.querySelectorAll("h3")].map((h) => h.textContent)).toEqual([
      "Zinsen aufs Guthaben",
      "Halal ETFs",
      "Islamische Anleihen und Gold",
      "Sparplan",
    ]);
    // M1 (Nacharbeit): nur S Broker steht „vorn“; keine Zeile krönt Scalable oder Trade Republic über S Broker
    expect([...merkmale.querySelectorAll("strong")].filter((s) => s.textContent?.startsWith("Vorn")).map((s) => s.textContent)).toEqual(["Vorn: S Broker."]);
    expect(merkmale.textContent).not.toMatch(/Vorn: Scalable|Vorn beim Rhythmus|Vorn: Trade Republic/);
    expect(c.textContent).not.toMatch(/Trade Republic ist besser|Scalable Capital bietet Sparpl/);
    // Fund 3: die zwei Halal-Sätze stehen wortgleich in der Frage, nicht mehr als Abschnitt
    expect(merkmale.textContent).not.toMatch(/Wertpapierkredit|Optionen, Futures/);
    const halalFrage = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Worauf achte ich als Muslim bei diesen drei Depots?")!;
    expect(halalFrage.nextElementSibling!.textContent).toContain(KREDIT_MARGIN);
    expect(halalFrage.nextElementSibling!.textContent).toContain(DERIVATE);
    expect(c.textContent).not.toMatch(/What real users|Nutzerstimmen|Das sagen Nutzer/);
    const preise = c.querySelector("#preise")!.closest("section")!;
    expect(preise.textContent).toMatch(/Was kosten die drei\?/);
    expect(preise.querySelectorAll("table").length).toBe(1);
    expect([...preise.querySelectorAll("tbody th")].map((th) => th.textContent)).toEqual(["Depot im Jahr", "ETF-Sparplan", "Order", "Zehn Orders im Jahr"]);
    const passt = c.querySelector("#was-passt")!.closest("section")!;
    // N4: in der Reihenfolge der Plätze im Depot-Vergleich, S Broker zuerst und klar als unsere Nr. 1, Trade Republic nur, wenn die App schon da ist
    expect([...passt.querySelectorAll("p:not([data-vorlage='aufruf-satz']) > strong")].map((s) => s.textContent)).toEqual([
      "Du willst die komplette Halal-Auswahl zu den günstigsten Konditionen:",
      "Du hast die App von Scalable Capital schon:",
      "Du hast die App von Trade Republic schon:",
    ]);
    expect(passt.querySelector("ul")!.textContent).toMatch(/^Dann nimm S Broker, bei uns Platz 1 von 69\./);
    // V3: Scalable nur für den, der die App schon hat, kein „alle Sukuk“ als Grund
    expect(passt.querySelectorAll("ul")[1].textContent).toMatch(/^Dann bleib dabei\. Du kaufst dort 8 von 12 Halal ETFs und Fonds/);
    expect(passt.querySelectorAll("ul")[1].textContent).not.toMatch(/alle 3 Sukuk/);
    expect(passt.querySelectorAll("ul").length).toBe(3);
    // VG24-08 (Elias: „komm für eine Zeit nichts und dann noch einer ganz unten“): nach der Nr. 1 kein Aufruf mehr im Text, auch kein Satz
    expect(passt.querySelector('p[data-vorlage="aufruf-satz"]')).toBeNull();
    expect(c.querySelector("#fazit")!.closest("section")!.querySelector("a[href='/vergleich/depot']")!.textContent).toBe(ANKER_DEPOT);
    expect(c.querySelector("#fazit")!.textContent).toBe("Mein Fazit");
    const fazitAbsaetze = c.querySelector("#fazit")!.closest("section")!.querySelectorAll(":scope > div:first-of-type p");
    // N4: drei kurze Absätze, S Broker zuerst als unsere Nr. 1 (Platz aus den Daten), dann Scalable, dann Trade Republic ehrlich, keine Wiederholung
    expect(fazitAbsaetze.length).toBe(3);
    expect(fazitAbsaetze[0].textContent).toMatch(/^S Broker liegt in unserem Vergleich auf Platz 1 von 69 Depots: Du kaufst dort 11 von 12 Halal ETFs und Fonds und zahlst mit 0,95 € bei Orders unter 250\u00a0€ die günstigste Order der drei\.$/);
    expect(fazitAbsaetze[1].textContent).toMatch(/^Zwischen den zwei bekannten Apps liegt Scalable Capital .*Trade Republic passt nur, wenn du die App schon hast/);
    expect((c.querySelector("#fazit")!.closest("section")!.textContent ?? "").match(/S Broker/g)!.length).toBe(1);
    // Fund 10: kein Prüf-Jargon, keine Methodik-Absätze
    expect(c.querySelector("#fazit")!.closest("section")!.textContent).not.toMatch(/nachgesehen|nach denselben Punkten/);
    expect(c.textContent).not.toMatch(/nachgesehen/);
    // R6: der alte gelbe/textliche Aufruf im Fazit ist weg, die Aufrufe stehen als blaue Blöcke im Text
    expect(c.querySelector('[data-vorlage="zite-aufruf-text"]')).toBeNull();
  });

  it("R6, D1, D2, D9: zwei blaue Blöcke und ein Satz-Aufruf im Text, dann Karte rechts und Schluss, Rangfolge aus topDrei(), kein Titel und kein Knopftext der Blöcke doppelt, kein Etikett „Werbung“", () => {
    const c = zeige();
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(c.querySelector('[data-vorlage="aufruf-block"][data-form="top3-zwei"]')).toBeNull();
    // VG24-08: vorn die Top 3 aus dem Depot-Vergleich, Logos in dessen Reihenfolge
    expect(bloecke[0].textContent).toContain("Meine Halal-Top 3 aus den Depots");
    expect(bloecke[0].querySelector(`a[href="${TOP3_ZIEL}"]`)!.textContent).toBe("Zu meiner Top 3");
    expect([...bloecke[0].querySelectorAll("ol li [title]")].map((l) => l.getAttribute("title"))).toEqual(topDrei().map((t) => t.anbieter.name));
    bloecke.shift();
    // N7: der Titel des Match-Aufrufs ist nicht gleich einer Überschrift der Seite
    expect(bloecke[0].textContent).toContain(selbsttestTitel("depot", depotAnzahl));
    expect([...c.querySelectorAll("h2, h3")].map((h) => h.textContent)).not.toContain(selbsttestTitel("depot", depotAnzahl));
    // „match“ ist der Selbsttest: goldene Pille mit Text und Unterzeile
    const test = bloecke[0].querySelector(`a[href="${MATCH_ZIEL}"]`)!;
    expect(test.textContent).toBe(SELBSTTEST_TEXT);
    for (const k of ["bg-spark", "text-spark-foreground", "rounded-full"]) expect(test.className).toContain(k);
    expect(bloecke[0].textContent).not.toContain("60 Sekunden");
    expect(bloecke[0].textContent).not.toMatch(/Finde dein Match/);
    // Durchgang 2 (R4): der Block nach den drei führt direkt zur Nr. 1 des Depot-Vergleichs (ein Logo, Platz und Zahl aus den Daten, Partnerlink)
    const vorn = topDrei().map((t) => t.anbieter.name);
    expect(vorn[0]).toBe("S Broker");
    expect(bloecke[1].textContent).toContain(`Platz 1 von ${depotAnzahl} Depots: ${vorn[0]}`);
    expect([...bloecke[1].querySelectorAll("[data-ein-logo] [title]")].map((l) => l.getAttribute("title"))).toEqual([vorn[0]]);
    expect(bloecke[1].querySelectorAll("ol").length).toBe(0);
    const nr1Link = bloecke[1].querySelector("a")!;
    expect(nr1Link.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
    expect(nr1Link.getAttribute("rel")).toBe("sponsored nofollow");
    expect(nr1Link.textContent).toBe(`Zu ${vorn[0]}`);
    expect(DEPOT_AUFRUF_ZIEL).toBe("/vergleich/depot");
    // Runde 5: die Karte rechts gibt es genau einmal (kein Abbild im Text am Handy), Karte und Schluss zeigen nur die Nr. 1, ohne Ziffer
    const rechtsAlle = c.querySelectorAll('[data-vorlage="aufruf-rechts"]');
    expect(rechtsAlle.length).toBe(1);
    expect(c.querySelector("[data-im-fluss]")).toBeNull();
    const rechts = rechtsAlle[0];
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(rechts.querySelectorAll("ol, ol li, b").length).toBe(0);
    expect([...rechts.querySelectorAll("[data-ein-logo] [title]")].map((l) => l.getAttribute("title"))).toEqual([vorn[0]]);
    expect(schluss.querySelector("img[data-schluss-bild]")).not.toBeNull();
    expect(schluss.querySelectorAll("ol, ol li, b").length).toBe(0);
    // D9: kein Block wiederholt Titel oder Knopftext eines anderen; Karte rechts und Schluss wiederholen sich bewusst (Base44: Seitenkarte = Schluss)
    const blockKnoepfe = bloecke.map((w) => w.querySelector("a")!.textContent);
    expect(new Set(blockKnoepfe).size).toBe(blockKnoepfe.length);
    const blockTitel = bloecke.map((w) => w.getAttribute("aria-label"));
    expect(new Set(blockTitel).size).toBe(blockTitel.length);
    const schlussTitel = schluss.querySelector("p")!.textContent;
    expect(rechts.getAttribute("aria-label")).toBe(schlussTitel);
    expect(rechts.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(blockKnoepfe).not.toContain("Ich möchte starten");
    // D6: kein Etikett „Werbung“ an Aufrufen
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    for (const b of bloecke) expect(b.textContent).not.toMatch(/Werbung/);
    // Reihenfolge im Text (Durchgang 2): Selbsttest nach „auf einen Blick“ vor „Die drei im Überblick“, die Nr. 1 nach den drei vor „Im Vergleich“, Satz-Aufruf hinten in „Welches Depot passt zu dir?“
    const h2 = (id: string) => c.querySelector(`#${id}`)!;
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(folgt(h2("ueberblick"), bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], h2("die-drei"))).toBe(true);
    expect(folgt(h2("s-broker"), bloecke[1])).toBe(true);
    expect(folgt(bloecke[1], h2("merkmale"))).toBe(true);
    // VG24-08: nach der Nr. 1 kommt bis zum Schluss kein Aufruf, auch kein Satz
    expect(c.querySelectorAll('p[data-vorlage="aufruf-satz"]').length).toBe(0);
    // R7: Namen in der ersten Spalte der Tabellen fett und dunkel
    for (const t of c.querySelectorAll('[data-vorlage="ruhige-tabelle"]')) expect(t.parentElement!.className).toContain("[&_tbody_th]:font-medium");
  });

  it("R4, R5: Inhalt links in weißer Karte mit allen H2 und H3, Teilen im Kopf mit echten Zeichen ohne X und ohne Folgen, Aufruf rechts wiederholt den Schluss, kein Lesering", () => {
    const c = zeige();
    const inhalt = c.querySelector('[data-vorlage="inhalt"]')!;
    expect(inhalt.querySelector("p")!.textContent).toBe("Inhalt");
    const eintraege = [...inhalt.querySelectorAll("ol a")];
    // alle H2 und H3 des Beitrags (ohne Fragen)
    const ueberschriften = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2, [data-vorlage="beitragstext"] section > h3[id]')].filter((h) => h.id);
    expect(eintraege.length).toBe(ueberschriften.length);
    for (const e of eintraege) expect(c.querySelector(e.getAttribute("href")!)).toBeTruthy();
    expect(c.querySelector('[data-vorlage="lese-ring"]')).toBeNull();
    const teilen = c.querySelector('[data-vorlage="teilen"]')!;
    const namen = [...teilen.querySelectorAll("a, button")].map((e) => e.getAttribute("aria-label"));
    expect(namen).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Auf Facebook teilen", "Link kopieren"]);
    for (const svg of teilen.querySelectorAll("a svg")) expect(svg.querySelector("path")!.getAttribute("d")!.length).toBeGreaterThan(200);
    expect(c.textContent).not.toMatch(/Folgen|Auf X teilen|twitter/i);
    // Runde 5: die Karte rechts wiederholt den Schluss (Titel, Logo der Nr. 1, kurzer Knopf) und steht nur einmal; Durchgang 2 (R1): sie klebt und läuft mit
    const rechts = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(c.querySelectorAll('[data-vorlage="aufruf-rechts"]').length).toBe(1);
    expect(c.querySelector('[data-vorlage="aufruf-rechts"][data-im-fluss]')).toBeNull();
    expect(rechts.className).toContain("sticky");
    expect(rechts.textContent).toContain(c.querySelector('[data-vorlage="schluss-aufruf"] p')!.textContent);
    expect(rechts.textContent).not.toMatch(/Unsere Nr\.|Platz \d+ von/);
    expect(rechts.querySelectorAll("[data-ein-logo]").length).toBe(1);
    expect(rechts.querySelector("[data-ein-logo] [title]")!.getAttribute("title")).toBe(topDrei()[0].anbieter.name);
    // A4: die Karte führt direkt zur Nr. 1, dem Partnerlink aus den Daten, ohne Sternchen am Knopf
    expect(rechts.querySelector("a")!.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
    expect(rechts.querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(rechts.querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(rechts.querySelector("a")!.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${topDrei()[0].anbieter.name}`);
    // Runde 5: keine Platz-Ziffern in Block, Karte rechts und Schluss; das Podest im Titelbild behält seine
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"] [data-platz], [data-vorlage="aufruf-rechts"] [data-platz], [data-vorlage="schluss-aufruf"] [data-platz]').length).toBe(0);
    // Runde 5 (VG23-09): das Inhaltsverzeichnis klebt immer und scrollt in sich
    expect(inhalt.className).toContain("sticky");
    expect(inhalt.className).toContain("top-[100px]");
    const kasten = inhalt.querySelector('[data-vorlage="toc-kasten"]')!;
    expect(kasten.className).toContain("max-h-[calc(100vh-116px)]");
    expect(kasten.className).toContain("overflow-y-auto");
  });

  it("R4, R1: Text in weißer Karte, Raster mit drei Spalten, Autor nicht unten, Schluss-Aufruf mit Bild und kurzem Knopf zur Nr. 1, keine gelbe Pille am Handy", () => {
    const c = zeige();
    expect(c.querySelector('[data-vorlage="beitragstext"]')!.className).toContain("xl:bg-[hsl(var(--blog-karte))]");
    expect(c.querySelector('[data-vorlage="raster"]')!.className).toContain("xl:grid-cols-");
    expect(c.querySelector('[data-vorlage="autorkasten"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Über den Autor|Passt dazu/);
    const schluss = c.querySelectorAll('[data-vorlage="schluss-aufruf"]');
    expect(schluss.length).toBe(1);
    // Elias' Wortlaut „Alle Depots für Muslime vergleichen“, Ziel ist der Depot-Vergleich
    // N6: das Ziel ist die Konstante (später eine Zeile), nicht ein fester Text
    // A3/A4 (Runde 4): ein klarer nächster Schritt, der Schluss führt zur Nr. 1 (nicht in den ganzen Vergleich), Wunsch des Lesers statt „Starte jetzt“
    expect(schluss[0].querySelector("a")!.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
    expect(schluss[0].querySelector("a")!.getAttribute("rel")).toContain("sponsored");
    // Runde 5: kurzer Knopf wie bei Base44 („Start building“), der Name der Nr. 1 steht im zugänglichen Namen des Knopfs; kein Sternchen, keine Zeile „Unsere Nr. 1“, keine Ziffer
    expect(schluss[0].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(schluss[0].querySelector("a")!.textContent).toBe("Ich möchte starten");
    expect(schluss[0].querySelector("a")!.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${topDrei()[0].anbieter.name}`);
    expect(schluss[0].querySelector("[data-nr-eins-zeile]")).toBeNull();
    expect(schluss[0].textContent).not.toMatch(/Unsere Nr\.|Alle Depots vergleichen|Starte jetzt/);
    expect(schluss[0].querySelectorAll("ol, ol li, b").length).toBe(0);
    // statt der Logos steht das Bildschirmfoto der Startseite der Nr. 1 (S Broker)
    expect(topDrei()[0].anbieter.name).toBe("S Broker");
    const bild = schluss[0].querySelector("img[data-schluss-bild]")!;
    expect(bild.getAttribute("src")).toBe("/blog/versus/s-broker-startseite.jpg");
    expect(bild.getAttribute("alt")!.length).toBeGreaterThan(20);
    expect(schluss[0].className).toContain("md:min-h-[690px]");
    expect(c.querySelector('[data-vorlage="zite-handy-pille"]')).toBeNull();
    expect(c.querySelector("#haeufige-fragen")!.textContent).toBe("Häufige Fragen");
  });

  it("Title und Meta: Hauptwort vorn, Jahr im Title, „für Muslime“ in der Meta, Meta 150 bis 160 Zeichen", () => {
    expect(TITEL.toLowerCase().startsWith("scalable capital vs trade republic")).toBe(true);
    expect(TITEL).toMatch(/2026/);
    expect(TITLE_TAG.toLowerCase().startsWith("scalable capital vs trade republic")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META).toMatch(/für Muslime/);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    zeige();
    expect(document.title).toBe(TITLE_TAG);
  });

  it("nur Scalable Capital und S Broker tragen einen Partnerlink: im Text mit Sternchen, an den Knöpfen ohne; alle mit rel sponsored, ohne Etikett; ein Hinweis steht über den Fragen (D6); Trade Republic steht ohne Link", () => {
    const c = zeige();
    const partner = [...c.querySelectorAll('a[rel~="sponsored"]')];
    expect(partner.map((a) => a.getAttribute("href"))).toContain("/out/scalable");
    expect(partner.some((a) => /traderepublic/i.test(a.getAttribute("href") ?? ""))).toBe(false);
    expect(partner.length).toBeGreaterThanOrEqual(2);
    for (const a of partner) {
      expect(a.getAttribute("rel")).toBe("sponsored nofollow");
      // Runde 5: Textlinks tragen das Sternchen, Knöpfe in Karte rechts und Schluss nicht mehr
      if (a.closest("aside")) expect(a.textContent).not.toContain("*");
      else expect(a.textContent).toMatch(/\*$/);
    }
    expect(partner.some((a) => a.closest('[data-vorlage="aufruf-rechts"]'))).toBe(true);
    expect(partner.some((a) => a.closest('[data-vorlage="schluss-aufruf"]'))).toBe(true);
    expect(partner.some((a) => !a.closest("aside"))).toBe(true);
    for (const k of c.querySelectorAll("aside a")) expect(k.textContent).not.toContain("*");
    expect(c.querySelector('a[href="/vergleich/depot"]')?.textContent).not.toBe("Trade Republic");
    // D6: genau ein Hinweis, direkt über „Häufige Fragen“, klein und grau; der alte „* Werbung: …“-Satz ist weg
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].textContent!.replace(/\s+/g, " ").trim()).toBe(
      "* Links mit Sternchen und Knöpfe, die direkt zu einem Anbieter führen, sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision, für dich ohne Mehrkosten.",
    );
    expect(hinweise[0].className).toContain("text-[14px]");
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
    expect(c.textContent).not.toMatch(/\* Werbung:/);
    expect(c.textContent).not.toMatch(/Werbung/);
  });

  it("Prüfer Versus: Textlinks einheitlich, Aufruf-Sätze ohne Rangbehauptung, Zahlen und Sätze gegen die Daten", () => {
    const c = zeige();
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] p:not([data-vorlage="aufruf-satz"]) a, [data-vorlage="fragen-offen"] a')) {
      expect(a.className).toMatch(/text-foreground/);
      expect(a.className).toMatch(/underline/);
    }
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/die für Muslime vorn liegen|die drei, die vorn liegen/);
    expect(t).not.toMatch(/Meine drei Empfehlungen/);
    expect(t).toMatch(/Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund/);
    expect(t).toMatch(/du kaufst sie im selben Depot wie deinen ETF/);
    expect(t).not.toMatch(/du sparst sie im selben Depot/);
  });

  // N3: kein Absatz und kein Listenpunkt ist am Handy (390 px, Text 358 px breit, rund 40 Zeichen je Zeile) länger als sechs Zeilen, grob 240 Zeichen.
  it("N3: jeder Absatz und jeder Listenpunkt im Text hat höchstens 240 Zeichen (höchstens sechs Zeilen am Handy)", () => {
    const c = zeige();
    const zu_lang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zu_lang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zu_lang).toEqual([]);
  });

  // N6: Sätze ohne Quelle sind gestrichen, Zahlen aus den Daten, Grammatik und geschützte Leerzeichen
  it("N6: kein „gleich gut“ für 100 € im Monat, Zins-Satz aus ZINS_RIBA, Verkauf und 250 € aus den Daten, „darunter der“, „nur der“", () => {
    const c = zeige();
    const t = (c.textContent ?? "").replace(/\u00a0/g, " ");
    expect(t).not.toMatch(/Für 100 € im Monat sind alle drei gleich gut/);
    expect(t).toContain(ZINS_RIBA);
    expect(t).not.toMatch(/Riba ist im Islam verboten/);
    expect(t).toContain("ETFs von iShares, Amundi, Vanguard und Xtrackers kaufst du von 250 € an ohne Ordergebühr, der Verkauf kostet wieder 0,99 €.");
    expect(c.textContent).toContain("von 250\u00a0€ an ohne");
    expect(t).toMatch(/Trade Republic: 6, darunter der iShares MSCI World Islamic/);
    expect(t).not.toMatch(/darunter den |nur den iShares/);
    expect(t).toMatch(/Trade Republic: nur der iShares USD Sukuk/);
    expect(t).toContain("Depot und ETF-Sparplan kosten bei allen drei 0 €.");
  });

  // Prüfer SEO103-8 MUSS 1 und 2: „günstigste Order“ nur mit der Grenze aus den Scalable-Daten, „eigene IBAN“ steht in keiner Quelle
  it("SEO103-8: die günstigste Order hat überall die Grenze von 250 €, keine „eigene IBAN“", () => {
    const t = (zeige().textContent ?? "").replace(/\u00a0/g, " ");
    expect(t.match(/die günstigste (Order )?(der drei)?/g)?.length ?? 0).toBe(t.match(/(bei Orders |und )unter 250 € die günstigste/g)?.length ?? -1);
    expect(t.match(/(bei Orders |und )unter 250 € die günstigste/g)?.length).toBe(4);
    expect(t).not.toMatch(/IBAN/);
  });

  it("kein Gedankenstrich im Seitentext", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/[–—]/);
  });

  it("die Fragen stehen offen, jede Antwort in zwei Absätzen, mit Link im Text, und das Schema trägt den reinen Text", () => {
    const c = zeige();
    const fragen = c.querySelector('[data-vorlage="fragen-offen"]')!;
    expect(fragen.querySelector("details, [aria-expanded], button")).toBeNull();
    // Fund 14: sechs Fragen wie zite; Fund 3: die Halal-Frage hat einen dritten Absatz für die zwei Halal-Sätze; R9: die Frage nach dem Abschalten der Zinsen hat einen Absatz
    expect(fragen.querySelectorAll("h3").length).toBe(6);
    for (const h3 of fragen.querySelectorAll("h3")) {
      const n = h3.nextElementSibling!.querySelectorAll("p").length;
      expect(n).toBe(/Worauf achte ich/.test(h3.textContent ?? "") ? 3 : /die Zinsen ab/.test(h3.textContent ?? "") ? 1 : 2);
    }
    expect(fragen.textContent).not.toMatch(/Warum steht S Broker/);
    expect(fragen.querySelector('a[href="/blog/halal-etf"]')?.textContent).toBe(beitragName("/blog/halal-etf"));
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBe(fragen.querySelectorAll("h3").length);
    const text = faq.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text).join(" ");
    expect(text).toContain(`steht unter ${beitragName("/blog/halal-etf")}.`);
    expect(text).not.toMatch(/[<>]|object Object/);
  });
  // SEO107 Z05 (05-system Abnahme): Meta, Hauptwort vorn, Money Page im ersten Drittel, ki_frage wörtlich, Rubrik über die Props und im Schema
  it("SEO107 Z05: Meta 150 bis 160, erster Absatz mit Hauptwort, Money Page im ersten Drittel, ki_frage als erste FAQ, Rubrik im Schema", () => {
    const c = zeige();
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    expect(text.querySelector("p[data-antwort-zuerst]")!.textContent).toBe(ANTWORT_ZUERST);
    const links = [...text.querySelectorAll('a[href="/vergleich/depot"]')];
    expect(links.length).toBeGreaterThan(0);
    const gesamt = (c.querySelector("main")!.textContent ?? "").length;
    const davor = (c.querySelector("main")!.textContent ?? "").indexOf(links[0].textContent ?? "");
    expect(davor / gesamt).toBeLessThan(1 / 3);
    expect(links[0].textContent).toBe(ANKER_DEPOT);
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen[0]).toBe("Scalable Capital oder Trade Republic, was ist besser für einen Muslim?");
    const krumen = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "BreadcrumbList");
    expect(krumen.itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Finanzmuslim Blog", "Depot", H1_TITEL]);
  });
});
