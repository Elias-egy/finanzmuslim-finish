import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { existsSync } from "fs";
import path from "path";
import TradeRepublicAlternative, { DATEN_AUSSAGEN, DEPOTS, MAX_LISTE, META, TITEL, TITLE_TAG } from "./TradeRepublicAlternative";
import { DEPOT_HALAL_SATZ, anzahl, depotAnzahl, depotOhneZinsen, depotReihe, tradeRepublic } from "@/data/depotRatgeber";
import { zinsHinweis } from "@/data/zinsHinweise";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { topDrei } from "@/components/blog/bausteine2";
import { ohneKarte } from "./musterPruefung";
import type { RohAnbieter } from "@/data/vergleichHelfer";

/** Liegt das Foto wirklich im Ordner public? (D11: ein Foto greift nur, wenn die Datei da ist.) */
const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));
const nbsp = (s: string | null) => (s ?? "").replace(/\u00a0/g, " ");

const ANKER_DEPOT = "Die besten Halal-Depots im Vergleich";
const tr = tradeRepublic as RohAnbieter;
const TR_PLATZ = depotReihe.findIndex((a) => a.id === tr.id) + 1;

/**
 * SEO103-8: /blog/trade-republic-alternative nach dem Muster der Bestenlisten (Elias SEO102-15: „kein Mix“), Aufbau nach der Themenliste E2. Die Liste sind die vordersten Depots des
 * Depot-Vergleichs vor Trade Republic, ohne Trade Republic, in dessen Reihenfolge; jede Zahl kommt aus den Daten.
 */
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

  const NAMEN = DEPOTS.map((d) => d.name);
  const text = (c: Element) => ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);

  it("Liste: die vordersten Depots des Vergleichs vor Trade Republic, ohne Trade Republic, in dessen Reihenfolge", () => {
    expect(TR_PLATZ).toBeGreaterThan(MAX_LISTE);
    expect(DEPOTS.length).toBe(MAX_LISTE);
    expect(DEPOTS.map((a) => a.id)).toEqual(depotReihe.slice(0, MAX_LISTE).map((a) => a.id));
    expect(DEPOTS.some((a) => a.id === tr.id)).toBe(false);
    // Stand 03.12.2026: S Broker, Smartbroker+, flatex, Traders Place, Trading 212, Scalable Capital
    expect(NAMEN).toEqual(["S Broker", "Smartbroker+", "flatex", "Traders Place", "Trading 212", "Scalable Capital"]);
  });

  it("A1, B1: Pfad „Blog / Titel“, Rubrik „Depot“, ein H1, Hauptwort vorn, Jahr, kein „getestet“, Title-Tag unter 60 Zeichen, Meta 150 bis 160", () => {
    const c = zeige();
    // SEO103 Nacht Schritt 2 (titel-korrektur.tsv, Karte E2): „verglichen und gerankt“ statt „getestet und gerankt“ (Frage F1 an Elias); Title-Tag kürzer
    expect(TITEL).toBe(`${DEPOTS.length} beste Trade Republic Alternativen für Muslime, die ich in 2026 verglichen und gerankt habe`);
    expect(TITLE_TAG).toBe(`Trade Republic Alternative 2026: ${DEPOTS.length} beste Depots für Muslime`);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITEL).not.toMatch(/getestet|Beleg|eingeordnet|im Vergleich|im Überblick/i);
    expect(META).not.toMatch(/getestet|Beleg|eingeordnet/i);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(META).toContain(`${DEPOTS.length} Depots`);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    const pfad = c.querySelector('nav[aria-label="Brotkrumen"]')!;
    expect(pfad.querySelector('a[href="/blog"]')!.textContent).toBe("Blog");
    // SEO103-04: Rubrik über dem Titel wie „Website Creation“ bei Base44, eckig, im Pfad als zweite Stufe
    expect(pfad.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="rubrik"]')!.textContent).toBe("Depot");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 25\.11\.2026.*Aktualisiert 04\.12\.2026/);
    // SEO104 (Elias SEO103-04/-05/-06): Alternativen-Bild, EIN Querformat-Bild aus einer Datei (Trade Republic groß, darunter Alternativen und die Logos der vordersten Depots), keine Zahl; Teilen-Bild dasselbe
    const kopf = c.querySelector('[data-vorlage="beitragskopf"]')!;
    expect(kopf.querySelector('[data-vorlage="titelbild-zahl"]')).toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-logos"]')).toBeNull();
    expect(kopf.querySelector('[data-vorlage="titelbild-startseiten"]')).toBeNull();
    const bild = kopf.querySelector('[data-vorlage="titelbild-foto"]')!;
    expect(bild.getAttribute("src")).toBe("/bilder/blog/trade-republic-alternative/titelbild.jpg");
    expect(bild.getAttribute("alt")).toMatch(/^Trade Republic groß, darunter Alternativen/);
    expect(bild.closest('[data-vorlage="titelbild-rahmen"]')!.className).toContain("px-5");
    // die Logos im Bild sind die vordersten Depots dieser Liste (gebaut am 05.12.2026)
    expect(DEPOTS.slice(0, 4).map((d) => d.name)).toEqual(["S Broker", "Smartbroker+", "flatex", "Traders Place"]);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/trade-republic-alternative/titelbild.jpg");
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Reihenfolge: Liste, Tabelle, Kurzliste, Einträge und Inhaltsverzeichnis stehen gleich geordnet, 01 ist die Nr. 1 der Liste, Platz im Vergleich aus depotReihe", () => {
    const c = zeige();
    expect([...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent)).toEqual(NAMEN);
    expect([...c.querySelectorAll("table tbody tr")].map((r) => r.querySelector("th, td")!.textContent)).toEqual(NAMEN);
    expect([...c.querySelectorAll("article h3")].map((h) => h.textContent)).toEqual(NAMEN.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    expect([...c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li a')].map((a) => a.textContent)).toEqual(NAMEN.map((n) => `${n}:`));
    DEPOTS.forEach((a, i) => {
      const platz = depotReihe.findIndex((x) => x.id === a.id) + 1;
      expect(platz).toBe(i + 1);
      const artikel = [...c.querySelectorAll("article")][i];
      expect(nbsp(artikel.textContent)).toContain(`liegt in unserem Vergleich auf Platz ${platz} von ${depotAnzahl}.`);
      const e = anzahl(a, "halalEtfsFonds")!;
      expect(nbsp(artikel.textContent)).toContain(`Dort kaufst du ${e.x === e.y ? `alle ${e.y}` : `${e.x} der ${e.y}`} Halal ETFs und Fonds, bei Trade Republic ${anzahl(tr, "halalEtfsFonds")!.x}.`);
      expect(nbsp(c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li')[i].textContent)).toContain(`Platz ${platz},`);
    });
    expect(c.textContent).not.toMatch(/\d\d\. Trade Republic/);
  });

  it("Einstieg und Blöcke: erste Zeile „Top 3 Depots“ mit Link zum Vergleich, kein Google-Kasten, drei Blöcke (Top 3, Selbsttest, Nr. 1) in der Muster-Ordnung, ein Satz-Aufruf in der Mitte, danach kein Aufruf bis zum Schluss", () => {
    const c = zeige();
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    const erste = c.querySelector('[data-vorlage="beitragstext"] p')!;
    expect(erste.querySelector("strong")!.textContent).toBe("Willst du gleich die Top 3 Depots für Muslime sehen? Zu den Top 3 →");
    expect(erste.querySelector('a[href="/vergleich/depot"]')!.textContent).toBe("Zu den Top 3 →");
    const bloecke = [...c.querySelectorAll('[data-vorlage="beitragstext"] [data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    // Block 1: Top 3 des Depot-Vergleichs, Titel mit Zahl aus den Daten
    expect(bloecke[0].textContent).toContain(`Meine Top 3 Halal-Depots aus ${depotAnzahl}`);
    expect(bloecke[0].querySelector('a[href="/vergleich/depot"]')!.textContent).toBe("Zu meiner Top 3");
    const logos1 = [...bloecke[0].querySelectorAll("ol [title], ol img")].map((x) => x.getAttribute("title") ?? x.getAttribute("alt") ?? "").join(" | ");
    for (const t of topDrei()) expect(logos1).toContain(t.anbieter.name);
    // Block 2: Selbsttest
    const test = bloecke[1].querySelector('a[href="/check?art=depot"]')!;
    expect(bloecke[1].textContent).toContain(selbsttestTitel("depot", depotAnzahl));
    expect(test.textContent).toBe(SELBSTTEST_TEXT);
    for (const k of ["bg-spark", "text-spark-foreground", "rounded-full"]) expect(test.className).toContain(k);
    expect(bloecke[1].textContent).not.toContain("60 Sekunden");
    // Block 3: die Nr. 1 des Vergleichs mit Platz und Zahl aus den Daten, Partnerlink, ein Logo
    const nr1 = topDrei()[0];
    expect(nr1.anbieter.link).toBeTruthy();
    expect(bloecke[2].textContent).toContain(`Platz ${nr1.platz} von ${depotAnzahl} Depots: ${nr1.anbieter.name}`);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(nr1.anbieter.link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    expect(bloecke[2].querySelectorAll("[data-ein-logo]").length).toBe(1);
    // Ordnung
    expect(c.querySelectorAll('a[href*="google.com/preferences/source"]').length).toBe(0);
    expect(c.querySelector('[data-vorlage="google-quelle"]')).toBeNull();
    expect(folgt(erste, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector("#warum-leute-von-trade-republic-wechseln")!)).toBe(true);
    expect(folgt(c.querySelector("#kurz-gesagt")!.closest("section")!, bloecke[1])).toBe(true);
    expect(folgt(bloecke[1], c.querySelector("#die-besten-alternativen")!)).toBe(true);
    expect(folgt(c.querySelectorAll("article")[N - 1], bloecke[2])).toBe(true);
    // ein Satz-Aufruf in der Mitte der Liste, sonst keiner; nach Block 3 bis zum Schluss kein Aufruf
    const saetze = [...c.querySelectorAll('[data-vorlage="beitragstext"] p[data-vorlage="aufruf-satz"]')];
    expect(saetze.length).toBe(1);
    expect(saetze[0].textContent).toBe(`Willst du alle ${depotAnzahl} Depots nebeneinander sehen? ${ANKER_DEPOT} →`);
    expect(saetze[0].querySelector("a")!.getAttribute("href")).toBe("/vergleich/depot");
    expect(folgt(c.querySelectorAll("article")[2], saetze[0])).toBe(true);
    expect(folgt(saetze[0], c.querySelectorAll("article")[3])).toBe(true);
    const nachBlock3 = [...c.querySelectorAll('[data-vorlage="beitragstext"] aside, [data-vorlage="beitragstext"] [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x));
    expect(nachBlock3).toEqual([]);
    // keine Knöpfe unter den Einträgen
    for (const a of c.querySelectorAll("article")) expect(a.querySelector("aside, button")).toBeNull();
    // der Hinweis zu Partnerlinks steht einmal, direkt über den Fragen
    const hinweise = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweise.length).toBe(1);
    expect(hinweise[0].nextElementSibling!.contains(c.querySelector("#haeufige-fragen"))).toBe(true);
    expect(c.textContent).not.toMatch(/Werbung/);
  });
  const N = DEPOTS.length;

  it("Karte rechts und Schluss führen mit kurzem Knopf zur Nr. 1 (Partnerlink aus den Daten), ohne Ziffer und ohne „Unsere Nr. 1“", () => {
    const c = zeige();
    const nr1 = topDrei()[0].anbieter;
    const rechtsAlle = c.querySelectorAll('[data-vorlage="aufruf-rechts"]');
    expect(rechtsAlle.length).toBe(1);
    const karte = rechtsAlle[0];
    const schluss = c.querySelector('[data-vorlage="schluss-aufruf"]')!;
    expect(karte.className).toContain("sticky");
    expect(karte.getAttribute("aria-label")).toBe(schluss.querySelector("p")!.textContent);
    expect(schluss.className).toContain("md:min-h-[690px]");
    for (const k of [karte.querySelector("a")!, schluss.querySelector("a")!]) {
      expect(k.getAttribute("href")).toBe(nr1.link);
      expect(k.getAttribute("rel")).toBe("sponsored nofollow");
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("aria-label")).toBe(`Ich möchte starten bei ${nr1.name}`);
    }
    expect(schluss.textContent).not.toMatch(/Unsere Nr\.|Das beste Depot|Platz \d+ von/);
    expect(schluss.querySelectorAll("ol, ol li, b, [data-platz]").length).toBe(0);
    expect(c.querySelectorAll('[data-vorlage="aufruf-block"] [data-platz], [data-vorlage="aufruf-rechts"] [data-platz], [data-vorlage="schluss-aufruf"] [data-platz]').length).toBe(0);
    // der Schluss zeigt die Seite der Nr. 1, wenn die Datei da ist, sonst nur das Logo
    const bild = schluss.querySelector("img[data-schluss-bild]");
    expect(bild !== null).toBe(nr1.id === "s-broker-direkt-depot" && dateiDa("/blog/versus/s-broker-startseite.jpg"));
    // keine Knöpfe mit Sternchen
    for (const k of c.querySelectorAll("aside a")) expect(k.textContent).not.toContain("*");
    // die Titel der Aufrufe sind keine Überschriften des Beitrags
    const ueberschriften = new Set([...c.querySelectorAll("h1, h2, h3, h4")].map((h) => (h.textContent ?? "").trim()));
    for (const t of [...[...c.querySelectorAll('[data-vorlage="aufruf-block"], [data-vorlage="aufruf-rechts"]')].map((b) => (b.getAttribute("aria-label") ?? "").trim()), (schluss.querySelector("p")!.textContent ?? "").trim()]) {
      expect(ueberschriften.has(t), t).toBe(false);
    }
  });

  it("Abschnitte: H2 in der Ordnung der Themenliste E2 und der Muster, Fragen offen, kein Autorkasten, kein „Das Wichtigste“-Kasten", () => {
    const c = zeige();
    expect([...c.querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Warum Leute von Trade Republic wechseln",
      "So haben wir verglichen",
      `Die ${N} Trade Republic Alternativen auf einen Blick`,
      `Die ${N} besten Alternativen zu Trade Republic`,
      "Weitere Depots vor Trade Republic",
      "Welche Trade Republic Alternative passt zu dir?",
      "Was ist besser als Trade Republic?",
      "Häufige Fragen zur Trade Republic Alternative",
    ]);
    expect(c.querySelector("#das-wichtigste")).toBeNull();
    expect(c.querySelector('[data-vorlage="autor-kasten"], [data-vorlage="autorkasten"]')).toBeNull();
    expect(c.querySelectorAll('[data-vorlage="fragen-offen"] h3').length).toBe(6);
    expect(c.querySelector("details")).toBeNull();
    expect([...c.querySelectorAll("h3")].filter((h) => !h.closest("article")).map((h) => h.textContent)).toEqual([
      "Trade Republic Zinsen deaktivieren: so geht es",
      "Vergleichstabelle",
      "Worauf es ankommt",
      "Apps wie Trade Republic",
      "So wechselst du von Trade Republic",
      ...[...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent),
    ]);
    // E2: die Vergleichstabelle (R7: Namen fett und dunkel)
    expect(c.querySelector("table")!.closest('[data-vorlage="ruhige-tabelle"]')!.parentElement!.className).toContain("[&_tbody_th]:font-extrabold");
  });

  it("Warum Leute wechseln: nur Werte aus den Daten zu Trade Republic, der geprüfte Zinssatz wörtlich, Platz im Vergleich, Foto der Startseite", () => {
    const c = zeige();
    const t = text(c);
    const abschnitt = nbsp(c.querySelector("#warum-leute-von-trade-republic-wechseln")!.closest("section")!.textContent);
    const e = anzahl(tr, "halalEtfsFonds")!;
    const s = anzahl(tr, "halalSukuk")!;
    expect(abschnitt).toContain(`Trade Republic liegt in unserem Vergleich auf Platz ${TR_PLATZ} von ${depotAnzahl}.`);
    expect(abschnitt).toContain(`Bei Trade Republic kaufst du ${e.x} der ${e.y} Halal ETFs und Fonds aus unserem Vergleich.`);
    expect(abschnitt).toContain("Es fehlen die vier Halal ETFs von HSBC, Comgest Growth Europe und der Franklin Shariah Technology Fund.");
    expect(abschnitt).toContain(`Trade Republic hat ${s.x} der ${s.y}.`);
    // wörtlich aus der alten Seite (Halal-Prüfer SEO82), Quelle: die Daten
    expect(zinsHinweis("depot", tr)).toBe("Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.");
    expect(abschnitt).toContain("Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.");
    expect(abschnitt).toContain("Öffne in der App den Tab „Cash“, tippe auf die Kachel „Zinsen“, dann auf „Verwalten“ und „Deaktivieren“.");
    expect(t).toContain("Trade Republic kannst du ohne Zinsen nutzen, wenn die Zinsfunktion in der App aus ist. Der Haken ist die Auswahl.");
    // kein Urteil über Trade Republic, nichts von Hand ohne Daten
    expect(abschnitt).not.toMatch(/haram|schlecht|nicht halal|verboten/i);
    // das Foto der Startseite von Trade Republic, wenn die Datei da ist
    const bild = c.querySelector("#warum-leute-von-trade-republic-wechseln")!.closest("section")!.querySelector("img");
    expect(bild !== null).toBe(dateiDa("/blog/versus/trade-republic-startseite.jpg"));
  });

  it("B14, D11: je Eintrag ein Foto nur, wenn die Datei da ist, ohne Unterzeile, mit Alt-Text; Reihenfolge der Dateien wie die der Liste", () => {
    const c = zeige();
    const erwartet: Record<string, string> = {
      "S Broker": "/blog/versus/s-broker-startseite.jpg",
      "Smartbroker+": "/blog/versus/smartbroker-plus-startseite.jpg",
      flatex: "/blog/depot/flatex-startseite.jpg",
      "Traders Place": "/blog/depot/traders-place-startseite.jpg",
      "Trading 212": "/blog/depot/trading-212-startseite.jpg",
      "Scalable Capital": "/blog/versus/scalable-capital-startseite.jpg",
    };
    const artikel = [...c.querySelectorAll("article")];
    NAMEN.forEach((n, i) => {
      const img = artikel[i].querySelector("img");
      expect(img !== null, n).toBe(dateiDa(erwartet[n]));
      if (img) expect(img.getAttribute("src")).toBe(erwartet[n]);
    });
    expect(c.querySelectorAll("article figcaption").length).toBe(0);
    for (const img of c.querySelectorAll("figure img")) {
      expect(img.getAttribute("alt")!.length).toBeGreaterThan(20);
      expect(img.className).toContain("rounded-[16px]");
    }
  });

  it("B15: je Eintrag „Am besten für“, „Das Wichtigste“ mit drei Punkten, „Kosten“, höchstens zwei Absätze davor und kein eigenes Halal-Urteil", () => {
    const c = zeige();
    for (const a of c.querySelectorAll("article")) {
      const t = a.textContent ?? "";
      // flatex (financeAds, 30.11.2026): kein „am besten für“, nur das Merkmal ohne Wertung
      expect(t).toMatch(/flatex/.test(a.querySelector("h3")?.textContent ?? "") ? /Was Muslime an flatex mögen könnten:/ : /Am besten für:/);
      expect(t).not.toMatch(/Passt zu:/);
      expect(t).toMatch(/Kosten:/);
      expect(a.querySelectorAll("ul li").length).toBe(3);
      expect(t).not.toMatch(/haram|scharia|der beste/i);
    }
  });

  // financeAds, Mail 30.11.2026 (Vault data/vergleiche-ausbau/vg17/flatex-compliance/LIESMICH.md), Prüfer SEO103-8 M1 bis M3
  it("flatex-Auflagen: keine Wertung, Pflicht-Fußnoten bei Depot 0 € und ETF-Sparplan 0 €, Risikohinweis in Textgröße am flatex-Link", () => {
    const c = zeige();
    const t = nbsp(c.textContent);
    const flatex = [...c.querySelectorAll("article")].find((a) => a.querySelector("h3")?.textContent?.includes("flatex"))!;
    const f = nbsp(flatex.textContent);
    expect(f).toContain("Kosten: Depot 0 € (exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs), ETF-Sparplan 0 € (zzgl. marktüblicher Spreads, Zuwendungen und Produktkosten), Order");
    expect(f).toContain("Was Muslime an flatex mögen könnten: alle 12 Halal ETFs und Fonds");
    expect(f).not.toMatch(/am besten für|Am besten für|der beste/);
    expect(t).not.toMatch(/am besten für (die volle|alle 12)/);
    expect(t).not.toMatch(/nimmt flatex/);
    // der Risikohinweis steht am Link zu flatex, im Absatz mit dem Link, ohne eigene kleine Schrift
    const link = flatex.querySelector('a[href="/out/flatex"]')!;
    expect(link.getAttribute("rel")).toBe("sponsored nofollow");
    const hinweis = link.closest("p")!.querySelector("[data-flatex-risiko]")!;
    expect(hinweis.textContent).toBe("Investieren birgt Verlustrisiken.");
    expect(hinweis.className).not.toMatch(/text-\[\d+px\]|text-xs|text-sm/);
    // kein anderer Eintrag trägt den flatex-Hinweis
    expect(c.querySelectorAll("[data-flatex-risiko]").length).toBe(1);
  });

  it("Zinsen und Kredit je Depot nur wie in den Daten (zinsHinweis, kreditSache), Partnerlinks aus den Daten, Trading 212 ohne Partnerlink führt zum Vergleich", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll("article")];
    DEPOTS.forEach((a, i) => {
      expect(nbsp(artikel[i].textContent)).toContain(zinsHinweis("depot", a)!);
      const name = artikel[i].querySelector("p a")!;
      if (a.link) {
        expect(name.getAttribute("href"), a.name).toBe(a.link);
        expect(name.getAttribute("rel")).toBe("sponsored nofollow");
        expect(name.textContent).toBe(`${a.name}*`);
      } else {
        expect(a.name).toBe("Trading 212");
        expect(name.getAttribute("href")).toBe("/vergleich/depot");
        expect(name.textContent).toBe(a.name);
      }
    });
    // flatex: der Kredit-Satz aus den Daten, einmal im Eintrag
    expect(nbsp(artikel[2].textContent)).toContain("flatex räumt dir mit dem Depot automatisch einen Kredit ein, Zinsen fallen nur an, wenn du ihn nutzt. Lehne ihn in Textform ab.");
    // Smartbroker+ führt nie direkt: Partnerlink /out/smartbroker
    expect(artikel[1].querySelector('p a[href="/out/smartbroker"]')).toBeTruthy();
  });

  it("Tabelle: fünf Spalten mit Name, am besten für, Halal ETFs und Fonds, Order und kleinster Sparrate, Zellen aus den Daten, wischbar, Trade Republic zum Vergleich in der Fußnote", () => {
    const c = zeige();
    const tabelle = c.querySelector("#vergleichstabelle")!.nextElementSibling!.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Name", "Merkmal", "Halal ETFs und Fonds", "Order¹", "Kleinste Sparrate"]);
    expect(tabelle.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => nbsp(td.textContent)));
    DEPOTS.forEach((a, i) => {
      const e = anzahl(a, "halalEtfsFonds")!;
      expect(zeilen[i][1], a.name).toBe(`${e.x} von ${e.y}`);
      expect(zeilen[i][3], a.name).toBe(`${/^([\d.,]+)\s?€/.exec(String(a.werte.sparrate))![1]} €`);
      // die Zeile „Am besten für“ steht wortgleich im Eintrag und in der Kurzliste; bei flatex steht stattdessen das Merkmal (financeAds)
      const flatex = a.id === "flatex-depot";
      expect(nbsp(c.querySelectorAll("article")[i].textContent)).toContain(`${flatex ? "Was Muslime an flatex mögen könnten:" : "Am besten für:"} ${zeilen[i][0]}`);
      expect(nbsp(c.querySelectorAll('ul[data-liste="kurz-ueberblick"] li')[i].textContent)).toContain(flatex ? `du kaufst ${zeilen[i][0]}` : `am besten für ${zeilen[i][0]}`);
    });
    expect(zeilen[0][2]).toBe("0,95 €");
    expect(zeilen[4][2]).toBe("0 €");
    const fuss = nbsp(tabelle.closest("figure")!.textContent);
    expect(fuss).toContain("¹ Preis einer einzelnen Order. Zum Vergleich Trade Republic: 6 von 12 Halal ETFs und Fonds, Order 1 €, kleinste Sparrate 1 €");
    expect(fuss).not.toContain("*");
  });

  it("Texte: kein Gedankenstrich, kein „getestet“, „Polster“, „der beste ETF“, kein Kleingedrucktes („sonst 5 €“, „ab 500 €“), kein Prüf-Jargon, nach „Prophet“ ﷺ", () => {
    const c = zeige();
    const t = text(c);
    expect(t).not.toMatch(/ [–—] /);
    expect(t).not.toMatch(/getestet|Polster|der beste (halal[- ]?)?etf|Beleg|eingeordnet/i);
    expect(t).not.toMatch(/sonst \d|\bab [\d.]+ ?€|geordnet nach/i);
    expect(t).not.toMatch(/\bProphet(en|s)?\b(?!\s*ﷺ)/);
    // keine Rendite als Grund einer Reihenfolge, keine Prozente an Anlagen
    expect(t).not.toMatch(/Rendite/);
    expect(document.title).not.toMatch(/getestet/);
  });

  it("O1: jeder Absatz und jeder Listenpunkt im Text hat höchstens 240 Zeichen (höchstens sechs Zeilen am Handy)", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of c.querySelectorAll('[data-vorlage="beitragstext"] p, [data-vorlage="beitragstext"] li')) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 50)}`);
    }
    expect(zuLang).toEqual([]);
  });

  it("keine Schablone: kein Absatz kommt in zwei Einträgen gleich vor", () => {
    const c = zeige();
    const artikel = [...c.querySelectorAll("article")];
    expect(artikel.length).toBe(DEPOTS.length);
    const absaetze = artikel.flatMap((a) => [...a.querySelectorAll("p")].map((p) => nbsp(p.textContent).trim()).filter((t) => !/^(Am besten für:|Das Wichtigste:|Kosten:)/.test(t)));
    expect(new Set(absaetze).size).toBe(absaetze.length);
  });

  it("Links: vor dem ersten Partnerlink (/out/) kein Link auf /blog/…, /vorlagen, /freebies, /guides; der Depot-Vergleich ist im Text verlinkt", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")!);
    const erste = hrefs.findIndex((h) => h.startsWith("/out/"));
    expect(erste).toBeGreaterThan(-1);
    expect(hrefs.slice(0, erste).filter((h) => /^\/(blog\/|wissen|vorlagen|freebies|gratis|guides)/.test(h))).toEqual([]);
    expect(c.querySelector('[data-vorlage="beitragstext"] a[href="/vergleich/depot"]')).toBeTruthy();
    for (const a of c.querySelectorAll('[data-vorlage="beitragstext"] a[href="/vergleich/depot"]')) {
      if (a.closest('[data-vorlage="aufruf-block"]')) continue;
      expect(["Zu den Top 3 →", ANKER_DEPOT, `${ANKER_DEPOT} →`, "Trading 212"]).toContain(a.textContent);
    }
    // Rückverlinkung auf die Paarseite: ein Link, im Eintrag von Scalable Capital
    expect(c.querySelectorAll('a[href="/blog/scalable-capital-vs-trade-republic"]').length).toBe(1);
    expect(c.querySelector('article#scalable-capital a[href="/blog/scalable-capital-vs-trade-republic"]')!.textContent).toBe("Scalable Capital vs Trade Republic");
  });

  it("Welche passt zu dir, Was ist besser: Aussagen aus den Daten (meiste Halal ETFs, kleinste Order, jede Woche, alle Sukuk, Kosten, Kredit, App)", () => {
    const c = zeige();
    const welche = nbsp(c.querySelector("#welche-alternative-passt")!.closest("section")!.textContent);
    expect(welche).toContain("Du willst möglichst viele Halal ETFs: flatex hat alle 12, S Broker 11 der 12.");
    expect(welche).toContain("Du willst die kleinste Order: Bei Trading 212 kostet sie 0 €, bei S Broker und Traders Place 0,95 €. Bei Trade Republic sind es 1 €.");
    expect(welche).toContain("Du willst jede Woche sparen: Das geht bei Traders Place und Trading 212, wie bei Trade Republic.");
    expect(welche).toContain("Du willst auch Sukuk: Alle 3 gibt es bei Smartbroker+, flatex und Scalable Capital.");
    const besser = nbsp(c.querySelector("#was-ist-besser-als-trade-republic")!.closest("section")!.textContent);
    expect(besser).toContain("Besser ist das Depot, in dem du kaufen kannst, was du suchst. Alle 12 Halal ETFs und Fonds gibt es bei flatex.");
    expect(besser).not.toContain("nimmt flatex");
    expect(besser).toContain("Bei der Trade Republic Konkurrenz kostet das Depot überall 0 €. Bei flatex gilt das exkl. Verwahrgebühr für Xetra-Gold, ADRs, GDRs.");
    expect(besser).toContain(`Ohne Zinsen nutzen kannst du ${depotOhneZinsen} der ${depotAnzahl} Depots aus unserem Vergleich.`);
    expect(besser).toContain("Der Kredit des Brokers: flatex räumt dir mit dem Depot automatisch einen Kredit ein");
    expect(besser).toContain("Alle sechs haben eine App. Bei iOS bekommen Trading 212 und Scalable Capital 4,6 von 5 Sternen, so viel wie Trade Republic.");
    expect(besser).toContain("Du musst nichts verkaufen. Eröffne das neue Depot und beantrage dort den Depotübertrag. Trade Republic darf für den Übertrag kein Entgelt verlangen, nur fremde Spesen.");
    expect(nbsp(c.querySelector("#weitere-depots-vor-trade-republic")!.closest("section")!.textContent)).toContain("BBBank (Platz 7), Consorsbank (Platz 8), tradegate.direct (Platz 9) und comdirect (Platz 10), alle vor Trade Republic.");
  });

  it("Fragen: die geprüften Sätze der alten Seite, Zahlen aus den Daten", () => {
    const c = zeige();
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen).toEqual([
      "Welche Alternative zu Trade Republic passt für Muslime?",
      "Ist Trade Republic kostenlos?",
      "Ist Trade Republic halal?",
      "Sind Trade Republic Zinsen haram?",
      "Zahlt eine Trade Republic Alternative Zinsen?",
      "Kann ich Trade Republic behalten und ein zweites Depot eröffnen?",
    ]);
    const antwort = (frage: string) => nbsp([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === frage)!.parentElement!.textContent);
    expect(antwort("Welche Alternative zu Trade Republic passt für Muslime?")).toContain(`Ohne Zinsen nutzen kannst du ${depotOhneZinsen} der ${depotAnzahl} Depots aus unserem Vergleich.`);
    expect(antwort("Welche Alternative zu Trade Republic passt für Muslime?")).toContain("Mehr Halal ETFs und Fonds als Trade Republic (6 von 12) führen alle sechs hier, 8 bis 12.");
    expect(antwort("Ist Trade Republic kostenlos?")).toContain("Fast. Das Depot und der ETF-Sparplan kosten 0 €, eine einzelne Order 1 €.");
    expect(antwort("Ist Trade Republic halal?")).toContain(DEPOT_HALAL_SATZ);
    expect(antwort("Sind Trade Republic Zinsen haram?")).toContain("Zinsen sind Riba, und Riba ist im Islam verboten. Trade Republic zahlt Zinsen auf dein Cash erst, wenn du die Zinsfunktion in der App einschaltest. Lass sie aus.");
    expect(antwort("Zahlt eine Trade Republic Alternative Zinsen?")).toContain("Bei S Broker, flatex, Traders Place und Scalable Capital hat dein Guthaben 0 % Zinsen. Bei Smartbroker+ und Trading 212 lässt du die Zinsen aus.");
    expect(antwort("Kann ich Trade Republic behalten und ein zweites Depot eröffnen?")).toContain("Trade Republic darf dafür kein Entgelt verlangen.");
  });

  it("Schema: ein BlogPosting mit headline gleich H1, ItemList in der Reihenfolge des Vergleichs, FAQPage mit sechs Fragen, BreadcrumbList „Blog“ und Titel", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (t: string) => knoten.find((k) => k["@type"] === t);
    expect(document.head.querySelectorAll('script[type="application/ld+json"]').length).toBe(1);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("BlogPosting").dateModified).toBe("2026-12-04T09:00:00+01:00");
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NAMEN);
    expect(typ("FAQPage").mainEntity.length).toBe(6);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
    expect(JSON.stringify(knoten)).not.toContain("Werbung");
  });

  it("Zahlen aus den Daten: die Zahl der Depots in Titel, Titelbild, Aufrufen und Sätzen ist die der Daten", () => {
    const c = zeige();
    expect(c.textContent).toContain(`aus ${depotAnzahl}`);
    expect(c.textContent).toContain(`Welches der ${depotAnzahl} Depots passt zu dir?`);
    expect(c.textContent).toContain(`alle ${depotAnzahl} Depots nebeneinander`);
    expect(ohneKarte(c)).not.toMatch(/\b(38|35|54) Depots/);
  });
});
