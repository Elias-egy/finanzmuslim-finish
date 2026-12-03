import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { MATCH_ZIEL, TOP3_ZIEL, topDreiSeite } from "@/components/blog/bausteine2";
import { DERIVATE, KREDIT_MARGIN } from "@/data/halalDepotSaetze";
import ScalableVsTradeRepublic, { DATEN_AUSSAGEN, H1_TITEL, META, scalableVorn, TITEL } from "./ScalableVsTradeRepublic";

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
    });
  });

  it("der Abstand der Order steht aus den Daten gerechnet, nie als feste Zahl", () => {
    const text = zeige().textContent ?? "";
    expect(text).not.toMatch(/5 Cent weniger je Order/);
    expect(text).toMatch(/Mit 0,95 € zahlst du 4 Cent weniger als bei Scalable Capital und 5 Cent weniger als bei Trade Republic/);
    expect(text).toMatch(/dazwischen liegt ein Cent je Order/);
  });

  // SEO100, Prüfliste Versus V8 bis V16 (Abschnittsfolge); Runde 2 (Elias SEO100-06): alles auf den Base44-Bausteinen.
  it("R1 bis R3: Pfad „Blog / Titel“, Rubrik „Depot“, Titel wörtlich, Autor gestapelt, rechts die drei Startseiten nebeneinander ohne Band", () => {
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
    // R3: die drei Startseiten nebeneinander, ohne goldenes Band und ohne Satz
    const bild = kopf.querySelector('[data-vorlage="titelbild-startseiten"]')!;
    expect([...bild.querySelectorAll("img[alt='']")].map((i) => i.getAttribute("src"))).toEqual([
      "/blog/versus/scalable-capital-startseite.jpg",
      "/blog/versus/trade-republic-startseite.jpg",
      "/blog/versus/s-broker-startseite.jpg",
    ]);
    expect(c.querySelector('[data-vorlage="muslim-bezug"]')).toBeNull();
    // R1: nichts mehr von der zite-Fassung
    expect(c.querySelector('[data-vorlage="zite-kopf"], [data-vorlage="zite-handy-pille"], [data-vorlage="zite-textkarte"], [data-vorlage="zite-inhalt"]')).toBeNull();
    expect(c.textContent).not.toMatch(/Jeder Vergleich von Scalable Capital und Trade Republic geht davon aus/);
  });

  it("V7 bis V9: Hook mit 50 bis 75 Wörtern ohne „Die meisten“ vorn, kein „Das Wichtigste“, Tabelle auf einen Blick, danach drei Zeilen „Nimm …, wenn“", () => {
    const c = zeige();
    const hook = c.querySelector('[data-vorlage="beitragstext"] p')!;
    const woerter = (hook.textContent ?? "").trim().split(/\s+/).length;
    expect(woerter).toBeGreaterThanOrEqual(50);
    expect(woerter).toBeLessThanOrEqual(75);
    expect(hook.textContent).not.toMatch(/^Die meisten/);
    expect(hook.textContent).toMatch(/Ohne Zinsen geht es bei allen drei\. Die meisten Halal ETFs hat S Broker mit 11 von 12, unter den zwei Apps liegt Scalable Capital vorn\./);
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.textContent).not.toMatch(/Das Wichtigste|bevorzugte Quelle/);
    const ueberblick = c.querySelector("#ueberblick")!;
    expect(ueberblick.textContent).toBe("Scalable Capital vs Trade Republic vs S Broker auf einen Blick");
    const abschnitt = ueberblick.closest("section")!;
    const kopf = [...abschnitt.querySelectorAll("table thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(-3)).toEqual(["Scalable Capital", "Trade Republic", "S Broker"]);
    const zeilen = [...abschnitt.querySelectorAll("tbody th")].map((th) => th.textContent);
    expect(zeilen.slice(0, 3)).toEqual(["Am besten für", "Ohne Zinsen nutzbar", "Halal ETFs und Fonds"]);
    expect(zeilen.length).toBe(6);
    const nimm = [...abschnitt.querySelectorAll("p")].map((p) => p.textContent ?? "").filter((t) => t.startsWith("Nimm "));
    expect(nimm.map((t) => t.split(",")[0])).toEqual(["Nimm Scalable Capital", "Nimm Trade Republic", "Nimm S Broker"]);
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
    expect([...passt.querySelectorAll("p > strong")].map((s) => s.textContent)).toEqual([
      "Du sparst jeden Monat in einen Halal ETF:",
      "Du willst Sukuk und Gold im selben Depot:",
      "Du hast schon Trade Republic:",
    ]);
    expect(passt.querySelectorAll("ul").length).toBe(3);
    expect(c.querySelector("#fazit")!.textContent).toBe("Mein Fazit");
    const fazitAbsaetze = c.querySelector("#fazit")!.closest("section")!.querySelectorAll(":scope > div:first-of-type p");
    expect(fazitAbsaetze.length).toBeGreaterThanOrEqual(2);
    expect(fazitAbsaetze.length).toBeLessThanOrEqual(4);
    // Fund 10: kein Prüf-Jargon, keine Methodik-Absätze
    expect(c.querySelector("#fazit")!.closest("section")!.textContent).not.toMatch(/nachgesehen|nach denselben Punkten/);
    expect(c.textContent).not.toMatch(/nachgesehen/);
    // R6: der alte gelbe/textliche Aufruf im Fazit ist weg, die Aufrufe stehen als blaue Blöcke im Text
    expect(c.querySelector('[data-vorlage="zite-aufruf-text"]')).toBeNull();
  });

  it("R6: drei blaue Aufrufe im Text (Top 3 früh, Finde dein Match in der Mitte, Top 3 hinten) und der Schluss, jeder anders und mit „Werbung“", () => {
    const c = zeige();
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "top3-zwei"]);
    expect(bloecke[0].textContent).toContain("Die Top 3 Depots für Muslime aus 70");
    expect(bloecke[0].querySelector(`a[href="${TOP3_ZIEL}"]`)).toBeTruthy();
    expect(bloecke[1].textContent).toContain("Finde deinen passenden Broker als Muslim");
    expect(bloecke[1].querySelector(`a[href="${MATCH_ZIEL}"]`)!.textContent).toMatch(/Finde dein Match/);
    expect(bloecke[2].querySelector(`a[href="${TOP3_ZIEL}"]`)).toBeTruthy();
    for (const b of bloecke) expect(b.querySelector('[data-etikett="werbung"]')).not.toBeNull();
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
    expect(rechts.textContent).toMatch(/Unsere Top 3 Depots für Muslime/);
    expect(rechts.querySelectorAll("ol li").length).toBe(3);
    expect(rechts.querySelector("a")!.getAttribute("href")).toBe(TOP3_ZIEL);
    expect(rechts.querySelector("a")!.textContent).toBe("Zur Top 3 aus 70 Depots");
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
    expect(schluss[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(schluss[0].textContent).toMatch(/Alle Depots für Muslime vergleichen/);
    // die Logos im Schluss sind dieselben drei wie in der Karte rechts und auf der Top-3-Seite
    const namen = topDreiSeite().map((k) => k.name);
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

  it("nur Scalable Capital und S Broker tragen einen Partnerlink im Text, mit Sternchen und „Werbung“ daneben; Trade Republic steht ohne Link", () => {
    const c = zeige();
    const partner = [...c.querySelectorAll('a[rel~="sponsored"]')];
    expect(partner.map((a) => a.getAttribute("href"))).toContain("/out/scalable");
    expect(partner.some((a) => /traderepublic/i.test(a.getAttribute("href") ?? ""))).toBe(false);
    expect(partner.length).toBeGreaterThanOrEqual(2);
    for (const a of partner) {
      expect(a.textContent).toMatch(/\*$/);
      expect(a.nextElementSibling?.textContent).toBe("Werbung");
    }
    expect(c.querySelector('a[href="/vergleich/depot"]')?.textContent).not.toBe("Trade Republic");
    expect(c.textContent).toMatch(/\* Werbung: Eröffnest du über meinen Link ein Depot/);
  });

  it("Prüfer Versus: Textlinks einheitlich, Aufruf-Sätze ohne Rangbehauptung, Zahlen und Sätze gegen die Daten", () => {
    const c = zeige();
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] p a, [data-vorlage="fragen-offen"] a')) {
      expect(a.className).toMatch(/text-foreground/);
      expect(a.className).toMatch(/underline/);
    }
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/die für Muslime vorn liegen|die drei, die vorn liegen/);
    expect(t).toMatch(/Meine drei Empfehlungen aus 70 Depots/);
    expect(t).toMatch(/Es fehlen die vier HSBC Islamic ETFs, Comgest Growth Europe und der Franklin Shariah Technology Fund/);
    expect(t).toMatch(/du kaufst sie im selben Depot wie deinen ETF/);
    expect(t).not.toMatch(/du sparst sie im selben Depot/);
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
