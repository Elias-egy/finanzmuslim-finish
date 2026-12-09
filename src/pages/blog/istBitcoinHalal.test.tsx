import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IstBitcoinHalal, { DATEN_AUSSAGEN, FRAGEN, META, TITEL, TITLE_TAG } from "@/pages/wissen/IstBitcoinHalal";
import { depotAnzahl, depotOhneZinsen } from "@/data/depotRatgeber";
import { selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { MATCH_ZIEL, TOP3_ZIEL, topDrei } from "@/components/blog/bausteine2";
import { pruefeAufrufeSeo118, pruefeBrueckeDepot } from "./aufrufeSeo118";
import { nb, ohneKarte, pruefeAntwortZuerst, pruefeAufbau, pruefeKopf, pruefeLinks, pruefeSchema } from "./wissenPruefung";

/** SEO107 Nacht (06.12.2026), Helfer W4, Zeile L30: /blog/ist-bitcoin-halal im Muster Wissensbeitrag nach 05-system.md Abschnitt 3.4 und 4. */
describe("/blog/ist-bitcoin-halal", () => {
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
  const nr1 = topDrei()[0];
  const zeige = () =>
    render(
      <MemoryRouter initialEntries={["/blog/ist-bitcoin-halal"]}>
        <IstBitcoinHalal />
      </MemoryRouter>,
    ).container;

  it("Kopf: Hauptwort „Ist Krypto haram?“ vorn in Title, H1 und Meta, Title unter 60, Meta 150 bis 160, Rubrik Depot, Jahr nur in der H1", () => {
    const c = zeige();
    // SEO117 R4 (funnel-landkarte Rang 15): „Bitcoin halal oder haram“ wortgleich wie die Titel vorn bei Google, Title gleich H1 mit Jahr
    expect(TITEL).toBe("Ist Krypto haram? Bitcoin halal oder haram, was 2026 gilt");
    expect(TITLE_TAG).toBe("Ist Krypto haram? Bitcoin halal oder haram 2026");
    expect(nb(c.textContent)).toContain("Ob eine Kryptowährung halal oder haram ist");
    // P2b B2: nur eine Frage im Titel, „Ist Bitcoin halal?“ gehört zur Nachbarzeile L26
    expect(TITEL.match(/\?/g)!.length).toBe(1);
    expect(TITLE_TAG.match(/\?/g)!.length).toBe(1);
    pruefeKopf(c, {
      hauptwort: "Ist Krypto haram?",
      titel: TITEL,
      titleTag: TITLE_TAG,
      meta: META,
      rubrik: "Depot",
      veroeffentlicht: "15.08.2026",
      aktualisiert: "08.12.2026", // SEO117 Runde 3
      jahrInH1: true,
    });
    expect(TITLE_TAG.length).toBeLessThan(60);
  });

  it("Antwort zuerst: Hauptwort vorn, die Frage wird beantwortet (Stimmen), Depot und Zahl im zweiten Absatz ohne „laut Anbieter“, Money Page im ersten Drittel", () => {
    const c = zeige();
    pruefeAntwortZuerst(c, { hauptwort: "Ist Krypto haram?", namen: ["Shariyah Review Bureau"], moneyPage: "/vergleich/depot" });
    // SEO118-09: die Hook davor spricht den Pain Point an
    expect(nb(c.querySelector("p[data-hook]")!.textContent)).toMatch(/^Viele Muslime fragen sich, ob sie Bitcoin kaufen dürfen, und hören von jedem etwas anderes\. Hier siehst du/);
    const erste = nb(c.querySelector("p[data-antwort-zuerst]")!.textContent);
    expect(erste).toContain("Die Gelehrten sind uneins");
    expect(erste).toContain("Fatwa-Räte in Ägypten und der Türkei verbieten Krypto");
    expect(erste).toContain("Hebel und Meme-Coins fallen sicher weg");
    const zweite = nb(c.querySelector("p[data-antwort-zuerst]")!.nextElementSibling!.textContent);
    expect(zweite).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots`);
    expect(zweite).not.toMatch(/laut Anbieter/i);
    // SEO112 (Elias): kein Anbieter im Text, nur im Aufruf-Block
    expect(zweite).not.toContain(nr1.anbieter.name);
  });

  it("Daten: jede fest geschriebene Aussage wird von den Daten getragen", () => {
    for (const [k, v] of Object.entries(DATEN_AUSSAGEN)) expect(v, k).toBe(true);
  });

  it("Überschriften: jede H2 eine Frage, die Frage der KI und die Nebenwörter stehen wortgleich, Absätze kurz, keine Verbotswörter", () => {
    const c = zeige();
    pruefeAufbau(c, {
      h2: [
        "Kurz gesagt",
        "Ist Krypto haram?",
        "Ist Bitcoin haram?",
        "Welche Arten von Krypto gibt es?",
        "Welche Coins sind geprüft?", // SEO117 Runde 3
        "Ist Bitcoin eine Währung oder eine Ware?",
        "Ist Bitcoin halal und wo kaufen Muslime Krypto?",
        "Häufige Fragen zu Krypto im Islam",
      ],
      fragenWoertlich: ["Ist Krypto haram?", "Ist Bitcoin haram?", "Ist Krypto halal?", "Ist Bitcoin halal und wo kaufen Muslime Krypto?"], // „Ist Krypto halal?“ steht als Frage unter den häufigen Fragen (P2b B2)
    });
  });

  it("Tabellen: Stimmen, Was du machst, Arten von Krypto und der Kurs von Bitcoin in Euro", () => {
    const c = zeige();
    const tabellen = [...c.querySelectorAll("table")];
    expect(tabellen.length).toBe(5); // SEO117 Runde 3: Coin-Tabelle nach den Arten
    const kopf = (t: Element) => [...t.querySelectorAll("thead th")].map((h) => nb(h.textContent));
    expect(kopf(tabellen[0])).toEqual(["Wer", "Einordnung", "Warum"]);
    expect(kopf(tabellen[1])).toEqual(["Was du machst", "Einordnung", "Warum"]);
    expect(kopf(tabellen[2])).toEqual(["Art", "Einordnung", "Was es ist", "Warum"]);
    expect(kopf(tabellen[3])).toEqual(["Coin", "Wer geprüft hat", "Was gefunden wurde"]);
    expect(kopf(tabellen[4])).toEqual(["Kurs", "6 Monate", "1 Jahr", "5 Jahre"]);
    expect(tabellen[0].querySelectorAll("tbody tr").length).toBe(5);
    expect(tabellen[1].querySelectorAll("tbody tr").length).toBe(4);
    expect(tabellen[2].querySelectorAll("tbody tr").length).toBe(3);
  });

  it("Aufrufe: Top 3 der Depots zum Freebie, Selbsttest der Depots, danach die Brücke vom Hebel zum Depot mit dem Top-3-Block (SEO118-09), Karte rechts Top 3, im Schluss der Grund und der Knopf zur Nr. 1 (nie Krypto als Aufruf)", () => {
    const c = zeige();
    pruefeAufrufeSeo118(c, {
      top3Titel: `Meine Top 3 Halal-Depots aus ${depotAnzahl}`,
      top3Ziel: TOP3_ZIEL,
      matchTitel: selbsttestTitel("depot", depotAnzahl),
      matchZiel: MATCH_ZIEL,
      nr1Ziel: nr1.anbieter.link!,
    });
    pruefeBrueckeDepot(c, { nr1Name: nr1.anbieter.name });
    // Die Brücke steht dort, wo der Hebel als Darlehen vom Broker erklärt ist (Abschnitt „Ist Bitcoin halal und wo kaufen Muslime Krypto?“), nicht am Anfang
    const text = c.querySelector('[data-vorlage="beitragstext"]')!;
    expect(text.querySelector('[data-vorlage="bruecke-depot"]')!.textContent).toContain(`${depotOhneZinsen} von ${depotAnzahl} Depots nutzt du ohne Zinsen`);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) {
      expect(a.getAttribute("href")).not.toMatch(/krypto/);
    }
  });

  it("Links: Money Page, Krypto-Vergleich genau zweimal als Textlink, Trading, Zakat Rechner, Geschwister, nur Adressen, die es gibt", () => {
    const c = zeige();
    pruefeLinks(c, {
      pflicht: [
        "/vergleich/depot",
        "/vergleich/krypto",
        "/zakat-rechner",
        "/blog/ist-trading-haram",
        "/blog/maysir",
        "/blog/sind-aktien-haram",
        "/blog/zakat-auf-aktien-etf-krypto",
        "/halal-anlagen/bitcoin",
      ],
      geschwisterMin: 4,
    });
    const krypto = [...c.querySelectorAll('a[href="/vergleich/krypto"]')];
    expect(krypto.length).toBe(2);
    expect(krypto.every((a) => nb(a.textContent) === "Krypto Börsen Vergleich")).toBe(true);
    expect(nb(c.querySelector('a[href="/zakat-rechner"]')!.textContent)).toBe("Zakat Rechner");
    expect(nb(c.querySelector('a[href="/blog/ist-trading-haram"]')!.textContent)).toBe("Ist Trading haram? Daytrading, Forex und CFDs");
  });

  it("Schema und FAQ: BlogPosting, FAQPage, BreadcrumbList, Person, Organization; Fragen wie im Text", () => {
    const c = zeige();
    pruefeSchema(c, { url: "https://finanzmuslim.com/blog/ist-bitcoin-halal", faqFragen: FRAGEN.map((f) => f.frage) });
    expect(FRAGEN.length).toBe(11); // SEO117 Runde 3: Staking, Stablecoins, Krypto-Sparplan
    expect(FRAGEN.map((f) => f.frage)).toContain("Ist Krypto halal?");
  });

  it("Zahlen: kein Eurobetrag von Hand, Kurswerte nur aus den Daten, keine Adresse einer Börse als Empfehlung", () => {
    const c = zeige();
    const t = ohneKarte(c.querySelector('[data-vorlage="beitragstext"]')!);
    expect([...t.matchAll(/\d[\d.,]*\s?(?:€|Euro)\b/g)].map((m) => m[0])).toEqual([]);
    expect(t).toMatch(/Yahoo Finance/);
    expect(t).not.toMatch(/Binance|Coinbase|Kraken|Bitpanda/);
  });
});
