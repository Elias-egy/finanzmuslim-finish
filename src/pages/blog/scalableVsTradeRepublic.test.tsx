import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { MATCH_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { DEPOT_AUFRUF_ZIEL } from "@/components/blog/bestenlisteBase44";
import { depotAnzahl, depotOhneZinsen, depotReihe } from "@/data/depotRatgeber";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA } from "@/data/halalDepotSaetze";
import ScalableVsTradeRepublic, { DATEN_AUSSAGEN, H1_TITEL, META, scalableVorn, TITEL, TITELBILD_PODEST } from "./ScalableVsTradeRepublic";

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
    expect(H1_TITEL).toBe("Scalable Capital vs Trade Republic vs S Broker: Vergleich für Muslime (2026)");
    expect(TITEL.length).toBeLessThan(60);
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.getAttribute("data-variante")).toBe("base44");
    const pfad = kopf.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    expect(pfad.textContent).toBe(`Blog / ${H1_TITEL}`);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(kopf.querySelector("h1")!.textContent).toBe(H1_TITEL);
    expect(kopf.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Depot");
    const autor = kopf.querySelector('[data-vorlage="autorzeile"]')!;
    expect([...autor.children].map((k) => k.tagName)).toEqual(["IMG", "P", "P"]);
    expect(autor.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 26\.11\.2026.*Aktualisiert 02\.12\.2026/);
    // D4: Podest, Platz 1 aus den Daten (S Broker) in der Mitte, Platz 2 links, Platz 3 rechts; kein Band, kein „vs“
    const bild = kopf.querySelector('[data-vorlage="titelbild-startseiten"]')!;
    expect([...bild.querySelectorAll("img[alt='']")].map((i) => i.getAttribute("src"))).toEqual([
      "/blog/versus/scalable-capital-startseite.jpg",
      "/blog/versus/s-broker-startseite.jpg",
      "/blog/versus/trade-republic-startseite.jpg",
    ]);
    expect(TITELBILD_PODEST.map((b) => b.name)).toEqual(["S Broker", "Scalable Capital", "Trade Republic"]);
    expect(TITELBILD_PODEST[0].name).toBe(topDrei()[0].anbieter.name);
    expect([...bild.querySelectorAll("[data-platz]")].map((k) => k.getAttribute("data-platz"))).toEqual(["2", "1", "3"]);
    expect(bild.querySelector('[data-vorlage="nr-eins"]')!.textContent).toBe("Nr. 1");
    expect(bild.textContent).not.toMatch(/vs/);
    // der weiße Balken oben am S-Broker-Foto ist abgeschnitten (nur zugeschnitten)
    expect(TITELBILD_PODEST[0].oben).toBeGreaterThanOrEqual(0.12);
    expect(c.querySelector('[data-vorlage="muslim-bezug"]')).toBeNull();
    // R1: nichts mehr von der zite-Fassung
    expect(c.querySelector('[data-vorlage="zite-kopf"], [data-vorlage="zite-handy-pille"], [data-vorlage="zite-textkarte"], [data-vorlage="zite-inhalt"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Jeder Vergleich von Scalable Capital und Trade Republic geht davon aus/);
  });

  it("V7 bis V9, D5, D7: Hook mit 50 bis 75 Wörtern, S Broker vorn aus den Daten, Google-Kasten, Tabelle auf einen Blick mit „Unsere Nr. 1“, danach drei Zeilen „Nimm …, wenn“ in der Reihenfolge der Plätze", () => {
    const c = zeige();
    // N3: der Hook steht in zwei kurzen Absätzen (je höchstens 6 Zeilen am Handy), zusammen 50 bis 75 Wörter
    const hookAbsaetze = [...c.querySelectorAll('[data-vorlage="beitragstext"] p')].slice(0, 2);
    const hook = { textContent: hookAbsaetze.map((p) => p.textContent).join(" ") };
    const woerter = (hook.textContent ?? "").trim().split(/\s+/).length;
    expect(woerter).toBeGreaterThanOrEqual(50);
    expect(woerter).toBeLessThanOrEqual(75);
    expect(hookAbsaetze[0].textContent).not.toMatch(/^Die meisten/);
    expect(hook.textContent).toMatch(/Ohne Zinsen geht es bei allen drei\. S Broker liegt in unserem Vergleich von 70 Depots auf Platz 1 und hat mit 11 von 12 die meisten Halal ETFs, unter den zwei Apps liegt Scalable Capital vorn\./);
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.textContent).not.toMatch(/Das Wichtigste/);
    // D7: der Google-Kasten steht direkt nach dem ersten Abschnitt, vor dem ersten blauen Aufruf
    const google = c.querySelector('[data-vorlage="google-quelle-ruhig"]')!;
    expect(google.textContent).toMatch(/bevorzugte Quelle/);
    expect(c.querySelectorAll('[data-vorlage="google-quelle-ruhig"]').length).toBe(1);
    expect(c.querySelector("#ueberblick")!.closest("section")!.compareDocumentPosition(google) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(google.compareDocumentPosition(c.querySelector('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const ueberblick = c.querySelector("#ueberblick")!;
    expect(ueberblick.textContent).toBe("Scalable Capital vs Trade Republic vs S Broker auf einen Blick");
    const abschnitt = ueberblick.closest("section")!;
    const kopf = [...abschnitt.querySelectorAll("table thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(-3)).toEqual(["Scalable Capital", "Trade Republic", "Unsere Nr. 1 S Broker"]);
    const zeilen = [...abschnitt.querySelectorAll("tbody th")].map((th) => th.textContent);
    expect(zeilen.slice(0, 3)).toEqual(["Am besten für", "Ohne Zinsen nutzbar", "Halal ETFs und Fonds"]);
    expect(zeilen.length).toBe(6);
    // D5: „Am besten für“ ehrlich, Zahlen aus den Daten; die Spalte S Broker ist als „Unsere Nr. 1“ markiert und leicht getönt
    const fuer = [...abschnitt.querySelectorAll("tbody tr:first-child td")].map((td) => td.textContent);
    expect(fuer).toEqual([
      "viele Halal ETFs und alle 3 Sukuk",
      "nur, wenn du die App schon hast",
      `11\u00a0von\u00a012 Halal ETFs, ${depotReihe.findIndex((a) => a.id === "s-broker-direkt-depot") === 0 ? "unsere Nr.\u00a01" : `Platz\u00a0${depotReihe.findIndex((a) => a.id === "s-broker-direkt-depot") + 1}`}`,
    ]);
    // N5: kurz (Zelle höchstens zwei Zeilen am Handy), Zahlen mit geschützten Leerzeichen
    expect(fuer[2]).toBe("11\u00a0von\u00a012 Halal ETFs, unsere Nr.\u00a01");
    expect(fuer[2].length).toBeLessThan(40);
    const nr1 = abschnitt.querySelectorAll("th[data-nr-eins]");
    expect(nr1.length).toBe(1);
    expect(nr1[0].textContent).toBe("Unsere Nr. 1 S Broker");
    expect(abschnitt.querySelectorAll("tbody tr:first-child td")[2].className).toContain("--blog-akzent");
    const nimm = [...abschnitt.querySelectorAll("p")].map((p) => p.textContent ?? "").filter((t) => t.startsWith("Nimm "));
    expect(nimm.map((t) => /^Nimm (.+?)(?: nur)?, wenn/.exec(t)![1])).toEqual(["S Broker", "Scalable Capital", "Trade Republic"]);
    expect(nimm[2]).toMatch(/^Nimm Trade Republic nur, wenn du die App schon hast/);
  });

  it("V10: „Die drei im Überblick“ mit H3 „Name: für wen“, je Foto der Startseite, runde Ecken, ohne Unterzeile und ohne Rahmen", () => {
    const c = zeige();
    const abschnitt = c.querySelector("#die-drei")!.closest("section")!;
    const h3 = [...abschnitt.querySelectorAll("h3")].map((h) => h.textContent ?? "");
    expect(h3).toEqual(["Scalable Capital: viele Halal ETFs und alle Sukuk", "Trade Republic: der Sparplan jede Woche", "S Broker: fast alle Halal ETFs"]);
    const bilder = [...abschnitt.querySelectorAll("img")];
    expect(bilder.map((b) => b.getAttribute("src"))).toEqual([
      "/blog/versus/scalable-capital-startseite.jpg",
      "/blog/versus/trade-republic-startseite.jpg",
      "/blog/versus/s-broker-startseite.jpg",
    ]);
    for (const b of bilder) {
      expect(b.getAttribute("alt")?.length).toBeGreaterThan(20);
      expect(`${b.getAttribute("width")}x${b.getAttribute("height")}`).toBe("1600x816");
      expect(b.className).toMatch(/rounded-\[16px\]/);
    }
    expect(abschnitt.querySelectorAll("figcaption").length).toBe(0);
    expect(c.textContent).not.toMatch(/Stand Dezember 2026/);
  });

  it("V11 bis V16: Merkmale mit „Vorn“-Zeile, Preise mit Tabelle, „Welches Depot passt zu dir?“ mit drei fetten Zeilen, Fazit, ein Aufruf im Text, keine Nutzerstimmen", () => {
    const c = zeige();
    const merkmale = c.querySelector("#merkmale")!.closest("section")!;
    expect([...merkmale.querySelectorAll("h3")].map((h) => h.textContent)).toEqual([
      "Zinsen aufs Guthaben",
      "Halal ETFs",
      "Sukuk und Gold",
      "Sparplan",
    ]);
    expect([...merkmale.querySelectorAll("strong")].filter((s) => s.textContent?.startsWith("Vorn")).length).toBe(4);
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
    expect([...passt.querySelectorAll("p > strong")].map((s) => s.textContent)).toEqual([
      "Du willst die meisten Halal ETFs in einem Depot:",
      "Du willst Sukuk und Gold im selben Depot:",
      "Du hast die App von Trade Republic schon:",
    ]);
    expect(passt.querySelector("ul")!.textContent).toMatch(/^Dann nimm S Broker, bei uns Platz 1 von 70\./);
    expect(passt.querySelectorAll("ul").length).toBe(3);
    expect(c.querySelector("#fazit")!.textContent).toBe("Mein Fazit");
    const fazitAbsaetze = c.querySelector("#fazit")!.closest("section")!.querySelectorAll(":scope > div:first-of-type p");
    // N4: drei kurze Absätze, S Broker zuerst als unsere Nr. 1 (Platz aus den Daten), dann Scalable, dann Trade Republic ehrlich, keine Wiederholung
    expect(fazitAbsaetze.length).toBe(3);
    expect(fazitAbsaetze[0].textContent).toMatch(/^S Broker liegt in unserem Vergleich auf Platz 1 von 70 Depots: Du kaufst dort 11 von 12 Halal ETFs und Fonds und zahlst mit 0,95 € die günstigste Order der drei\.$/);
    expect(fazitAbsaetze[1].textContent).toMatch(/^Zwischen den zwei bekannten Apps liegt Scalable Capital .*Trade Republic passt nur, wenn du die App schon hast/);
    expect((c.querySelector("#fazit")!.closest("section")!.textContent ?? "").match(/S Broker/g)!.length).toBe(1);
    // Fund 10: kein Prüf-Jargon, keine Methodik-Absätze
    expect(c.querySelector("#fazit")!.closest("section")!.textContent).not.toMatch(/nachgesehen|nach denselben Punkten/);
    expect(c.textContent).not.toMatch(/nachgesehen/);
    // R6: der alte gelbe/textliche Aufruf im Fazit ist weg, die Aufrufe stehen als blaue Blöcke im Text
    expect(c.querySelector('[data-vorlage="zite-aufruf-text"]')).toBeNull();
  });

  it("R6, D1, D2, D9: drei blaue Aufrufe im Text und der Schluss, Rangfolge aus topDrei(), Ziel Depot-Vergleich, kein Titel und kein Knopftext doppelt, kein Etikett „Werbung“", () => {
    const c = zeige();
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "top3-zwei"]);
    expect(bloecke[0].textContent).toContain("Die besten Halal Depots aus 70");
    expect(bloecke[0].querySelector(`a[href="${DEPOT_AUFRUF_ZIEL}"]`)!.textContent).toBe("Zeig mir den Vergleich");
    // N7: der Titel des Match-Aufrufs ist nicht gleich einer Überschrift der Seite
    expect(bloecke[1].textContent).toContain("Noch unsicher, welches Depot passt?");
    expect([...c.querySelectorAll("h2, h3")].map((h) => h.textContent)).not.toContain("Noch unsicher, welches Depot passt?");
    expect(bloecke[1].querySelector(`a[href="${MATCH_ZIEL}"]`)!.textContent).toMatch(/Finde dein Match/);
    expect(bloecke[2].textContent).toContain(`Warum ${topDrei()[0].anbieter.name} vorn liegt`);
    expect(bloecke[2].textContent).toContain(`${depotOhneZinsen} der ${depotAnzahl} Depots kannst du ohne Zinsen nutzen. Im Vergleich siehst du, was den Unterschied macht.`);
    expect(bloecke[2].querySelector(`a[href="${DEPOT_AUFRUF_ZIEL}"]`)!.textContent).toBe("Unterschiede ansehen");
    // D1: in jedem Depot-Aufruf ist das erste Logo die Nummer 1 des Depot-Vergleichs, die Folge kommt aus den Daten
    const vorn = topDrei().map((t) => t.anbieter.name);
    expect(vorn[0]).toBe("S Broker");
    const logoTitel = (w: Element) => [...w.querySelectorAll("ol li [title]")].map((l) => l.getAttribute("title"));
    for (const w of [bloecke[0], bloecke[2], c.querySelector('[data-vorlage="aufruf-rechts"]')!, c.querySelector('[data-vorlage="schluss-aufruf"]')!]) expect(logoTitel(w)).toEqual(vorn);
    // D9: kein Aufruf wiederholt Titel oder Knopftext eines anderen (die Karte rechts nimmt den Titel der Vorgabe, nur der Knopf ist ein anderer)
    const knoepfe = [...bloecke, c.querySelector('[data-vorlage="aufruf-rechts"]')!, c.querySelector('[data-vorlage="schluss-aufruf"]')!].map((w) => w.querySelector("a")!.textContent);
    expect(new Set(knoepfe).size).toBe(knoepfe.length);
    // D6: kein Etikett „Werbung“ an Aufrufen
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    for (const b of bloecke) expect(b.textContent).not.toMatch(/Werbung/);
    // Reihenfolge im Text: früh vor „Die drei im Überblick“, Mitte danach, hinten in „Welches Depot passt zu dir?“
    const h2 = (id: string) => c.querySelector(`#${id}`)!;
    expect(bloecke[0].compareDocumentPosition(h2("die-drei")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(h2("die-drei").compareDocumentPosition(bloecke[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(bloecke[1].compareDocumentPosition(h2("merkmale")) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(c.querySelector("#was-passt")!.closest("section")!.contains(bloecke[2])).toBe(true);
    // R7: Namen in der ersten Spalte der Tabellen fett und dunkel
    for (const t of c.querySelectorAll('[data-vorlage="ruhige-tabelle"]')) expect(t.parentElement!.className).toContain("[&_tbody_th]:font-extrabold");
  });

  it("R4, R5: Inhalt links in weißer Karte mit allen H2 und H3, Teilen im Kopf mit echten Zeichen ohne X und ohne Folgen, Aufruf rechts, kein Lesering", () => {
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
    expect(namen).toEqual(["Auf LinkedIn teilen", "Auf WhatsApp teilen", "Link kopieren"]);
    for (const svg of teilen.querySelectorAll("a svg")) expect(svg.querySelector("path")!.getAttribute("d")!.length).toBeGreaterThan(200);
    expect(c.textContent).not.toMatch(/Folgen|Auf X teilen|twitter/i);
    const rechts = c.querySelector('[data-vorlage="aufruf-rechts"]')!;
    expect(rechts.textContent).toMatch(/Unsere Nr. 1 aus 70 Depots/);
    expect(rechts.querySelectorAll("ol li").length).toBe(3);
    expect(rechts.querySelector("a")!.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
    expect(rechts.querySelector("a")!.textContent).toBe("Vergleich öffnen");
    expect(rechts.className).toContain("sticky");
  });

  it("R4, R1: Text in weißer Karte, Raster mit drei Spalten, Autor nicht unten, Schluss-Aufruf auf den Depot-Vergleich, keine gelbe Pille am Handy", () => {
    const c = zeige();
    expect(c.querySelector('[data-vorlage="beitragstext"]')!.className).toContain("xl:bg-[hsl(var(--blog-karte))]");
    expect(c.querySelector('[data-vorlage="raster"]')!.className).toContain("xl:grid-cols-");
    expect(c.querySelector('[data-vorlage="autorkasten"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Über den Autor|Passt dazu/);
    const schluss = c.querySelectorAll('[data-vorlage="schluss-aufruf"]');
    expect(schluss.length).toBe(1);
    // Elias' Wortlaut „Alle Depots für Muslime vergleichen“, Ziel ist der Depot-Vergleich
    // N6: das Ziel ist die Konstante (später eine Zeile), nicht ein fester Text
    expect(schluss[0].querySelector("a")!.getAttribute("href")).toBe(DEPOT_AUFRUF_ZIEL);
    expect(schluss[0].textContent).toMatch(/Alle Depots für Muslime vergleichen/);
    // die Logos im Schluss sind dieselben drei wie in der Karte rechts, aus dem Depot-Vergleich (S Broker vorn)
    const namen = topDrei().map((t) => t.anbieter.name);
    expect(namen.length).toBe(3);
    const logoTitel = (wurzel: Element) => [...wurzel.querySelectorAll("ol li [title]")].map((l) => l.getAttribute("title"));
    expect(logoTitel(schluss[0])).toEqual(namen);
    expect(logoTitel(c.querySelector('[data-vorlage="aufruf-rechts"]')!)).toEqual(namen);
    expect(c.querySelector('[data-vorlage="zite-handy-pille"]')).toBeNull();
    expect(c.querySelector("#haeufige-fragen")!.textContent).toBe("Häufige Fragen");
  });

  it("Title und Meta: Hauptwort vorn, „für Muslime“ im Titel, Meta 150 bis 160 Zeichen", () => {
    expect(TITEL.toLowerCase().startsWith("scalable capital vs trade republic")).toBe(true);
    expect(TITEL).toMatch(/für Muslime/);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    zeige();
    expect(document.title).toBe(TITEL);
  });

  it("nur Scalable Capital und S Broker tragen einen Partnerlink im Text, mit Sternchen und rel sponsored, ohne Etikett; ein Hinweis steht über den Fragen (D6); Trade Republic steht ohne Link", () => {
    const c = zeige();
    const partner = [...c.querySelectorAll('a[rel~="sponsored"]')];
    expect(partner.map((a) => a.getAttribute("href"))).toContain("/out/scalable");
    expect(partner.some((a) => /traderepublic/i.test(a.getAttribute("href") ?? ""))).toBe(false);
    expect(partner.length).toBeGreaterThanOrEqual(2);
    for (const a of partner) {
      expect(a.textContent).toMatch(/\*$/);
      expect(a.getAttribute("rel")).toContain("sponsored");
    }
    expect(c.querySelector('a[href="/vergleich/depot"]')?.textContent).not.toBe("Trade Republic");
    // D6: genau ein Hinweis, direkt über „Häufige Fragen“, klein und grau; der alte „* Werbung: …“-Satz ist weg
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].textContent).toBe("* Links mit Sternchen sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision, für dich ohne Mehrkosten.");
    expect(hinweise[0].className).toContain("text-[14px]");
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
    expect(c.textContent).not.toMatch(/\* Werbung:/);
    expect(c.textContent).not.toMatch(/Werbung/);
  });

  it("Prüfer Versus: Textlinks einheitlich, Aufruf-Sätze ohne Rangbehauptung, Zahlen und Sätze gegen die Daten", () => {
    const c = zeige();
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] p a, [data-vorlage="fragen-offen"] a')) {
      expect(a.className).toMatch(/text-foreground/);
      expect(a.className).toMatch(/underline/);
    }
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/die für Muslime vorn liegen|die drei, die vorn liegen/);
    expect(t).not.toMatch(/Meine drei Empfehlungen/);
    expect(t).toMatch(/Es fehlen die vier HSBC Islamic ETFs, Comgest Growth Europe und der Franklin Shariah Technology Fund/);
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
    expect(t).toContain("ETFs von iShares, Amundi, Vanguard und Xtrackers kaufst du ab 250 € ohne Ordergebühr, der Verkauf kostet wieder 0,99 €.");
    expect(c.textContent).toContain("ab 250\u00a0€ ohne");
    expect(t).toMatch(/Trade Republic: 6, darunter der iShares MSCI World Islamic/);
    expect(t).not.toMatch(/darunter den |nur den iShares/);
    expect(t).toMatch(/Trade Republic: nur der iShares USD Sukuk/);
    expect(t).toContain("Depot und ETF-Sparplan kosten bei allen drei 0 €.");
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
    expect(fragen.querySelector('a[href="/blog/halal-etf"]')?.textContent).toBe("Beste Halal ETFs 2026");
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBe(fragen.querySelectorAll("h3").length);
    const text = faq.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text).join(" ");
    expect(text).toContain("steht unter Beste Halal ETFs 2026.");
    expect(text).not.toMatch(/[<>]|object Object/);
  });
});
