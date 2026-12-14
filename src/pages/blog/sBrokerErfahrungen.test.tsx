import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { readFileSync } from "fs";
import path from "path";
import SBrokerErfahrungen, { BEWERTUNGEN, DATEN_AUSSAGEN, ETF_ZEILEN, FOTO_START, H, META, PFAD, SB_ID, SB_QUELLEN, TITEL, TITLE_TAG } from "./SBrokerErfahrungen";
import { anzahl, depotAnzahl, depotReihe } from "@/data/depotRatgeber";
import { depotAnzeige } from "@/data/anzeige/depot";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import type { RohAnbieter } from "@/data/vergleichHelfer";
import { nbsp, ohneKarte, pruefeBilderUndLinks } from "./musterPruefung";
import { pruefeHook, pruefeTop3Rechts } from "./wissenPruefung";
import { TITEL as VERSUS_TITEL } from "./SBrokerVsTradeRepublic";

const nb = nbsp;
const sb = depotAnzeige.find((a) => a.id === SB_ID) as unknown as RohAnbieter;
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));

/**
 * GS1 (13.12.2026): /blog/s-broker-erfahrungen (Gameplan Nr. 2). Hauptwort „s broker erfahrungen“, Hook und Antwort zuerst, Aufrufe im ersten Drittel, Kosten und
 * Halal-ETF-Matrix aus den Daten, Zinsen nur mit Beleg der Bank, Nachteile ehrlich, kein Halal-Urteil, keine „getestet“-Aussage, kein Doppel mit der Versus-Seite.
 */
describe("/blog/s-broker-erfahrungen (SBrokerErfahrungen)", () => {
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
      <MemoryRouter initialEntries={[PFAD]}>
        <SBrokerErfahrungen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("Titel: Adresse, Title, H1 und Meta beginnen mit dem Hauptwort, Title unter 60, Meta 150 bis 160, eine H1", () => {
    const c = zeige();
    expect(PFAD).toBe("/blog/s-broker-erfahrungen");
    for (const t of [TITLE_TAG, TITEL, META]) expect(t.startsWith("S Broker Erfahrungen")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITLE_TAG.split(":").length - 1).toBeLessThanOrEqual(1);
    expect(META.length, META).toBeGreaterThanOrEqual(150);
    expect(META.length, META).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Depot / ${TITEL}`);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/getestet|meine Erfahrung|Hourani/);
    expect(TITEL).not.toMatch(/vs|Trade Republic/);
  });

  it("Daten tragen den Text: S Broker ist Platz 1 mit Partnerlink, ohne Zinsen, Depot und Sparplan 0 €, die Matrix zählt wie der Vergleich", () => {
    expect(DATEN_AUSSAGEN.sbPlatzEins).toBe(true);
    expect(DATEN_AUSSAGEN.sbEinsMitLink).toBe(true);
    expect(DATEN_AUSSAGEN.ohneZinsen).toBe(true);
    expect(DATEN_AUSSAGEN.depotNull).toBe(true);
    expect(DATEN_AUSSAGEN.matrixGleichZaehlung).toBe(true);
    expect(DATEN_AUSSAGEN.keinWoechentlich).toBe(true);
    expect(depotReihe[0].id).toBe(SB_ID);
    expect(BEWERTUNGEN.finanztip.positiv + BEWERTUNGEN.finanztip.neutral + BEWERTUNGEN.finanztip.negativ).toBe(100);
  });

  it("Hook zuerst, dann die Antwort mit Hauptwort, Platz und Zahl unter 300 Zeichen, ohne Link", () => {
    const c = zeige();
    pruefeHook(c);
    const erste = text(c).querySelectorAll("p")[1];
    const e = anzahl(sb, "halalEtfsFonds")!;
    expect(nb(erste.textContent)).toBe(
      `S Broker Erfahrungen für Muslime: Er liegt in meinem Vergleich von ${depotAnzahl} Depots auf Platz 1, du kaufst dort ${e.x} von ${e.y} Halal ETFs und die Depotführung kostet 0 €.`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(erste.querySelector("a")).toBeNull();
  });

  it("Aufrufe: Top 3 und Link zum Depot-Vergleich im ersten Drittel, dann Selbsttest, ein Satz-Aufruf, Platz 1 am Ende, rechts Top 3, danach kein Aufruf", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.kunden.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain("Entdecke meine Top 3 Depots ohne Zinsen für Muslime");
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("depot", depotAnzahl));
    expect(bloecke[1].querySelector("a")!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${depotAnzahl} Depots: S Broker`);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(sb.link);
    const fragen = c.querySelector(`#${H.fragen.id}`)!;
    expect(folgt(bloecke[2], fragen)).toBe(true);
    expect(text(c).querySelectorAll('[data-vorlage="aufruf-satz"]').length).toBe(1);
    pruefeTop3Rechts(c, "depot");
    expect(text(c).querySelectorAll('[data-vorlage="partner-hinweis"]').length).toBe(1);
    // Aufrufe im ersten Drittel: Link zum Depot-Vergleich und Top-3-Block liegen vor einem Drittel des Textes
    const gesamt = nb(text(c).textContent).length;
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.find((a) => a.getAttribute("href") === "/vergleich/depot")!;
    expect(nb(text(c).textContent!.slice(0, text(c).textContent!.indexOf(erster.textContent!))).length / gesamt).toBeLessThan(0.34);
    const davorTop3 = nb(text(c).textContent!.slice(0, text(c).textContent!.indexOf("Entdecke meine Top 3"))).length;
    expect(davorTop3 / gesamt).toBeLessThan(0.34);
  });

  it("Überschriften in fester Folge, jede H2 außer Kurz gesagt und FAQ eine Frage, FAQ gleich dem Schema", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([H.kurz, H.kunden, H.kosten, H.verrechnung, H.etfs, H.plus, H.eroeffnen, H.nachteile, H.alternativen, H.fragen].map((h) => h.text as string).concat("Quellen"));
    for (const t of h2) if (t !== H.kurz.text && t !== H.fragen.text && t !== "Quellen") expect(t, t).toMatch(/\?$/);
    expect([...text(c).querySelectorAll("h3")].map((h) => h.textContent)).toContain(H.sparkasse.text);
    expect([...text(c).querySelectorAll("h3")].map((h) => h.textContent)).toContain(H.sukukGold.text);
    expect(h2.join(" ")).not.toMatch(/Trade Republic| vs /);
  });

  it("Kosten und Matrix aus den Daten: Tabelle mit ISIN je Halal ETF, 11 von 12 kaufbar, fehlender ETF genannt, Foto 16 : 9", () => {
    const c = zeige();
    const tabellen = [...text(c).querySelectorAll("table")];
    const matrix = tabellen.find((t) => /ISIN/.test(t.textContent ?? ""))!;
    const zeilen = [...matrix.querySelectorAll("tbody tr")];
    expect(zeilen.length).toBe(ETF_ZEILEN.length);
    for (const z of ETF_ZEILEN) expect(nb(matrix.textContent)).toContain(z.isin);
    expect(ETF_ZEILEN.every((z) => /^[A-Z]{2}[A-Z0-9]{9}\d$/.test(z.isin))).toBe(true);
    expect(ETF_ZEILEN.filter((z) => !z.kaufbar).map((z) => z.name)).toEqual(["Invesco MSCI ACWI Islamic M-Series"]);
    expect(nb(text(c).textContent)).toContain("Es fehlt nur der Invesco MSCI ACWI Islamic M-Series.");
    expect(ETF_ZEILEN.find((z) => /Comgest/.test(z.name))?.hinweis).toBe("über die Fondsgesellschaft");
    const kosten = tabellen.find((t) => /Depotführung/.test(t.textContent ?? ""))!;
    expect(nb(kosten.textContent)).toContain("0 €");
    expect(nb(kosten.textContent)).toContain("0,95 €");
    const bild = c.querySelector(`img[src="${FOTO_START.src}"]`)!;
    expect(bild).toBeTruthy();
    expect(FOTO_START.breite / FOTO_START.hoehe).toBeGreaterThan(1.9);
    expect(readFileSync(path.resolve(__dirname, "../../../public", FOTO_START.src.slice(1))).length).toBeGreaterThan(1000);
  });

  it("Zinsen nur mit Beleg: Verrechnungskonto 0,00 % mit Link, KontoPlus wird mit eröffnet (Beleg), nichts über Schließen behauptet, kein Halal-Urteil", () => {
    const c = zeige();
    const abschnitt = c.querySelector(`#${H.verrechnung.id}`)!.closest("section")!;
    const t = nb(abschnitt.textContent);
    expect(t).toContain("0,00 %");
    expect(t).toContain("KontoPlus");
    expect(t).toMatch(/automatisch\s+mit eröffnet/);
    expect(t).toContain("nennt die Bank auf diesen Seiten nicht");
    expect(t).not.toMatch(/Beantrage es nicht|abwählen kannst|kündigen kannst|ist halal|ist haram|halal ist/i);
    const hrefs = [...abschnitt.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toContain(SB_QUELLEN.preise);
    expect(hrefs).toContain(SB_QUELLEN.depotSeite);
  });

  it("Kunden: Tabelle Quelle, Note, Grundlage, Stand ohne leere Zelle, Kundenstimmen mit Datum und ohne Zitat, Nachteile ehrlich", () => {
    const c = zeige();
    const tabelle = [...text(c).querySelectorAll("table")].find((t) => /Grundlage/.test(t.textContent ?? ""))!;
    for (const z of tabelle.querySelectorAll("tbody tr")) for (const zelle of z.querySelectorAll("th, td")) expect((zelle.textContent ?? "").trim().length).toBeGreaterThan(0);
    expect(nb(tabelle.textContent)).toContain("4,3 von 5");
    expect(nb(tabelle.textContent)).toContain("73 % von 11");
    const lobKritik = nb(c.querySelector(`#${H.lob.id}`)!.closest("section")!.textContent);
    expect(lobKritik).toMatch(/22\.07\.2025/);
    expect(lobKritik).toMatch(/16\.11\.2025/);
    expect(lobKritik).toMatch(/13\.04\.2026/);
    expect(lobKritik).not.toMatch(/[„“"]/);
    const nachteile = nb(c.querySelector(`#${H.nachteile.id}`)!.closest("section")!.textContent);
    expect(nachteile).toContain("0,95 €");
    expect(nachteile).toMatch(/Wöchentlich sparen geht nicht/);
    expect(nachteile).toMatch(/Wochen/);
  });

  it("DepotPlus: Girokonto als externes Verrechnungskonto aus den Bedingungen, keine Aussage über dessen Zinsen", () => {
    const c = zeige();
    const t = nb(c.querySelector(`#${H.plus.id}`)!.closest("section")!.textContent);
    expect(t).toMatch(/Girokonto bei der Sparkasse das Verrechnungskonto/);
    expect(t).toMatch(/steht dort nicht/);
    const hrefs = [...c.querySelector(`#${H.plus.id}`)!.closest("section")!.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual([SB_QUELLEN.depotPlusAgb, SB_QUELLEN.depotPlusPreise]);
  });

  it("Kein Doppel: Versus-Seite und Trade-Republic-Halal nur als Link, Sparkasse-Alternative nicht gebaut, Titel anders als die Versus-Seite", () => {
    const c = zeige();
    const hrefs = new Set([...text(c).querySelectorAll("a")].map((a) => a.getAttribute("href")));
    expect(hrefs.has("/blog/s-broker-vs-trade-republic")).toBe(true);
    expect(hrefs.has("/blog/trade-republic-halal")).toBe(true);
    expect(TITEL).not.toBe(VERSUS_TITEL);
    expect(nb(text(c).textContent)).not.toMatch(/sparkasse alternative|Alternative zur Sparkasse|Sparkasse haram|sparkasse halal\b(?! etf)/i);
  });

  it("Regeln: kein „laut“, kein „getestet“, keine Ich-Erfahrung, kein Gedankenstrich, kein Superlativ ohne Link, kein Bankkonto, 1.700 bis 2.400 Wörter", () => {
    const c = zeige();
    const t = ohneKarte(c);
    expect(t).not.toMatch(/\blaut\b/i);
    expect(t).not.toMatch(/getestet|meine Erfahrung|meine Erfahrungen|ich habe das Depot|mein Depot beim S Broker|Ich habe kein Depot|Ich habe ein Depot/i);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/Bankkonto/);
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster|Prämie|Bonus/i);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1700);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2400);
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, Bilder mit Alt-Text, externe Links sicher", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe(PFAD);
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href^="https://"]')) expect(a.getAttribute("rel"), a.getAttribute("href")!).toBe("noopener noreferrer");
  });

  it("Handy und Schema: kein Absatz über 240 Zeichen (Antwort bis 300), BlogPosting, FAQPage gleich den sichtbaren Fragen, Brotkrumen", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      const grenze = e.hasAttribute("data-antwort-zuerst") ? 300 : 240;
      if (t.length > grenze) zuLang.push(`${t.length}: ${t.slice(0, 60)}`);
    }
    expect(zuLang).toEqual([]);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (x: string) => knoten.find((k) => k["@type"] === x);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });
});
