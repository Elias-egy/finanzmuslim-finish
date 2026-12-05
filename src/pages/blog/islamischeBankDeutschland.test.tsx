import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IslamischeBankDeutschland, { H, KONTEN_IDS, KT_QUELLE, META, TITEL, TITLE_TAG, unterschiede } from "./IslamischeBankDeutschland";
import { existsSync } from "fs";
import path from "path";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { zinsHinweis } from "@/data/zinsHinweise";
import { EINZAHLEN_KURZ, zinsKurz } from "./bankDaten";

const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));
const nb = (s: string | null | undefined) => (s ?? "").replace(/\u00a0/g, " ");
const NAMEN = ["KT Bank", "Norisbank", "BBBank", "Consorsbank", "Trade Republic", "DKB", "Revolut"];
const ANDERE_BANKEN = /Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|meine Bank/;

/**
 * SEO106 B4a (05.12.2026): /blog/islamische-bank-deutschland nach Top-Level-Plan v3 Zeile B2 und dem Auftrag der Hauptsitzung:
 * Hauptwort vorn, Antwort im ersten Absatz, KI-Fragen wörtlich als H2, echte Tabelle mit Zinsen laut Anbieter, N26, Revolut und Sparkasse als Abschnitte,
 * nur die KT Bank heißt „islamische Bank“, kein Gelehrter, keine Finanzierung, keine BaFin-Meldung, Norisbank ohne Bedingung.
 */
describe("/blog/islamische-bank-deutschland", () => {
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
      <MemoryRouter initialEntries={["/blog/islamische-bank-deutschland"]}>
        <IslamischeBankDeutschland />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;

  it("Titel: Title und H1 beginnen wortgleich mit dem Hauptwort, Title unter 60 Zeichen, eine H1, Meta 150 bis 160, Pfad mit Rubrik Bankkonto", () => {
    const c = zeige();
    expect(TITLE_TAG.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(TITEL.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(META.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(TITEL).toBe(`Islamische Bank Deutschland: die KT Bank und ${NAMEN.length - 1} Konten ohne Guthabenzinsen`);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
  });

  it("Antwort zuerst: der erste Absatz nennt die islamische Bank mit Namen, Zahl und Link auf die Angabe der Bank; danach die Top 3 mit Knopf", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(erste.textContent).toMatch(/islamische Bank/);
    expect(erste.textContent).toMatch(/KT Bank/);
    expect(erste.textContent).toContain(String(giroAnzahl));
    const link = erste.querySelector("a")!;
    expect(link.getAttribute("href")).toBe(KT_QUELLE);
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    // der Block folgt direkt auf den Einstieg, vor der ersten H2
    const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(folgt(bloecke[0], c.querySelector(`#${H.gibtEs.id}`)!)).toBe(true);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zeig mir den Vergleich");
    const namen = [...bloecke[0].querySelectorAll("ol img, ol [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "").join(" | ");
    for (const a of giroTop3) expect(namen).toContain(a.name);
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(bloecke[1].textContent).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
  });

  it("KI-Fragen wörtlich als H2 mit „?“, der erste Satz darunter unter 300 Zeichen; Nebenwörter als Zwischentitel", () => {
    const c = zeige();
    const h2 = [...c.querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Gibt es in Deutschland eine islamische Bank?",
      "Welche Bank ist halal in Deutschland?",
      "Welches Girokonto ist für Muslime am besten?",
      `Die ${NAMEN.length} Konten ohne Guthabenzinsen`,
      "Ist N26 halal?",
      "N26 Alternative: Konten ohne Guthabenzinsen",
      "Revolut Alternative: Konten ohne Guthabenzinsen",
      "Ich bin bei der Sparkasse. Ist mein Konto haram und wie mache ich es halal?",
      "Sparkasse Alternative",
      "So haben wir verglichen",
      "Häufige Fragen zur islamischen Bank",
    ]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      const satz = nb(p.textContent).split(/(?<=[.!?:])\s+/)[0];
      expect(satz.length, satz).toBeLessThan(300);
    }
    const h3 = [...c.querySelectorAll("section > h3, h3[id]")].map((h) => h.textContent);
    for (const t of ["Islamic Banking in Deutschland", "Muslimische Bank: nur für Muslime?", "Zinsfreie Bank"]) expect(h3).toContain(t);
  });

  it("nur die KT Bank heißt „islamische Bank“, in Text, Überschriften, Tabelle, Bildbeschreibungen und Schema", () => {
    const c = zeige();
    for (const e of c.querySelectorAll("p, li, h1, h2, h3, td, th, figcaption")) {
      const t = nb(e.textContent);
      if (!/islamisch\w* Bank|Bank, die sich islamisch/i.test(t) || e.querySelector("p, li")) continue;
      if (e.closest("table")) throw new Error(`Tabelle nennt eine islamische Bank: ${t}`);
      // Der Satz „passt zu dir, wenn dein Geld bei einer islamischen Bank liegen soll“ steht nur im Eintrag der KT Bank.
      const fremd = t.replace(/^KT Bank:/, "");
      expect(fremd, t).not.toMatch(ANDERE_BANKEN);
    }
    for (const img of c.querySelectorAll("img")) {
      if (/islamisch/i.test(img.getAttribute("alt") ?? "")) expect(img.getAttribute("alt")).toMatch(/KT Bank/);
    }
    expect(c.querySelector("article#norisbank")!.textContent).not.toMatch(/islamisch/i);
  });

  it("Tabelle: echte HTML-Tabelle, wischbar, sieben Konten in der Reihenfolge der Liste, Zinsen laut Anbieter nur, wo die Daten „gut“ führen", () => {
    const c = zeige();
    const tabelle = c.querySelector(`#${H.tabelle.id}`)!.nextElementSibling!.querySelector("table")!;
    const kopf = [...tabelle.querySelectorAll("thead th")].map((th) => th.textContent ?? "");
    expect(kopf.slice(1)).toEqual(["Kontoführung¹", "Karte¹", "Bargeld abheben", "Bargeld einzahlen", "Zinsen laut Anbieter"]);
    expect(tabelle.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    expect([...tabelle.querySelectorAll("tbody tr")].map((r) => r.querySelector("th, td")!.textContent)).toEqual(NAMEN);
    const zeilen = [...tabelle.querySelectorAll("tbody tr")].map((r) => [...r.querySelectorAll("td")].map((td) => nb(td.textContent)));
    KONTEN_IDS.forEach((id, i) => {
      const werte = girokontoAnzeige.find((a) => a.id === id)!.werte;
      expect(werte.zinsfreiAbStart, id).toBe("gut");
      expect(zeilen[i][4], id).toBe(zinsKurz(id));
      expect(zeilen[i][3].startsWith("nicht möglich"), id).toBe(werte.bargeldEinzahlen === "nicht möglich");
      expect(zeilen[i][0].startsWith("0 €"), id).toBe(String(werte.kontofuehrung).startsWith("0"));
    });
    // Trade Republic: Zinsen nur nach eigenem Einschalten, nie „keine“
    expect(zeilen[NAMEN.indexOf("Trade Republic")][4]).toBe("nur, wenn du sie einschaltest");
    expect(zeilen[1][0]).toBe("0 €");
    // die kurzen Zellen „Bargeld einzahlen“ widersprechen den Daten nicht
    for (const [id, kurz] of Object.entries(EINZAHLEN_KURZ)) {
      const werte = girokontoAnzeige.find((a) => a.id === id)?.werte;
      if (werte) expect(/^nicht möglich/.test(kurz), id).toBe(werte.bargeldEinzahlen === "nicht möglich");
    }
  });

  it("N26, Revolut, Sparkasse als Abschnitte: Sätze aus den Daten, Partnerlinks in der vorhandenen Bauart, keine Dreierreihe in den Unterschieden", () => {
    const c = zeige();
    const n26 = c.querySelector(`#${H.n26.id}`)!.closest("section")!;
    const n26Daten = girokontoAnzeige.find((a) => a.id === "n26-standard")!;
    expect(nb(n26.textContent)).toContain(zinsHinweis("girokonto", n26Daten)!);
    const n26Link = n26.querySelector('a[rel="sponsored nofollow"]')!;
    expect(n26Link.getAttribute("href")).toBe(n26Daten.link);
    expect(n26Link.textContent).toBe("N26*");
    for (const id of [H.n26Alt.id, H.revolutAlt.id]) {
      const s = c.querySelector(`#${id}`)!.closest("section")!;
      const punkte = [...s.querySelectorAll("li")];
      expect(punkte.length).toBe(3);
      for (const li of punkte) expect(li.querySelector('a[rel="sponsored nofollow"]'), li.textContent ?? "").not.toBeNull();
    }
    for (const id of KONTEN_IDS) expect(unterschiede("revolut-standard", "Revolut", id).length).toBeLessThanOrEqual(2);
    const spk = c.querySelector(`#${H.sparkasse.id}`)!.closest("section")!;
    expect(nb(spk.textContent)).toContain("Hamburger Sparkasse");
    expect(nb(spk.textContent)).toContain("Überziehungssperre");
    expect(nb(spk.textContent)).not.toMatch(/Hourani|Gelehrt|kündigen/);
    const alt = c.querySelector(`#${H.sparkasseAlt.id}`)!.closest("section")!;
    expect(nb(alt.textContent)).toContain("Der HaspaJoker kostet 9,95 € im Monat.");
  });

  it("Regeln: kein Gelehrter, keine Finanzierung, keine BaFin-Meldung, kein Ethikrat, keine gestrichenen Aufrufe, kein Gedankenstrich, „ohne Zinsen“ nie für Konten ohne „Guthaben“", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Gelehrt|Hourani|Sheikh|Fatwa|Ethikrat|Islamgelehrt/);
    expect(t).not.toMatch(/Finanzierung|Immobilie|Kredit ohne|Murabaha|Festgeld|Goldkonto/);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt|Erfahrung/);
    expect(t).not.toMatch(/[–—]/);
    expect(t).not.toMatch(/Konten ohne Zinsen|Konto ohne Zinsen/);
    expect(TITLE_TAG.replace(/ \| finanzmuslim$/, "").endsWith("für Muslime")).toBe(false);
    // Norisbank: 0 € ohne Bedingung (Prüfung 8 M1), kein Satz mit Bedingung
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(t).toContain("Die Norisbank kostet 0 € im Monat, egal wie viel Geld eingeht und wie alt du bist.");
  });

  it("Einträge: Liste, Fotos und Platz aus den Daten, 01 ist die KT Bank, Partnerlink der Norisbank mit Sternchen", () => {
    const c = zeige();
    expect([...c.querySelectorAll('ol[data-liste="nummeriert"] li')].map((l) => l.textContent)).toEqual(NAMEN);
    expect([...c.querySelectorAll("article h3")].map((h) => h.textContent)).toEqual(NAMEN.map((n, i) => `${String(i + 1).padStart(2, "0")}. ${n}`));
    KONTEN_IDS.forEach((id, i) => {
      const platz = giroReihe.findIndex((a) => a.id === id) + 1;
      expect(nb(c.querySelectorAll("article")[i].textContent), id).toContain(`liegt in unserem Vergleich auf Platz ${platz} von ${giroAnzahl}`);
    });
    const consors = dateiDa("/blog/islamische-bank/consorsbank.jpg");
    expect(c.querySelectorAll("article img").length).toBe(consors ? 7 : 6);
    const link = c.querySelector('article#norisbank a[rel~="sponsored"]')!;
    expect(link.getAttribute("href")).toBe("/out/norisbank");
    expect(link.textContent).toBe("Norisbank*");
    expect(nb(c.querySelector("article#kt-bank")!.textContent)).toContain("Minus: kein Apple Pay, Bargeld einzahlen geht nicht.");
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen; Schema mit BlogPosting, ItemList, FAQPage, BreadcrumbList", () => {
    const c = zeige();
    const zuLang: string[] = [];
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      const t = (e.textContent ?? "").trim();
      if (t.length > 240) zuLang.push(`${t.length}: ${t.slice(0, 60)}`);
    }
    expect(zuLang).toEqual([]);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const typ = (x: string) => knoten.find((k) => k["@type"] === x);
    expect(typ("BlogPosting").headline).toBe(TITEL);
    expect(typ("ItemList").itemListElement.map((e: { name: string }) => e.name)).toEqual(NAMEN);
    expect(typ("FAQPage").mainEntity.length).toBe(4);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });
});
