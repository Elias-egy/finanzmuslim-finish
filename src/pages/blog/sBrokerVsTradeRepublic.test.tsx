import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { MATCH_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { ohneKarte } from "./musterPruefung";
import { ANKER_VERGLEICH } from "@/data/ankertexte";
import { anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { depotAnzeige } from "@/data/anzeige/depot";
import { DERIVATE, KREDIT_MARGIN, ZINS_RIBA } from "@/data/halalDepotSaetze";
import { fotoDa } from "@/lib/blogFotos";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import SBrokerVsTradeRepublic, { ANTWORT_ZUERST, DATEN_AUSSAGEN, H1_TITEL, META, TITEL, TITELBILD_LOGOS, TITELBILD_PODEST, TITLE_TAG } from "./SBrokerVsTradeRepublic";
import { beitragName } from "@/data/wissenBeitraege";

const DEPOT_AUFRUF_ZIEL = "/vergleich/depot";
const TOP3_ZIEL = "/vorlagen/broker-vergleich";
const ANKER_DEPOT = ANKER_VERGLEICH["/vergleich/depot"];
const SB = "s-broker-direkt-depot";
const TR = "trade-republic-depot";
const SM = "smartbroker-plus-depot";
const rang = (id: string) => depotReihe.findIndex((a) => a.id === id) + 1;
const daten = (id: string) => depotAnzeige.find((a) => a.id === id) as RohAnbieter;
const von = (id: string, feld: "halalEtfsFonds" | "halalSukuk" | "halalEdelmetalle") => {
  const n = anzahl(daten(id), feld)!;
  return `${n.x} von ${n.y}`;
};
const SM_FOTO = "/blog/versus/smartbroker-plus-startseite.jpg";

/**
 * Die Seite sagt „S Broker liegt vorn“, mit den Plätzen von Smartbroker+ und Trade Republic. Das stimmt nur, solange die Daten des Depot-Vergleichs es tragen.
 * Kippt etwas, muss der Text neu gedacht werden, nicht still stehen bleiben (wie beim Muster scalableVsTradeRepublic.test.tsx).
 */
describe("/blog/s-broker-vs-trade-republic", () => {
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

  /**
   * Die Seite setzt geschützte Leerzeichen (Zahlen und „€“ bleiben zusammen). Für die Vergleiche mit Text ersetzt `zeige()` sie durch gewöhnliche;
   * `zeige(true)` lässt die Seite unverändert (Test „geschützte Leerzeichen“).
   */
  const zeige = (roh = false) => {
    const c = render(
      <MemoryRouter initialEntries={["/blog/s-broker-vs-trade-republic"]}>
        <SBrokerVsTradeRepublic />
      </MemoryRouter>,
    ).container;
    if (!roh) {
      const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = (n.nodeValue ?? "").replace(/\u00a0/g, " ");
    }
    return c;
  };

  it("die Daten tragen die fest geschriebenen Sätze (meiste Halal ETFs, Order, Sukuk, Rhythmus, Plätze)", () => {
    expect(DATEN_AUSSAGEN).toEqual({
      sbMeisteEtfs: true,
      sbFehltNurAcwi: true,
      smFehlenVierHsbc: true,
      trFehlenSechs: true,
      sbHsbcVier: true,
      alleOhneZinsen: true,
      smOrderGratisAb: true,
      sbOrderUnterGrenze: true,
      trSmGleicheOrder: true,
      nurTrWoechentlich: true,
      sbSmGleicherRhythmus: true,
      smTrGleicheSparrate: true,
      smAlleSukuk: true,
      alleGoldVoll: true,
      sbSieger: true,
      plaetzeFolge: true,
      alleDreiNull: true,
      nrEinsIstSbMitLink: true,
    });
  });

  it("Plätze aus depotReihe, nie von Hand: S Broker 1, danach Smartbroker+, dann Trade Republic 9 von 69 (Stand 08.12.2026 nach Release 2, Regel 22)", () => {
    expect(depotAnzahl).toBe(69);
    // Seit Release 2 (08.12.2026, Regel 22) steht Smartbroker+ mit der genauen Note 4,52 auf Platz 3 (gleichauf mit Traders Place), Trade Republic auf 9; Trading 212 ist raus.
    expect([rang(SB), rang(SM), rang(TR)]).toEqual([1, 3, 9]);
    expect(topDrei()[0].anbieter.id).toBe(SB);
  });

  it("Title und H1: Hauptwort „S Broker vs Trade Republic“ vorn, Jahr 2026, Title unter 60 Zeichen, H1 nach Karte B5, Meta 150 bis 160 Zeichen", () => {
    // SEO103 Nacht Schritt 2 (titel-korrektur.tsv, Karte B5): H1 wörtlich, Title-Tag kürzer
    expect(H1_TITEL).toBe("S Broker vs Trade Republic vs Smartbroker+: Welches Depot ist das beste für Muslime in 2026?");
    expect(TITLE_TAG).toBe("S Broker vs Trade Republic vs Smartbroker+ für Muslime 2026");
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG.toLowerCase().startsWith("s broker vs trade republic")).toBe(true);
    expect(TITLE_TAG).toMatch(/2026/);
    expect(TITEL).toBe(H1_TITEL);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(META).toContain(`${von(SB, "halalEtfsFonds").replace(/ /g, " ")} Halal ETFs`);
    const c = zeige();
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(H1_TITEL);
    expect(c.querySelector("h1")!.innerHTML).not.toMatch(/<br|<span/);
  });

  it("Kopf: Pfad „Blog / Titel“, Rubrik „Depot“, Autor mit Foto, Veröffentlicht und Aktualisiert 03.12.2026, Titelbild nur mit Foto von Smartbroker+", () => {
    const c = zeige();
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.getAttribute("data-variante")).toBe("base44");
    const pfad = kopf.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    // SEO103-04: Rubrik über dem Titel wie „Website Creation“ bei Base44, eckig, im Pfad als zweite Stufe
    expect(pfad.textContent).toBe(`Blog / Depot / ${H1_TITEL}`);
    expect(kopf.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Depot");
    const autor = kopf.querySelector('[data-vorlage="autorzeile"]')!;
    expect([...autor.children].map((k) => k.tagName)).toEqual(["IMG", "DIV"]);
    expect(autor.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 03\.12\.2026.*Aktualisiert 09\.12\.2026/);
    // Podest: Platz 1 aus den Daten (S Broker) in der Mitte, Platz 2 (Smartbroker+) links, Platz 3 (Trade Republic) rechts
    expect(TITELBILD_PODEST.map((b) => b.name)).toEqual(["S Broker", "Smartbroker+", "Trade Republic"]);
    expect(TITELBILD_PODEST.map((b) => b.platz)).toEqual([rang(SB), rang(SM), rang(TR)]);
    expect(TITELBILD_PODEST[0].name).toBe(topDrei()[0].anbieter.name);
    expect(TITELBILD_PODEST[0].oben).toBeGreaterThanOrEqual(0.12);
    const bild = kopf.querySelector('[data-vorlage="titelbild-startseiten"]');
    expect(TITELBILD_LOGOS.map((l) => l.name)).toEqual(["S Broker", "Smartbroker+", "Trade Republic"]);
    if (fotoDa(SM_FOTO)) {
      expect(kopf.querySelector('[data-vorlage="titelbild-logos"]')).toBeNull();
      expect(bild).not.toBeNull();
      expect([...bild!.querySelectorAll("img[alt='']")].map((i) => i.getAttribute("src"))).toEqual([
        SM_FOTO,
        "/blog/versus/s-broker-startseite.jpg",
        "/blog/versus/trade-republic-startseite.jpg",
      ]);
      expect([...bild!.querySelectorAll("[data-platz]")].map((k) => k.getAttribute("data-platz"))).toEqual(["2", "1", "3"]);
      expect(bild!.querySelector('[data-vorlage="nr-eins"]')!.textContent).toBe(`Nr. ${rang(SB)}`);
      expect([...bild!.querySelectorAll('[data-vorlage="nr-platz"]')].map((x) => x.textContent)).toEqual([`Nr. ${rang(SM)}`, `Nr. ${rang(TR)}`]);
      expect(bild!.textContent).not.toMatch(/vs/);
    } else {
      // Ohne Foto bricht die Seite nicht: statt des Podests das F-Bild (Bildart B3, nie eine große Zahl, ENDSYSTEM 3), mit Rand.
      expect(bild).toBeNull();
      expect(c.querySelectorAll(`img[src="${SM_FOTO}"]`).length).toBe(0);
      expect(kopf.querySelector('[data-vorlage="titelbild-logos"]')).toBeNull();
      expect(kopf.querySelector('[data-vorlage="titelbild-zahl"]')).toBeNull();
      const fbild = kopf.querySelector('[data-vorlage="titelbild-illustration"]')!;
      expect(fbild.getAttribute("aria-label")).toBe("Das Zeichen von finanzmuslim auf blauer Fläche");
      expect(fbild.closest('[data-vorlage="titelbild-rahmen"]')!.className).toContain("px-5");
    }
  });

  it("Einstieg: drei kurze Absätze, S Broker vorn mit den Plätzen aus den Daten, nichts Persönliches, kein Google-Kasten", () => {
    const c = zeige();
    // SEO118-09: erst die Hook (data-hook), dann die Antwort ohne „Hauptwort:“
    const hookP = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(hookP.hasAttribute("data-hook")).toBe(true);
    expect(hookP.textContent).toMatch(/^Jeder vergleicht Kosten\. Als Muslim/);
    const absaetze = [...c.querySelectorAll('[data-vorlage="beitragstext"] p')].slice(1, 4);
    const woerter = absaetze.map((p) => p.textContent).join(" ").trim().split(/\s+/).length;
    expect(woerter).toBeGreaterThanOrEqual(50);
    expect(woerter).toBeLessThanOrEqual(120);
    // SEO107 Z08 (05-system Regel 1, 5): erster Absatz mit dem Hauptwort vorn, Name und Zahl, unter 300 Zeichen
    expect(absaetze[0].textContent).toBe(ANTWORT_ZUERST);
    expect(ANTWORT_ZUERST).toBe(
      `S Broker liegt in unserem Vergleich von 69 Depots auf Platz 1 und hat mit 11 von 12 die meisten Halal ETFs, Smartbroker+ folgt auf Platz ${rang(SM)} und Trade Republic auf Platz ${rang(TR)}.`,
    );
    expect(ANTWORT_ZUERST.length).toBeLessThan(300);
    expect(absaetze[1].textContent).toMatch(/islamisch geprüfte Fonds, die du an der Börse kaufst/);
    expect(absaetze[2].textContent).toBe(
      "Die drei unterscheiden sich vor allem hier: S Broker hat die größte Halal-Auswahl, Smartbroker+ Orders von 500 € an ohne Gebühr, Trade Republic als einzige einen Sparplan jede Woche. Ohne Zinsen geht es bei allen drei.",
    );
    // Money Page im ersten Drittel (Regel 25), vor dem ersten Aufruf
    const depotLink = c.querySelector('[data-vorlage="beitragstext"] a[href="/vergleich/depot"]')!;
    expect(depotLink.textContent).toBe(ANKER_VERGLEICH["/vergleich/depot"]);
    const vorn = (c.querySelector("main")!.textContent ?? "").indexOf(depotLink.textContent ?? "") / (c.querySelector("main")!.textContent ?? "").length;
    expect(vorn).toBeLessThan(1 / 3);
    // Rubrik im Schema der Brotkrumen (Regel 7)
    const krumen = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "BreadcrumbList");
    expect(krumen.itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Finanzmuslim Blog", "Depot", H1_TITEL]);
    expect(c.querySelector('[data-vorlage="google-quelle-ruhig"]')).toBeNull();
    expect(c.querySelector('a[href*="google.com/preferences/source"]')).toBeNull();
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    // die Selbsttest-Karte zeigt den echten Test mit seinen Wörtern („Hat 35 Depots … getestet“), sie ist kein Text des Beitrags
    expect(ohneKarte(c)).not.toMatch(/Ich habe|Ich nutze|Ein eigenes Konto habe ich|Konto bei|getestet/);
  });

  it("Ordnung: Einstieg, Top 3, auf einen Blick mit Tabelle, Selbsttest, die drei, Platz 1 von N, danach kein Aufruf mehr bis zum Schluss", () => {
    const c = zeige();
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const text = c.querySelector('[data-vorlage="beitragstext"] p')!;
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(c.querySelectorAll('p[data-vorlage="aufruf-satz"]').length).toBe(0);
    expect(c.querySelector('[data-vorlage="aufruf-block"][data-form="top3-zwei"]')).toBeNull();
    const [top3, match, eins] = bloecke;
    expect(folgt(text, top3)).toBe(true);
    expect(folgt(top3, c.querySelector("#ueberblick")!)).toBe(true);
    expect(folgt(c.querySelector("#ueberblick")!.closest("section")!, match)).toBe(true);
    expect(folgt(match, c.querySelector("#die-drei")!)).toBe(true);
    expect(folgt(c.querySelector("#die-drei")!.closest("section")!, eins)).toBe(true);
    expect(folgt(eins, c.querySelector("#merkmale")!)).toBe(true);
    // Top 3 aus dem Depot-Vergleich, Logos in dessen Reihenfolge
    expect(top3.textContent).toContain("Meine Halal-Top 3 aus den Depots");
    expect(top3.querySelector(`a[href="${TOP3_ZIEL}"]`)!.textContent).toBe("Zu meiner Top 3");
    expect([...top3.querySelectorAll("ol li [title]")].map((l) => l.getAttribute("title"))).toEqual(topDrei().map((t) => t.anbieter.name));
    // Selbsttest: goldene Pille
    expect(match.textContent).toContain(selbsttestTitel("depot", depotAnzahl));
    expect([...c.querySelectorAll("h2, h3")].map((h) => h.textContent)).not.toContain(selbsttestTitel("depot", depotAnzahl));
    const test = match.querySelector(`a[href="${MATCH_ZIEL}"]`)!;
    expect(test.textContent).toBe(SELBSTTEST_TEXT);
    for (const k of ["bg-spark", "text-spark-foreground", "rounded-full"]) expect(test.className).toContain(k);
    expect(match.textContent).not.toContain("60 Sekunden");
    // Block 3: Platz 1 von N, ein Logo, Partnerlink, Zahl und Platz aus den Daten
    expect(topDrei()[0].anbieter.name).toBe("S Broker");
    expect(eins.textContent).toContain(`Platz 1 von ${depotAnzahl} Depots: S Broker`);
    expect([...eins.querySelectorAll("[data-ein-logo] [title]")].map((l) => l.getAttribute("title"))).toEqual(["S Broker"]);
    expect(eins.querySelectorAll("ol").length).toBe(0);
    const link = eins.querySelector("a")!;
    expect(link.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
    expect(link.getAttribute("rel")).toBe("sponsored nofollow");
    expect(link.textContent).toBe("Zu S Broker");
    expect(eins.textContent).toContain(`11 von 12 Halal ETFs und Fonds, die Order für 0,95 €.`);
    // kein Titel und kein Knopftext doppelt, kein Etikett „Werbung“
    const knoepfe = bloecke.map((b) => b.querySelector("a")!.textContent);
    expect(new Set(knoepfe).size).toBe(knoepfe.length);
    expect(knoepfe).not.toContain("Ich möchte starten");
    const titel = bloecke.map((b) => b.getAttribute("aria-label"));
    expect(new Set(titel).size).toBe(titel.length);
    expect(c.querySelector('[data-etikett="werbung"]')).toBeNull();
    for (const b of bloecke) expect(b.textContent).not.toMatch(/Werbung/);
    // Karte rechts und Schluss: je einmal, führen zur Nr. 1, wiederholen sich bewusst (Base44)
    const rechtsAlle = c.querySelectorAll('[data-vorlage="aufruf-rechts"]');
    expect(rechtsAlle.length).toBe(1);
    const rechts = rechtsAlle[0];
    const schluss = c.querySelectorAll('[data-vorlage="schluss-aufruf"]');
    expect(schluss.length).toBe(1);
    expect(rechts.className).toContain("sticky");
    expect(rechts.getAttribute("aria-label")).toBe(schluss[0].querySelector("p")!.textContent);
    for (const k of [rechts, schluss[0]]) {
      expect(k.querySelector("a")!.textContent).toBe("Ich möchte starten");
      expect(k.querySelector("a")!.getAttribute("href")).toBe(topDrei()[0].anbieter.link);
      expect(k.querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
      expect(k.querySelector("a")!.getAttribute("aria-label")).toBe("Ich möchte starten bei S Broker");
      expect(k.querySelectorAll("ol, ol li, b").length).toBe(0);
    }
    expect([...rechts.querySelectorAll("[data-ein-logo] [title]")].map((l) => l.getAttribute("title"))).toEqual(["S Broker"]);
    expect(schluss[0].querySelector("img[data-schluss-bild]")!.getAttribute("src")).toBe("/blog/versus/s-broker-startseite.jpg");
    expect(schluss[0].textContent).not.toMatch(/Unsere Nr\.|Alle Depots vergleichen|Starte jetzt/);
    // Inhalt links klebt, alle H2 und H3 des Beitrags stehen darin
    const inhalt = c.querySelector('[data-vorlage="inhalt"]')!;
    expect(inhalt.className).toContain("sticky");
    const eintraege = [...inhalt.querySelectorAll("ol a")];
    const ueberschriften = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2, [data-vorlage="beitragstext"] section > h3[id]')].filter((h) => h.id);
    expect(eintraege.length).toBe(ueberschriften.length);
    for (const e of eintraege) expect(c.querySelector(e.getAttribute("href")!)).toBeTruthy();
    expect(inhalt.textContent).toContain(`S Broker (Nr. ${rang(SB)})`);
    expect(inhalt.textContent).toContain(`Smartbroker+ (Nr. ${rang(SM)})`);
    expect(inhalt.textContent).toContain(`Trade Republic (Nr. ${rang(TR)})`);
  });

  it("Tabelle auf einen Blick: Spalte S Broker als „Unsere Nr. 1“, Platz aus den Daten, Zahlen aus den Daten, drei Zeilen „Nimm …, wenn“ in der Reihenfolge der Plätze", () => {
    const c = zeige();
    const ueberblick = c.querySelector("#ueberblick")!;
    expect(ueberblick.textContent).toBe("S Broker vs Trade Republic vs Smartbroker+ auf einen Blick");
    const abschnitt = ueberblick.closest("section")!;
    expect([...abschnitt.querySelectorAll("table thead th")].slice(-3).map((th) => th.textContent)).toEqual(["Unsere Nr. 1 S Broker", "Trade Republic", "Smartbroker+"]);
    expect(abschnitt.querySelectorAll("th[data-nr-eins]").length).toBe(1);
    expect([...abschnitt.querySelectorAll("tbody th")].map((th) => th.textContent)).toEqual([
      "Platz bei uns",
      "Am besten für",
      "Ohne Zinsen nutzbar",
      "Halal ETFs und Fonds",
      "Order",
      "ETF-Sparplan",
      "Islamische Anleihen, Gold",
    ]);
    const zeile = (n: number) => [...abschnitt.querySelectorAll(`tbody tr:nth-child(${n}) td`)].map((td) => (td.textContent ?? "").replace(/\u00a0/g, " "));
    expect(zeile(1)).toEqual([`${rang(SB)} von 69`, `${rang(TR)} von 69`, `${rang(SM)} von 69`]);
    expect(zeile(2)).toEqual(["11 von 12 Halal ETFs, unsere Nr. 1", "nur, wenn du die App hast", `8 von 12 Halal ETFs, Platz ${rang(SM)}`]);
    expect(zeile(3)).toEqual(["ja, KontoPlus leer lassen", "ja, Zinsfunktion aus lassen", "ja, Zinskonto nicht eröffnen"]);
    expect(zeile(4)).toEqual([von(SB, "halalEtfsFonds"), von(TR, "halalEtfsFonds"), von(SM, "halalEtfsFonds")]);
    expect(zeile(5)).toEqual(["0,95 €", "1 €", "1 €, ab 500 €: 0 €"]);
    expect(zeile(6)).toEqual(["ab 5 €", "ab 1 €", "ab 1 €"]);
    expect(zeile(7)).toEqual([
      `${von(SB, "halalSukuk")}, ${von(SB, "halalEdelmetalle")}`,
      `${von(TR, "halalSukuk")}, ${von(TR, "halalEdelmetalle")}`,
      `${von(SM, "halalSukuk")}, ${von(SM, "halalEdelmetalle")}`,
    ]);
    expect(abschnitt.querySelectorAll("tbody tr:first-child td")[0].className).toContain("--blog-akzent");
    const nimm = [...abschnitt.querySelectorAll("p")].map((p) => p.textContent ?? "").filter((t) => t.startsWith("Nimm "));
    expect(nimm.map((t) => /^Nimm (.+?) \(Nr\. \d+(?: bei uns)?\), wenn/.exec(t)![1])).toEqual(["S Broker", "Smartbroker+", "Trade Republic"]);
    expect(nimm[0]).toBe("Nimm S Broker (Nr. 1 bei uns), wenn du fast die komplette Halal-Auswahl (11 von 12 Halal ETFs und Fonds) willst: Die Order kostet 0,95 €.");
    expect(nimm[1]).toBe(`Nimm Smartbroker+ (Nr. ${rang(SM)}), wenn dir 8 Halal ETFs reichen und du Orders von 500 € an ohne Gebühr kaufen willst.`);
    expect(nimm[2]).toBe(`Nimm Trade Republic (Nr. ${rang(TR)}), wenn du die App schon hast und dir 6 Halal ETFs reichen.`);
    // kein Satz lässt einen anderen besser als S Broker wirken, und „günstigste Order“ steht nirgends (Smartbroker+ ist von 500 € an gratis)
    for (const t of nimm.slice(1)) expect(t).not.toMatch(/besser als|Sparpl|Sukuk/);
    expect(c.textContent).not.toMatch(/günstigste/);
    expect(abschnitt.textContent).toContain(
      "Depot und ETF-Sparplan kosten bei allen drei 0 €. Die Order kostet bei S Broker 0,95 €, bei Trade Republic 1 € und bei Smartbroker+ 1 €, von 500 € an nichts.",
    );
    // das Muster hat eine Börsen-Zeile; hier sind die Börsen bei allen drei gleich, darum keine
    expect(abschnitt.textContent).not.toMatch(/Börsen|nur DE/);
  });

  it("Die drei im Überblick: H3 mit Platz aus den Daten, Fotos der Startseiten mit runden Ecken, Smartbroker+ nur mit Datei, Sätze mit Werten aus den Daten", () => {
    const c = zeige();
    const abschnitt = c.querySelector("#die-drei")!.closest("section")!;
    expect([...abschnitt.querySelectorAll("h3")].map((h) => h.textContent)).toEqual([
      `S Broker, Nr. ${rang(SB)} bei uns: fast alle Halal ETFs`,
      `Trade Republic, Nr. ${rang(TR)} bei uns: der Sparplan jede Woche`,
      `Smartbroker+, Nr. ${rang(SM)} bei uns: alle Sukuk, Orders von 500 € an gratis`,
    ]);
    // Elias SEO118-09 („bei Smart Broker hast du nicht mal ein Bild vorne“): ohne Foto der Startseite stehen bei Smartbroker+ die zwei App-Bilder aus dem App Store.
    const app = [...abschnitt.querySelectorAll('[data-vorlage="app-bilder"] img')];
    if (!fotoDa(SM_FOTO)) {
      expect(app.map((b) => b.getAttribute("src"))).toEqual(["/vergleich/depot-app/smartbroker-1.webp", "/vergleich/depot-app/smartbroker-2.webp"]);
      expect(Boolean(abschnitt.querySelector("#smartbroker-plus")!.compareDocumentPosition(app[0]) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
      for (const b of app) expect(b.getAttribute("alt")).toMatch(/^Smartbroker\+ App: /);
    }
    const bilder = [...abschnitt.querySelectorAll("img")].filter((b) => !b.closest('[data-vorlage="app-bilder"]'));
    expect(bilder.map((b) => b.getAttribute("src"))).toEqual(
      ["/blog/versus/s-broker-startseite.jpg", "/blog/versus/trade-republic-startseite.jpg", ...(fotoDa(SM_FOTO) ? [SM_FOTO] : [])],
    );
    for (const b of bilder) {
      expect(b.getAttribute("alt")?.length).toBeGreaterThan(20);
      expect(`${b.getAttribute("width")}x${b.getAttribute("height")}`).toBe("1600x816");
      expect(b.className).toMatch(/rounded-\[16px\]/);
    }
    expect(abschnitt.querySelectorAll("figcaption").length).toBe(0);
    const text = abschnitt.textContent ?? "";
    expect(text).toContain("S Broker* ist der Sparkassen-Broker. Du kaufst dort 11 von 12 Halal ETFs und Fonds aus unserem Vergleich, dazu 2 von 3 islamischen Anleihen (Sukuk), Gold und Silber.");
    expect(text).toContain(`In unserem Depot-Vergleich steht er auf Platz ${rang(SB)} von 69 und trägt dort die Auszeichnung „Bestes Halal-Depot“.`);
    expect(text).toContain(`Bei Trade Republic kaufst du 6 von 12 Halal ETFs und Fonds, 1 von 3 islamischen Anleihen und alle 7 Gold- und Silberprodukte. In unserem Depot-Vergleich liegt es auf Platz ${rang(TR)} von 69.`);
    expect(text).toContain(
      `Bei Smartbroker+* kaufst du 8 von 12 Halal ETFs und Fonds aus unserem Vergleich, alle 3 islamischen Anleihen (Sukuk) und alle 7 Gold- und Silberprodukte. In unserem Depot-Vergleich liegt es auf Platz ${rang(SM)} von 69.`,
    );
  });

  it("Im Vergleich: nur S Broker steht „vorn“, Smartbroker+ mit Zahlen aus den Daten, Sparplan mit Rhythmus aus den Daten, Halal-Sätze nur in der Frage", () => {
    const c = zeige();
    const merkmale = c.querySelector("#merkmale")!.closest("section")!;
    expect([...merkmale.querySelectorAll("h3")].map((h) => h.textContent)).toEqual(["Zinsen aufs Guthaben", "Halal ETFs", "Islamische Anleihen und Gold", "Sparplan"]);
    expect([...merkmale.querySelectorAll("strong")].filter((s) => s.textContent?.startsWith("Vorn")).map((s) => s.textContent)).toEqual(["Vorn: S Broker."]);
    const t = (merkmale.textContent ?? "").replace(/ /g, " ");
    expect(t).toContain(ZINS_RIBA);
    expect(t).toContain("Smartbroker+: Zinsen gibt es nur auf dem Zinskonto, das du eigens eröffnen müsstest. Eröffne es nicht.");
    expect(t).toContain("S Broker: Dein Guthaben auf dem Verrechnungskonto hat 0 % Zinsen. Zinsen gibt es nur auf dem Tagesgeldkonto KontoPlus: Zahl dort nichts ein.");
    expect(t).toContain("S Broker: 11 der 12 Halal ETFs und Fonds, nur der Invesco MSCI ACWI Islamic fehlt.");
    expect(t).toContain("Smartbroker+: 8 der 12. Es fehlen die vier Halal ETFs von HSBC.");
    expect(t).toMatch(/Trade Republic: 6, darunter der iShares MSCI World Islamic\. Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund/);
    expect(t).toContain("Smartbroker+ hat 2 Halal ETFs und Fonds mehr als Trade Republic.");
    expect(t).toContain("Den iShares USD Sukuk bekommst du bei allen drei.");
    expect(t).toContain("S Broker: 2 von 3.");
    expect(t).toContain("Smartbroker+: alle 3.");
    expect(t).toContain("Trade Republic: nur der iShares USD Sukuk.");
    expect(t).toContain("Alle drei führen die 7 Gold- und Silberprodukte aus unserem Vergleich, du kaufst sie im selben Depot wie deinen ETF.");
    // SEO118 Runde 14 (Elias SEO118-07: „S Broker als allererstes … Trade Republic in der Mitte“): Listen in der Reihenfolge der Tabelle.
    expect(t).toContain("S Broker: startet mit 5 € und läuft jeden Monat, alle 2 Monate, jedes Quartal, jedes Halbjahr oder einmal im Jahr.");
    expect(t).toContain("Trade Republic: startet mit 1 € und läuft jede Woche, alle 2 Wochen, jeden Monat oder jedes Quartal.");
    expect(t).toContain("Smartbroker+: startet auch mit 1 € und läuft wie S Broker jeden Monat, alle 2 Monate, jedes Quartal, jedes Halbjahr oder einmal im Jahr.");
    expect(t.indexOf("S Broker: startet")).toBeLessThan(t.indexOf("Trade Republic: startet"));
    expect(t.indexOf("Trade Republic: startet")).toBeLessThan(t.indexOf("Smartbroker+: startet"));
    expect(t.indexOf("S Broker: 2 von 3.")).toBeLessThan(t.indexOf("Trade Republic: nur der iShares USD Sukuk."));
    expect(t.indexOf("Trade Republic: nur der iShares USD Sukuk.")).toBeLessThan(t.indexOf("Smartbroker+: alle 3."));
    expect(t).toContain("Jede Woche einen kleinen Betrag in deinen Halal ETF zu legen, geht nur bei Trade Republic.");
    expect(merkmale.textContent).not.toMatch(/Wertpapierkredit|Optionen, Futures/);
    const halalFrage = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Worauf achte ich als Muslim bei diesen drei Depots?")!;
    expect(halalFrage.nextElementSibling!.textContent).toContain(KREDIT_MARGIN);
    expect(halalFrage.nextElementSibling!.textContent).toContain(DERIVATE);
    expect(c.textContent).not.toMatch(/What real users|Nutzerstimmen|Das sagen Nutzer/);
  });

  it("Was kosten die drei: Tabelle aus den Daten, Abstand der Order gerechnet, Smartbroker+ mit der Grenze „von 500 € an“", () => {
    const c = zeige();
    const preise = c.querySelector("#preise")!.closest("section")!;
    expect(preise.querySelectorAll("table").length).toBe(1);
    expect([...preise.querySelectorAll("tbody th")].map((th) => th.textContent)).toEqual(["Depot im Jahr", "ETF-Sparplan", "Order", "Zehn Orders unter 500 € im Jahr"]);
    const zeile = (n: number) => [...preise.querySelectorAll(`tbody tr:nth-child(${n}) td`)].map((td) => (td.textContent ?? "").replace(/\u00a0/g, " "));
    expect(zeile(1)).toEqual(["0 €", "0 €", "0 €"]);
    expect(zeile(3)).toEqual(["0,95 €", "1 €", "1 €, ab 500 €: 0 €"]);
    expect(zeile(4)).toEqual(["9,50 €", "10 €", "10 €"]);
    const t = (preise.textContent ?? "").replace(/ /g, " ");
    expect(t).toContain("Depot und ETF-Sparplan kosten bei allen drei 0 €. Unterschiede gibt es nur bei der einzelnen Order.");
    expect(t).toContain("Bei S Broker kostet eine Order 0,95 €. Das sind 5 Cent weniger als bei Trade Republic und, solange die Order unter 500 € liegt, 5 Cent weniger als bei Smartbroker+.");
    expect(t).toContain("Bei Smartbroker+ kostet eine Order unter 500 € 1 €, von 500 € an nichts.");
    expect(t).toContain("Trade Republic vs Smartbroker+ ist bei kleinen Orders ein Unentschieden, beide nehmen 1 €.");
    // kein „ab 500 €“ im Fließtext (Tor S-KLEINGEDRUCKT): die Grenze steht als „von 500 € an“, „ab“ nur in der Tabellenzelle
    expect([...preise.querySelectorAll("p")].map((p) => p.textContent).join(" ")).not.toMatch(/\bab \d/);
  });

  it("Welches Depot passt zu dir? und Fazit: in der Reihenfolge der Plätze, S Broker zuerst, kein Satz über Smartbroker+ ohne Wert aus den Daten", () => {
    const c = zeige();
    const passt = c.querySelector("#was-passt")!.closest("section")!;
    expect([...passt.querySelectorAll("p > strong")].map((s) => s.textContent)).toEqual([
      "Du willst die komplette Halal-Auswahl:",
      "Dir reichen 8 Halal ETFs und du kaufst auch größere Orders:",
      "Du hast die App von Trade Republic schon:",
    ]);
    expect(passt.querySelectorAll("ul").length).toBe(3);
    const t = (passt.textContent ?? "").replace(/ /g, " ");
    expect(t).toContain("Dann nimm S Broker, bei uns Platz 1 von 69. Du kaufst dort 11 von 12 Halal ETFs und Fonds, auch die vier Halal ETFs von HSBC, und eine Order kostet 0,95 €.");
    expect(t).toContain(
      `Dann nimm Smartbroker+, bei uns Platz ${rang(SM)} von 69. Du kaufst dort 8 von 12 Halal ETFs und Fonds, alle 3 islamischen Anleihen (Sukuk), Gold und Silber, und Orders von 500 € an kosten nichts.`,
    );
    expect(c.querySelector('p[data-vorlage="aufruf-satz"]')).toBeNull();
    const fazit = c.querySelector("#fazit")!.closest("section")!;
    expect(c.querySelector("#fazit")!.textContent).toBe("Mein Fazit");
    const absaetze = [...fazit.querySelectorAll(":scope > div:first-of-type p")].map((p) => (p.textContent ?? "").replace(/ /g, " "));
    expect(absaetze[0]).toBe("S Broker liegt in unserem Vergleich auf Platz 1 von 69 Depots: Du kaufst dort 11 von 12 Halal ETFs und Fonds und zahlst 0,95 € je Order.");
    expect(absaetze[1]).toBe(`Smartbroker oder Trade Republic? Smartbroker+ liegt bei uns auf Platz ${rang(SM)} von 69 und hat 8 von 12 Halal ETFs, Trade Republic liegt auf Platz ${rang(TR)} mit 6.`);
    expect(absaetze[2]).toBe("Trade Republic passt nur, wenn du die App schon hast und dir die 6 Halal ETFs reichen.");
    expect(fazit.querySelector("a[href='/vergleich/depot']")!.textContent).toBe(ANKER_DEPOT);
    expect(fazit.textContent).not.toMatch(/nachgesehen|nach denselben Punkten/);
  });

  it("Partnerlinks: S Broker und Smartbroker+ im Text mit Sternchen, an den Knöpfen ohne, alle rel sponsored; Trade Republic ohne Link; ein Hinweis über den Fragen", () => {
    const c = zeige();
    const partner = [...c.querySelectorAll('a[rel~="sponsored"]')];
    const hrefs = partner.map((a) => a.getAttribute("href"));
    expect(hrefs).toContain(daten(SB).link);
    expect(hrefs).toContain(daten(SM).link);
    expect(hrefs).toContain("/out/smartbroker");
    expect(partner.some((a) => /traderepublic/i.test(a.getAttribute("href") ?? ""))).toBe(false);
    for (const a of partner) {
      expect(a.getAttribute("rel")).toBe("sponsored nofollow");
      if (a.closest("aside")) expect(a.textContent).not.toContain("*");
      else expect(a.textContent).toMatch(/\*$/);
    }
    expect(c.querySelector('a[href="/vergleich/depot"]')?.textContent).not.toBe("Trade Republic");
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].textContent!.replace(/\s+/g, " ").trim()).toBe(
      "* Links mit Sternchen und Knöpfe, die direkt zu einem Anbieter führen, sind Partnerlinks. Eröffnest du darüber ein Konto oder Depot, bekomme ich eine Provision, für dich ohne Mehrkosten.",
    );
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
    expect(c.textContent).not.toMatch(/Werbung/);
    // Vor dem ersten Link nach /out/ steht kein Link auf einen anderen Beitrag (Tor S-LINKS-OBEN), und die Money Page ist verlinkt
    const alle = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    const ersterOut = alle.findIndex((h) => h.startsWith("/out/"));
    expect(alle.slice(0, ersterOut).some((h) => /^\/(blog\/|vorlagen(?!\/broker-vergleich$)|freebies|guides)/.test(h))).toBe(false);
    expect(alle).toContain("/vergleich/depot");
  });

  it("Textlinks einheitlich, Tabelle am Handy ohne breites Wort, keine Rangbehauptung für Scalable, nichts Persönliches", () => {
    const c = zeige();
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] p:not([data-vorlage="aufruf-satz"]) a, [data-vorlage="fragen-offen"] a')) {
      expect(a.className).toMatch(/text-foreground/);
      expect(a.className).toMatch(/underline/);
    }
    const t = c.textContent ?? "";
    expect(t).not.toMatch(/Scalable/);
    expect(t).not.toMatch(/Meine drei Empfehlungen|die für Muslime vorn liegen/);
    expect(t).not.toMatch(/Trade Republic ist besser|Smartbroker\+ ist besser/);
    expect(t).not.toMatch(/Polster|der beste ETF|Prophet/);
  });

  it("jeder Absatz und jeder Listenpunkt im Text hat höchstens 240 Zeichen (höchstens sechs Zeilen am Handy)", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang).toEqual([]);
  });

  it("kein Gedankenstrich im Seitentext", () => {
    const c = zeige();
    expect(c.textContent ?? "").not.toMatch(/[–—]/);
  });

  it("die Fragen stehen offen, jede Antwort in ein bis drei Absätzen, die Wörter der Karte stehen in den Überschriften, das Schema trägt den reinen Text", () => {
    const c = zeige();
    const fragen = c.querySelector('[data-vorlage="fragen-offen"]')!;
    expect(fragen.querySelector("details, [aria-expanded], button")).toBeNull();
    const h3 = [...fragen.querySelectorAll("h3")].map((h) => h.textContent);
    expect(h3).toEqual([
      "Was ist besser, S Broker oder Trade Republic?",
      "Smartbroker vs Trade Republic: Was ist für Anfänger besser?",
      "Smartbroker plus vs Trade Republic: Welche Halal ETFs gibt es?",
      "S Broker Zinsen und Smartbroker plus Zinsen: Was lasse ich aus?",
      "Wie schalte ich bei Trade Republic die Zinsen ab?",
      "Worauf achte ich als Muslim bei diesen drei Depots?",
      "Trade Republic vs S Broker: Kann ich das Depot wechseln?",
    ]);
    const norm = (s: string) => s.toLowerCase().replace(/[^\wäöü]+/g, " ").trim();
    const faqNorm = h3.map((h) => norm(h!));
    for (const wort of ["smartbroker vs trade republic", "trade republic vs s broker", "smartbroker plus vs trade republic", "s broker oder trade republic", "was ist besser s broker oder trade republic", "s broker zinsen", "smartbroker plus zinsen"]) {
      expect(faqNorm.some((f) => f.includes(wort)), wort).toBe(true);
    }
    // Wörter der Karte mit Platz „text“ stehen im Fließtext
    const alles = norm(c.textContent ?? "");
    for (const wort of ["trade republic vs smartbroker", "smartbroker oder trade republic"]) expect(alles, wort).toContain(wort);
    for (const h of fragen.querySelectorAll("h3")) {
      const n = h.nextElementSibling!.querySelectorAll("p").length;
      expect(n).toBe(/Worauf achte ich|Welche Halal ETFs gibt es/.test(h.textContent ?? "") ? 3 : /die Zinsen ab/.test(h.textContent ?? "") ? 1 : 2);
    }
    expect(fragen.querySelector('a[href="/blog/halal-etf"]')?.textContent).toBe(beitragName("/blog/halal-etf"));
    const antwort = (frage: string) => (h3.indexOf(frage), [...fragen.querySelectorAll("h3")].find((h) => h.textContent === frage)!.nextElementSibling!.textContent ?? "").replace(/ /g, " ");
    expect(antwort("Was ist besser, S Broker oder Trade Republic?")).toContain(`Eine Order kostet bei S Broker 0,95 €, bei Trade Republic 1 €. Smartbroker+ liegt in unserem Vergleich dazwischen, auf Platz ${rang(SM)}.`);
    expect(antwort("Smartbroker vs Trade Republic: Was ist für Anfänger besser?")).toContain("Der ETF-Sparplan kostet bei beiden 0 € und startet mit 1 €.");
    expect(antwort("Smartbroker vs Trade Republic: Was ist für Anfänger besser?")).toContain("8 von 12 Halal ETFs bei Smartbroker+, 6 bei Trade Republic");
    expect(antwort("Smartbroker plus vs Trade Republic: Welche Halal ETFs gibt es?")).toContain("Bei Smartbroker+ kaufst du 8 der 12 Halal ETFs und Fonds aus unserem Vergleich, dazu alle 3 islamischen Anleihen (Sukuk). Es fehlen die vier Halal ETFs von HSBC.");
    expect(antwort("S Broker Zinsen und Smartbroker plus Zinsen: Was lasse ich aus?")).toContain("Smartbroker+: Zinsen gibt es nur auf dem Zinskonto");
    const faq = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((sk) => {
        const j = JSON.parse(sk.textContent ?? "[]");
        return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
      })
      .find((k) => k["@type"] === "FAQPage");
    expect(faq.mainEntity.length).toBe(h3.length);
    const text = faq.mainEntity.map((q: { acceptedAnswer: { text: string } }) => q.acceptedAnswer.text).join(" ");
    expect(text).toContain(`steht unter ${beitragName("/blog/halal-etf")}.`);
    expect(text).not.toMatch(/[<>]|object Object/);
  });

  it("Schema: genau ein @graph mit BlogPosting, headline gleich H1, Adresse und Bild nach dem Muster", () => {
    zeige();
    const skripte = [...document.head.querySelectorAll('script[type="application/ld+json"]')];
    expect(skripte.length).toBe(1);
    const j = JSON.parse(skripte[0].textContent ?? "[]");
    const graph = (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    const post = graph.find((k: { "@type": string }) => k["@type"] === "BlogPosting");
    expect(post.headline).toBe(H1_TITEL);
    expect(post.url).toBe("https://finanzmuslim.com/blog/s-broker-vs-trade-republic");
    expect(post.dateModified).toMatch(/^2026-12-09/);
  });

  it("geschützte Leerzeichen: „8 von 12“, „Platz N“ und „500 €“ in den schmalen Zellen brechen nie mitten in der Angabe", () => {
    const c = zeige(true);
    const abschnitt = c.querySelector("#ueberblick")!.closest("section")!;
    const fuer = abschnitt.querySelectorAll("tbody tr:nth-child(2) td")[2].textContent ?? "";
    expect(fuer).toContain("8\u00a0von\u00a012");
    expect(fuer).toContain(`Platz\u00a0${rang(SM)}`);
    expect(abschnitt.querySelectorAll("tbody tr:nth-child(5) td")[2].textContent).toBe("1\u00a0€, ab\u00a0500\u00a0€: 0\u00a0€");
  });
});
