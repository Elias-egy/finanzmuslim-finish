import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import TradingForexCfd, { DATEN_AUSSAGEN, META, TITEL, TITLE_TAG } from "../wissen/TradingForexCfd";
import SindAktienHalal from "../wissen/SindAktienHalal";
import Maysir from "../wissen/Maysir";
import Gharar from "../wissen/Gharar";
import { topDrei } from "@/components/blog/bausteine2";
import { depotAnzahl } from "@/data/depotRatgeber";
import { weiterleitungen, festeRouten, bewusstDraussen } from "@/data/routen";
import { pruefeBilderUndLinks, pruefeText } from "./musterPruefung";
import { pruefeAufrufeSeo118, pruefeBrueckeDepot } from "./aufrufeSeo118";
import { pruefeAntwortZuerst } from "./wissenPruefung";

/**
 * SEO107 Nacht, Bau-Helfer W3 (L27): Erklärer „Ist Trading haram?“ im neuen Design, Art 3.4 nach 05-system.md.
 * SEO118 R10 Paket T (09.12.2026): Adresse /blog/ist-trading-haram (J7, D49), Platz 1 im Antwortsatz, erste Tabelle nach Kurz gesagt, neue Frage-H2
 * (Hebel, Futures, Optionen, Gold, Leerverkauf, Halal Trading), Nachbarn ohne Trading-Frage als Überschrift (D36).
 */
describe("/blog/ist-trading-haram", () => {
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
      <MemoryRouter initialEntries={["/blog/ist-trading-haram"]}>
        <TradingForexCfd />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort vorn in Title und H1, ein H1, Title unter 60, Meta 150 bis 160, Rubrik Depot", () => {
    const c = zeige();
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(TITEL.startsWith("Ist Trading haram?")).toBe(true);
    expect(TITLE_TAG.startsWith("Ist Trading haram?")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITEL).toMatch(/Daytrading/);
    expect(document.title).toBe(TITLE_TAG);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 05\.09\.2026.*Aktualisiert 09\.12\.2026/);
  });

  it("Antwort zuerst: erster Absatz mit Hauptwort, Name und Zahl, unter 300 Zeichen, ohne Link; Platz 1 aus den Daten schon im zweiten Satz", () => {
    const c = zeige();
    const p = c.querySelector("[data-antwort-zuerst]")!;
    const t = (p.textContent ?? "").replace(/ /g, " ");
    // SEO118-09: erst die Hook (Pain Point), dann die Antwort mit dem Hauptwort
    pruefeAntwortZuerst(c, { hauptwort: "Ist Trading haram", namen: [topDrei()[0].anbieter.name], moneyPage: "/vergleich/depot" });
    expect(c.querySelector('[data-vorlage="beitragstext"] p[data-hook]')!.nextElementSibling).toBe(p);
    expect(c.querySelector("p[data-hook]")!.textContent).toMatch(/^Viele Muslime wollen aus wenig Geld mehr machen und fragen sich, ob Trading dafür erlaubt ist\. Hier siehst du/);
    expect(t.startsWith("Ist Trading haram?")).toBe(true);
    expect(t.length).toBeLessThan(300);
    expect(t).toMatch(/\d/);
    expect(t).toContain(`Mein Platz 1 unter ${depotAnzahl} Depots ist ${topDrei()[0].anbieter.name}`);
    expect(p.querySelector("a")).toBeNull();
  });

  it("Umzug: neue Adresse in den Routen, alte Blog- und Wissen-Adresse leiten direkt aufs Ziel, keine Doppel-Weiterleitung", () => {
    const pfade = festeRouten.map((r) => r.pfad);
    expect(pfade).toContain("/blog/ist-trading-haram");
    expect(pfade).not.toContain("/blog/trading-forex-cfd");
    const ziel = (von: string) => weiterleitungen.filter((w) => w.von === von);
    for (const alt of ["/blog/trading-forex-cfd", "/wissen/trading-forex-cfd"]) {
      expect(ziel(alt).length, alt).toBe(1);
      expect(ziel(alt)[0].nach, alt).toBe("/blog/ist-trading-haram");
      expect(ziel(alt)[0].seo, alt).toBe(true);
    }
    expect(weiterleitungen.some((w) => w.von === "/blog/ist-trading-haram")).toBe(false);
    expect(bewusstDraussen.some((b) => b.pfad === "/blog/trading-forex-cfd")).toBe(true);
  });

  it("Kein Doppel (D36): Trading-, Forex-, CFD-, Futures-, Optionen-, Hebel- und Leerverkauf-Fragen mit „haram“ stehen als Überschrift nur hier", () => {
    const FRAGE = /(Trading|Forex|CFDs?|Futures|Optionen|Hebel|Leerverk)[^?]*haram\?$/i;
    for (const Seite of [SindAktienHalal, Maysir, Gharar]) {
      const c = render(
        <MemoryRouter>
          <Seite />
        </MemoryRouter>,
      ).container;
      const koepfe = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2, [data-vorlage="beitragstext"] h3, [data-vorlage="beitragstext"] button')].map((h) =>
        (h.textContent ?? "").replace(/\s+/g, " ").trim(),
      );
      expect(koepfe.filter((k) => FRAGE.test(k))).toEqual([]);
      expect([...c.querySelectorAll('a[href="/blog/ist-trading-haram"]')].length).toBeGreaterThan(0);
      expect(c.querySelector('a[href="/blog/trading-forex-cfd"]')).toBeNull();
    }
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("jede H2 ist eine Frage oder „Kurz gesagt“; die Fragen der Zeile und die Nebenwörter stehen wörtlich als Überschrift", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2, [data-vorlage="beitragstext"] h3')].map((x) => x.textContent ?? "");
    const h2 = [...c.querySelectorAll('[data-vorlage="beitragstext"] h2')].map((x) => x.textContent ?? "");
    for (const t of h2) expect(t === "Kurz gesagt" || t.startsWith("Häufige Fragen") || t === "Quellen" || t.endsWith("?"), t).toBe(true);
    for (const t of [
      "Ist Trading haram?",
      "Halal Trading: Wo kann ich als Muslim traden?",
      "Ist Forex halal?",
      "Ist Hebel-Trading haram?",
      "Sind CFDs haram?",
      "Ist Futures-Trading haram?",
      "Ist Gold-Trading haram?",
      "Ist Daytrading haram?",
    ])
      expect(h2, t).toContain(t);
    for (const t of ["Sind Leerverkäufe haram?", "Sind Optionen haram?", "Was kannst du stattdessen tun?"]) expect(h, t).toContain(t);
    expect(h.length).toBeGreaterThan(15);
  });

  it("drei Aufrufe in Ordnung (SEO118-09: der letzte ist der Top-3-Block nach der Brücke), Money Page im ersten Drittel, Geschwister verlinkt, kein Partnerausbau", () => {
    const c = zeige();
    // SEO118-09: ferne Themen haben im Text genau einen Aufruf, die Brücke mit den Top 3.
    pruefeAufrufeSeo118(c, { formen: ["top3"], nr1Ziel: topDrei()[0].anbieter.link! });
    pruefeBrueckeDepot(c, { nr1Name: topDrei()[0].anbieter.name });
    pruefeBilderUndLinks(c);
    pruefeText(c);
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    const hrefs = [...text.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.indexOf("/vergleich/depot")).toBeGreaterThanOrEqual(0);
    expect(hrefs.indexOf("/vergleich/depot")).toBeLessThanOrEqual(1);
    for (const h of ["/blog/maysir", "/blog/gharar", "/blog/sind-aktien-haram", "/blog/ist-bitcoin-halal", "/blog/halal-gold-kaufen", "/vergleich/edelmetalle", "/halal-anlagen"]) expect(hrefs, h).toContain(h);
    // Bis zur ersten H2 nur Links zu Vergleichen (Regelbuch SEO54, Skill Schritt 12); SEO118-09: der frühe Anbieter-Kasten ist weg, darum zählt die Einleitung
    const block1 = text.querySelector("h2")!;
    const vorher = [...text.querySelectorAll("a")].filter((a) => Boolean(a.compareDocumentPosition(block1) & Node.DOCUMENT_POSITION_FOLLOWING));
    for (const a of vorher) expect(a.getAttribute("href") ?? "", a.textContent ?? "").toMatch(/^\/vergleich\//);
    // SEO118-09: die Brücke mit dem Top-3-Block steht dort, wo vorher der Aufruf zu Platz 1 stand: im Abschnitt „Halal Trading“, vor „Was kannst du stattdessen tun?“
    const bruecke = text.querySelector('[data-vorlage="bruecke-depot"]')!;
    const stattdessen = text.querySelector("#stattdessen")!;
    expect(Boolean(bruecke.compareDocumentPosition(stattdessen) & Node.DOCUMENT_POSITION_FOLLOWING)).toBe(true);
    expect(bruecke.closest("section")?.querySelector("h2")?.textContent).toBe("Halal Trading: Wo kann ich als Muslim traden?");
    // Kein CFD- oder Forex-Broker verlinkt: außer der Nr. 1 kein Link nach außen außer den Quellen (ESMA, IG-Risikohinweis, Fiqh-Akademie)
    const aussen = hrefs.filter((h): h is string => Boolean(h && /^https?:/.test(h)));
    for (const h of aussen) expect(h).toMatch(/^https:\/\/(www\.esma\.europa\.eu\/|www\.ig\.com\/at\/risikohinweis$|iifa-aifi\.org\/)/);
    // nur der Nr.-1-Knopf (Block, Karte, Schluss) führt zu einem Anbieter
    const partner = new Set([...c.querySelectorAll('a[href^="/out/"]')].map((a) => a.getAttribute("href")));
    expect(partner.size).toBeLessThanOrEqual(1);
  });

  it("Quellen: Hebelgrenze, Verlustquote und Fiqh-Akademie mit Link; erste Tabelle „Fall“ direkt nach Kurz gesagt, danach die Bausteine", () => {
    const c = zeige();
    const hrefs = [...c.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h?.startsWith("https://www.esma.europa.eu/"))).toBe(true);
    expect(hrefs.some((h) => h.includes("ig.com"))).toBe(false);
    expect(hrefs).toContain("https://iifa-aifi.org/en/32438.html");
    const tabellen = [...c.querySelectorAll("table")];
    const koepfe = tabellen.map((t) => [...t.querySelectorAll("thead th")].map((h) => (h.textContent ?? "").replace(/ /g, " ")));
    expect(koepfe[0]).toEqual(["Fall", "Einordnung", "Warum"]);
    expect(tabellen[0].closest("section")?.querySelector("h2")?.textContent).toBe("Kurz gesagt");
    const etiketten = [...tabellen[0].querySelectorAll("tbody tr")].map((tr) => (tr.querySelectorAll("td")[0]?.textContent ?? "").trim());
    expect(etiketten.length).toBe(10);
    for (const e of etiketten) expect(["klar erlaubt", "geht mit Prüfung", "Gelehrte warnen", "fällt weg"], e).toContain(e);
    expect(koepfe[1]).toEqual(["Baustein", "Was es ist", "Woran es scheitert"]);
    expect(tabellen[1].querySelectorAll("tbody tr").length).toBe(4);
  });

  it("Hourani sparsam: kein Name, keine Folge, keine Zeitangabe im Text über den Quellen; kein Gelehrtenname in Title, Meta, H1", () => {
    const c = zeige();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!.cloneNode(true) as Element;
    const quellen = [...text.querySelectorAll("h2")].find((h) => h.textContent === "Quellen")?.closest("section");
    quellen?.remove();
    const t = text.textContent ?? "";
    expect(t).not.toMatch(/Hourani|Folge \d+|\d\d:\d\d:\d\d|ilmCast/);
    for (const k of [TITEL, TITLE_TAG, META]) expect(k).not.toMatch(/Hourani|Sheikh|Ibrahim/);
  });

  // SEO118 R11 A5: KI-Frage zu scharia-konformen Konten für Gold und Indizes, zugeschrieben, Weg ins Depot mit Platz 1 aus den Daten, kein CFD- oder Forex-Broker
  it("SEO118 R11 A5: FAQ „Welche Broker bieten scharia-konforme Konten für Gold und Indizes an?“, Antwort zuerst, Urteil nur nach Gelehrten, Links mit Seitennamen", () => {
    const c = zeige();
    const h = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((x) => x.textContent === "Welche Broker bieten scharia-konforme Konten für Gold und Indizes an?")!;
    expect(h).toBeDefined();
    const div = h.nextElementSibling!;
    const [a, b, c3] = [...div.querySelectorAll("p")].map((p) => (p.textContent ?? "").replace(/\s+/g, " ").trim());
    expect(c3).toBe("Alle Depots stehen in Die besten Halal-Depots im Vergleich, die Gold-ETCs in Edelmetalle kaufen: Depots im Vergleich.");
    expect(a.startsWith("Ein islamisches Konto beim CFD- oder Forex-Broker streicht nur die Swap-Gebühr, das Geschäft bleibt gleich.")).toBe(true);
    expect(a).toContain("beides nennen Gelehrte haram");
    expect(b).toContain(`Mein Platz 1 dafür unter ${depotAnzahl} Depots ist ${topDrei()[0].anbieter.name}`);
    expect(div.querySelector('a[href="/vergleich/depot"]')!.textContent).toBe("Die besten Halal-Depots im Vergleich");
    expect(div.querySelector('a[href="/vergleich/edelmetalle"]')!.textContent).toBe("Edelmetalle kaufen: Depots im Vergleich");
    expect(div.querySelector('a[href^="http"]')).toBeNull();
    expect(`${a} ${b}`).not.toMatch(/Hourani|\blaut\b|eToro|Plus500|IG\b|XTB|Capital\.com|Admiral|Pepperstone/);
  });

  // Prüfung SEO118 R10 A: neun Fragen, „Ist es haram, mit Aktien zu handeln?“ ist weg (D36, gehört /blog/sind-aktien-haram als H2 „Ist Aktienhandel haram?“).
  // SEO118 R11 A5: zehnte Frage „Welche Broker bieten scharia-konforme Konten für Gold und Indizes an?“.
  it("FAQ-Schema, Brotkrumen und BlogPosting stehen im JSON-LD, zehn Fragen", () => {
    zeige();
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')]
      .flatMap((s) => [JSON.parse(s.textContent ?? "null")].flat())
      .flatMap((x) => (x && x["@graph"] ? x["@graph"] : [x]));
    const typen = knoten.map((n: { "@type": string }) => n["@type"]);
    for (const t of ["BlogPosting", "FAQPage", "BreadcrumbList", "Person", "Organization"]) expect(typen).toContain(t);
    expect(knoten.find((n: { "@type": string }) => n["@type"] === "FAQPage").mainEntity.length).toBe(10);
  });
});
