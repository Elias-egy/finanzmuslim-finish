import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IslamischeBankDeutschland, {
  BUNDESBANK_QUELLE,
  DATEN_AUSSAGEN,
  FRAGEN,
  H,
  HOURANI,
  KT_ETHIKRAT_QUELLE,
  KT_QUELLE,
  META,
  PASST_ZU,
  STUFEN_SPALTEN,
  STUFEN_ZEILEN,
  TITEL,
  TITLE_TAG,
  VERGLEICH_ZEILEN,
} from "./IslamischeBankDeutschland";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { KONTOPREISE } from "@/data/kontopreise";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { zinsHinweis } from "@/data/zinsHinweise";
import { KT_EINZIGE_QUELLE, tabellenZeile, zinsKurz } from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO } from "./bankZeilen";
import { pruefeBilderUndLinks, nbsp } from "./musterPruefung";

const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));
const nb = nbsp;
const ANDERE_BANKEN = /Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|meine Bank|Haspa/;
const ALLE_BANKEN = new RegExp(`KT Bank|${ANDERE_BANKEN.source}`);
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
/** Seiten, die erst mit Elias' eigenem Test live gehen (KT Bank, Norisbank) oder nie (Traders Place): Elias SEO108-01, w4. */
const NICHT_LIVE = ["/blog/kt-bank-erfahrungen", "/blog/norisbank-erfahrungen", "/blog/traders-place-erfahrungen"];

/**
 * SEO108 (06.12.2026), Bau-Helfer A: /blog/islamische-bank-deutschland in Elias' Folge (raw/2026-12-06-elias-seo108-01-… Z. 7): Hook für Muslime, Stufen „islamisch“
 * mit kurzer Tabelle, die KT Bank in einem Abschnitt, „KT Bank gegen meine Top 3“ mit „Passt zu“ zuletzt, „Muss ich als Muslim zur KT Bank?“ mit Sheikh Ibrahim
 * Hourani als Quelle (Elias w7), „Was, wenn die KT Bank nicht reicht?“. Allgemeine Prüfungen des alten Tests bleiben: nur die KT Bank heißt islamische Bank,
 * Links in Routen, Partnerlinks sponsored nofollow, Absätze unter 240 Zeichen, Schema, kein Gedankenstrich, Wortverbote. Die Sperre „kein Gelehrter“ fällt
 * (Elias w7: Hourani als Quelle); dafür steht kein Anbieter im selben Absatz wie seine Aussagen (SYSTEM-BEITRAG Regel 46).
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
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
  const tabelleZeilen = (t: Element) =>
    new Map([...t.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));

  it("Titel: Hauptwort wortgleich vorn, die Frage nach der KT Bank, Jahr nur in der H1, keine andere Bank, Title unter 60, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITLE_TAG).toBe("Islamische Bank Deutschland: Muss es die KT Bank sein?");
    expect(TITEL).toBe("Islamische Bank Deutschland 2026: Muss es die KT Bank sein?");
    for (const t of [TITEL, TITLE_TAG, META]) {
      expect(t.startsWith("Islamische Bank Deutschland"), t).toBe(true);
      expect(t, t).not.toMatch(ANDERE_BANKEN);
      expect(t, t).not.toMatch(/\d+ (weitere|andere|normale)\s(Konten|Banken)/);
    }
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 06\.12\.2026/);
  });

  it("Hook: der Muslim und seine Sorge zuerst, dann die eine islamische Bank mit Namen und Link auf ihre Selbstaussage, unter 300 Zeichen", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(nb(erste.textContent)).toBe(
      "Viele Muslime suchen ein Konto, bei dem ihr Geld nicht im Zinssystem arbeitet. In Deutschland nennt sich genau eine Bank islamisch: die KT Bank in Frankfurt. Sie verleiht nach eigener Angabe kein Geld gegen Zins.",
    );
    expect(nb(erste.textContent).length).toBeLessThan(240);
    expect(nb(erste.nextElementSibling!.textContent)).toBe("Ob sie dir reicht, hängt an deinem Alltag.");
    expect(nb(erste.textContent)).not.toMatch(/\d+ von \d+/);
    const links = [...erste.querySelectorAll("a")];
    expect(links.map((a) => a.getAttribute("href"))).toEqual([KT_QUELLE]);
    expect(links[0].getAttribute("rel")).toBe("noopener noreferrer");
    const saetze = nb(erste.textContent).split(/(?<=[.!?])\s+/);
    expect(saetze.filter((s) => /islamisch\w* Bank/.test(s)).join(" ")).not.toMatch(ANDERE_BANKEN);
  });

  it("drei Blöcke top3, match, eins; „Meine Top 3 Konten für Muslime“; Block 1 nach „Kurz gesagt“, zwischen den Blöcken eine H2, danach kein Aufruf, ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.stufen.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain(`Meine Top 3 Konten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vorlagen/girokonto-bonus");
    expect(bloecke[0].querySelectorAll("p").length, "Top 3 ohne Zeile (Elias SEO103-05)").toBe(1);
    const namen = [...bloecke[0].querySelectorAll("ol img, ol [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "").join(" | ");
    for (const a of giroTop3) expect(namen).toContain(a.name);
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${giroAnzahl} Konten: Norisbank`);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    // Block 2 steht unter der Tabelle „KT Bank gegen meine Top 3“, zwischen je zwei Blöcken liegt eine H2 (R1.41)
    expect(folgt(abschnitt(c, H.top3.id).querySelector("table")!, bloecke[1])).toBe(true);
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(giroReihe[0].link);
    }
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften in Elias' Folge, keine doppelt, die zwei KI-Fragen wörtlich in der FAQ, „kein Geld gegen Zins“ höchstens zweimal im Text", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Kurz gesagt",
      "Was macht eine Bank islamisch?",
      "Die KT Bank: die einzige islamische Bank in Deutschland",
      "KT Bank gegen meine Top 3",
      "Muss ich als Muslim zur KT Bank?",
      "Was, wenn die KT Bank nicht reicht?",
      "Häufige Fragen zur islamischen Bank",
    ]);
    expect(new Set(h2).size).toBe(h2.length);
    // die eine H3 im Text trägt das Nebenwort „islamic banking deutschland“ (110)
    expect(c.querySelector(`#${H.banking.id}`)!.textContent).toBe("Wie funktioniert Islamic Banking in Deutschland?");
    // Elias SEO108-01: diese Überschriften der alten Fassung sind weg
    for (const alt of ["Gibt es in Deutschland eine islamische Bank?", "Was macht die KT Bank zur islamischen Bank?", "Wie unterscheiden sich KT Bank und Norisbank?", "Muslimische Bank: nur für Muslime?"]) {
      expect([...text(c).querySelectorAll("h2, section > h3, h3[id]")].map((h) => h.textContent), alt).not.toContain(alt);
    }
    for (const h of text(c).querySelectorAll("h2")) {
      const p = h.closest("section")!.querySelector("p");
      if (!p) continue;
      const satz = nb(p.textContent).split(/(?<=[.!?:])\s+/)[0];
      expect(satz.length, satz).toBeLessThan(300);
    }
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen).toEqual(FRAGEN.map((f) => f.frage));
    expect(fragen).toEqual([
      "Gibt es in Deutschland eine islamische Bank?",
      "Welche Bank ist halal in Deutschland?",
      "Ist N26 halal?",
      "Ist Revolut halal?",
      "Ist die Sparkasse islamisch?",
      "Was ist eine gute N26 Alternative für Muslime ohne Zinsen?",
      "Kann ich die KT Bank als Hauptkonto nutzen?",
      "Wo lege ich Geld an, wenn mein Girokonto keine Zinsen bringt?",
      "Gibt es islamische Banken in Frankfurt und Köln?",
    ]);
    // Elias SEO108-01: „KT Bank verleiht kein Geld gegen Zins. Das hast du jetzt schon dreimal gesagt.“
    const prosa = [...text(c).querySelectorAll("p, li")].filter((e) => !e.closest("table")).map((e) => nb(e.textContent)).join(" ");
    expect((prosa.match(/kein Geld gegen Zins/g) ?? []).length).toBeLessThanOrEqual(2);
  });

  it("nur die KT Bank heißt „islamische Bank“: in keinem Satz, der das sagt, steht eine andere Bank; nicht in Überschrift, Bildern und Schema", () => {
    const c = zeige();
    const alle = [...c.querySelectorAll("*")];
    const stufe = (e: Element) => (/^H[1-4]$/.test(e.tagName) ? Number(e.tagName[1]) : 0);
    for (const h of c.querySelectorAll("h1, h2, h3, h4")) {
      if (!/islamisch\w* Bank/i.test(h.textContent ?? "")) continue;
      expect(nb(h.textContent), "Überschrift").not.toMatch(ANDERE_BANKEN);
      if (h.tagName === "H1") continue;
      const l = stufe(h);
      const teile: string[] = [];
      for (const e of alle.slice(alle.indexOf(h) + 1)) {
        const s = stufe(e);
        if (s > 0 && s <= l) break;
        if (/^(P|LI)$/.test(e.tagName) && !e.closest("table, aside")) teile.push(nb(e.textContent));
      }
      for (const s of teile.join(" ").split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(s)) expect(s, s).not.toMatch(ANDERE_BANKEN);
    }
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      const sichtbar = nb(e.textContent);
      if (e.closest("table")) {
        // in der Stufen-Tabelle heißt nur die Spalte der KT Bank „Islamische Bank“, nie eine Zeile mit einem anderen Namen
        expect(sichtbar, "Tabelle").not.toMatch(new RegExp(`islamisch\\w* Bank.*(${ANDERE_BANKEN.source})`, "i"));
        continue;
      }
      for (const s of sichtbar.split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank|Bank, die sich islamisch/i.test(s)) expect(s, s).not.toMatch(ANDERE_BANKEN);
    }
    for (const img of c.querySelectorAll("img")) if (/islamisch/i.test(img.getAttribute("alt") ?? "")) expect(img.getAttribute("alt")).toMatch(/KT Bank/);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => {
      const j = JSON.parse(s.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    for (const k of knoten.filter((x) => x["@type"] === "BlogPosting")) expect(`${k.headline} ${k.description}`).not.toMatch(ANDERE_BANKEN);
  });

  it("Stufen-Tabelle: drei Spalten mit kurzen Werten, Zahlen aus den Daten gezählt, zusammen alle Konten des Vergleichs", () => {
    const c = zeige();
    const tabelle = abschnitt(c, H.stufen.id).querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => nb(th.textContent))).toEqual(["Merkmal", ...STUFEN_SPALTEN]);
    expect(STUFEN_SPALTEN).toEqual(["Islamische Bank", "Konto ohne Zinsen", "Konto mit Zinsen oder Dispo"]);
    const z = tabelleZeilen(tabelle);
    expect([...z.keys()]).toEqual(STUFEN_ZEILEN.map((x) => x.merkmal));
    // kurze Werte, keine Sätze (Elias SEO108-02)
    for (const zeile of z.values()) for (const wert of zeile) expect(wert.length, wert).toBeLessThanOrEqual(24);
    const mit = girokontoAnzeige.filter((a) => !(a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut"));
    const ohne = girokontoAnzeige.length - mit.length;
    expect(OHNE_ZINS_UND_DISPO).toBe(ohne);
    expect(werte("kt-bank-girokonto").zinsfreiAbStart).toBe("gut");
    expect(werte("kt-bank-girokonto").keinDispoAbStart).toBe("gut");
    expect(z.get("In meinem Vergleich")).toEqual([`1 von ${giroAnzahl}`, `${ohne - 1} von ${giroAnzahl}`, `${mit.length} von ${giroAnzahl}`]);
    expect(1 + (ohne - 1) + mit.length).toBe(giroAnzahl);
    expect(z.get("Zinsen aufs Guthaben")).toEqual(["nein, laut Bank", "nein, laut Anbieter", `ja bei ${mit.filter((a) => a.werte.zinsfreiAbStart !== "gut").length} von ${mit.length}`]);
    expect(z.get("Dispo ab Start")).toEqual(["nein, laut Bank", "nein, laut Anbieter", `ja bei ${mit.filter((a) => a.werte.keinDispoAbStart !== "gut").length} von ${mit.length}`]);
    expect(z.get("Bank verleiht selbst Geld gegen Zins")).toEqual(["nein, laut Bank", "in der Regel ja", "in der Regel ja"]);
    expect(DATEN_AUSSAGEN.stufen.islamisch).toBe(1);
    // Bundesbank als Sachsatz mit Link, ohne Urteil über normale Banken
    const t = nb(abschnitt(c, H.stufen.id).textContent);
    expect(t).toContain("Normale Banken finanzieren sich laut der Deutschen Bundesbank zum Teil mit den Einlagen ihrer Kunden und vergeben Kredite gegen Zins.");
    expect(abschnitt(c, H.stufen.id).querySelector(`a[href="${BUNDESBANK_QUELLE}"]`)!.getAttribute("rel")).toBe("noopener noreferrer");
    expect(t).not.toMatch(/halal|haram|Wucher|ausbeut|Sünde/i);
  });

  it("KT Bank gegen meine Top 3: echte Tabelle, Werte aus den Daten, „Passt zu“ zuletzt, Platz 1 markiert, keine Sätze in den Zellen", () => {
    const c = zeige();
    const tabelle = abschnitt(c, H.top3.id).querySelector("table")!;
    const top3 = giroReihe.slice(0, 3);
    expect([...tabelle.querySelectorAll("thead th")].map((th) => nb(th.textContent))).toEqual(["Merkmal", "KT Bank", ...top3.map((a) => a.name)]);
    expect(top3.map((a) => a.name)).toEqual(["Norisbank", "BBBank", "Consorsbank"]);
    expect(tabelle.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    const z = tabelleZeilen(tabelle);
    expect([...z.keys()]).toEqual(["Platz im Vergleich", "Kosten im Monat", "Zinsen aufs Guthaben laut Anbieter", "Dispo", "Apple Pay", "Abheben kostenlos", "Bargeld einzahlen", "Filialen", "Passt zu"]);
    expect([...z.keys()].at(-1)).toBe("Passt zu");
    expect(VERGLEICH_ZEILEN.map((x) => x.merkmal)).toEqual([...z.keys()]);
    const ids = ["kt-bank-girokonto", ...top3.map((a) => a.id)];
    const platzKt = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(z.get("Platz im Vergleich")).toEqual([`${platzKt} von ${giroAnzahl}`, `1 von ${giroAnzahl}`, `2 von ${giroAnzahl}`, `3 von ${giroAnzahl}`]);
    expect(z.get("Kosten im Monat")).toEqual(ids.map((id) => nb(tabellenZeile(id).kosten)));
    expect(z.get("Zinsen aufs Guthaben laut Anbieter")).toEqual(ids.map(zinsKurz));
    for (const id of ids) {
      expect(werte(id).zinsfreiAbStart, id).toBe("gut");
      expect(werte(id).keinDispoAbStart, id).toBe("gut");
    }
    expect(z.get("Dispo")).toEqual(ids.map(() => "keiner ab Start"));
    expect(z.get("Apple Pay")).toEqual(ids.map((id) => (werte(id).applePay ? "ja" : "nein")));
    expect(z.get("Abheben kostenlos")).toEqual(ids.map((id) => (/^unbegrenzt$/i.test(String(werte(id).abhebungen)) ? "unbegrenzt" : `${werte(id).abhebungen} im Monat`)));
    expect(z.get("Bargeld einzahlen")).toEqual(["nein", "ja", "ja", "nein"]);
    expect(werte("kt-bank-girokonto").bargeldEinzahlen).toBe("nicht möglich");
    expect(werte("consorsbank-girokonto").bargeldEinzahlen).toBe("nicht möglich");
    expect(String(werte("norisbank-top-girokonto").bargeldEinzahlen)).toMatch(/^Kostenlos/);
    expect(String(werte("bbbank-bettersmart").bargeldEinzahlen)).toMatch(/Kostenlose Bargeldeinzahlungen/);
    expect(z.get("Filialen")).toEqual(ids.map((id) => (werte(id).filialen ? "ja" : "nein")));
    // „Passt zu“ hängt an den Feldern dahinter (Elias SEO107-01 Z. 8 für die KT Bank; Daten für die anderen)
    expect(z.get("Passt zu")).toEqual(ids.map((id) => PASST_ZU[id]));
    expect(werte("bbbank-bettersmart").filialen).toBe(true);
    expect(werte("consorsbank-girokonto").filialen).toBe(false);
    expect(String(werte("consorsbank-girokonto").kontofuehrung)).toMatch(/Geldeingang/);
    expect(werte("norisbank-top-girokonto").abhebungen).toBe("Unbegrenzt");
    // kurze Werte: keine Zelle ist ein Satz (Elias SEO108-02)
    for (const zeile of z.values()) for (const wert of zeile) expect(wert, wert).not.toMatch(/\.\s*$/);
    // Platz 1 ist markiert (03-regeln B7), ohne „Unsere Nr. 1“
    const kopf = [...tabelle.querySelectorAll("thead th")];
    expect(kopf[2].className).toContain("bg-primary");
    expect(nb(tabelle.textContent)).not.toMatch(/Unsere Nr\. 1/);
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand 06.12.2026.");
  });

  it("Die KT Bank: Selbstaussagen wörtlich mit Link, Islamic Banking als H3, Ethikrat, Filialen wie die Bank, keine Wertung", () => {
    const c = zeige();
    const s = abschnitt(c, H.kt.id);
    const t = nb(s.textContent);
    expect(t).toContain("„Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“");
    expect(t).toContain("„Dazu kauft die KT Bank AG das entsprechende Gut direkt vom Händler und verkauft es mit einem individuell vereinbarten Finanzierungsaufschlag an den Kunden weiter.“");
    expect(t).toContain("„Auf Grund der Islamkonformität können wir keine festgelegten Renditen für die Einlagen zusagen.“");
    expect(t).toContain("Ein Ethikrat prüft das laut Bank.");
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(links).toEqual([KT_EINZIGE_QUELLE, KT_FILIALEN_QUELLE, KT_QUELLE, KT_ETHIKRAT_QUELLE]);
    for (const a of s.querySelectorAll("a[href^=http]")) expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    expect(KT_FILIALEN_QUELLE).toBe("https://www.kt-bank.de/kundenservice/filialen/");
    for (const ort of KT_FILIALEN) expect(t).toContain(ort);
    expect(nb(c.textContent)).not.toMatch(/Mannheim/);
    expect(werte("kt-bank-girokonto").filialen).toBe(true);
    expect(DATEN_AUSSAGEN.ktOhneZinsUndDispo).toBe(true);
    expect(t).toContain("zahlt laut Bank keine Guthabenzinsen und hat keinen Dispo");
    expect(t).not.toMatch(/mau|schwach|schlecht|enttäusch|Wucher|Sünde|halal|haram/i);
  });

  it("„Muss ich als Muslim zur KT Bank?“: Sheikh Ibrahim Hourani im Satz, ohne Klammer, kein Anbieter in seinen Absätzen, Elias' Sicht getrennt in Ich-Form", () => {
    const c = zeige();
    const s = abschnitt(c, H.muss.id);
    const absaetze = [...s.querySelectorAll("p")].map((p) => nb(p.textContent));
    expect(absaetze[0]).toBe("Es kommt darauf an, was dein Konto können muss.");
    const hourani = [
      "Sheikh Ibrahim Hourani sagt im ilmCast, Folge 13: Ohne Konto kannst du heute am alltäglichen Leben der Gesellschaft nicht teilnehmen.",
      "Gibt es eine Bank, die keine Kredite vergibt und nicht aktiv am Zinssystem teilnimmt, ist das für ihn eine islamische Alternative. Dann sollte man dort ein Konto haben.",
      "Gibt es so eine Alternative mit den Leistungen, die du brauchst, nennt er Konten bei herkömmlichen Zinsbanken haram.",
      "Maßstab sind für ihn nur die Leistungen, die du wirklich brauchst. Sein Beispiel: Wer als Gewerbetreibender Bargeld einzahlt, braucht eine Bank, bei der das geht.",
      "Fehlen einer Bank Leistungen oder guter Service, ist sie nach seiner Tendenz keine Alternative. Ohne Alternative nennt er ein Girokonto bei einer Zinsbank makruh, also unerwünscht, aber nicht haram.",
      // B17 (SEO109), Folge 13, 00:38:48 und 00:38:55
      "Für die Lage heute sagt er: Es ist schwer zu sagen, dass ein Girokonto bei einer herkömmlichen Bank haram ist, vor allem, weil wir nicht wirklich eine Alternative haben.",
      "Sein Rat zur Bankwahl: eine Bank, die hat, was du brauchst, keine Kontoführungsgebühren nimmt und keine Kredite vergibt.",
    ];
    expect(absaetze.slice(1, 1 + hourani.length)).toEqual(hourani);
    // Regel 46: kein Anbieter im selben Absatz wie eine Aussage von Hourani; kein Absatz mit Anbieter nennt ihn
    for (const a of hourani) expect(a, a).not.toMatch(ALLE_BANKEN);
    for (const a of absaetze.filter((x) => ALLE_BANKEN.test(x))) expect(a, a).not.toMatch(/Hourani|er nennt|für ihn|seiner|Sein /);
    // Elias w7: der Name steht im Satz, nicht in Klammern, und nicht in jedem Satz
    expect(HOURANI).toBe("Sheikh Ibrahim Hourani");
    const alles = nb(text(c).textContent);
    expect(alles).not.toMatch(/\(\s*Sheikh|Hourani\s*\)/);
    expect((alles.match(/Sheikh Ibrahim Hourani/g) ?? []).length).toBeLessThanOrEqual(2);
    expect(alles).not.toMatch(/Fatwa|Pflicht|verpflicht/);
    // SEO109 religiöser Prüfer: Houranis Schluss zur Lage heute (B17) steht ohne Anbieter, „Kurz gesagt“ nennt Hourani nicht (B3), Selbstbild nur „nach eigener Angabe“ (B4, B5, B9), Entlastung (B7)
    expect(absaetze.find((a) => a.startsWith("Für die Lage heute sagt er"))).toBeDefined();
    expect(absaetze.find((a) => a.startsWith("Für die Lage heute sagt er"))).not.toMatch(ALLE_BANKEN);
    const kurz = abschnitt(c, H.kurz.id);
    expect(nb(kurz.textContent)).not.toMatch(/Hourani|Maßstab/);
    expect(alles).toContain("Islamische Banken verzichten nach eigener Angabe auf Zinsen auch dort, wo du sie nicht siehst.");
    expect(alles).toContain("Eine islamische Bank zahlt dir nach eigener Angabe keine Zinsen und verleiht selbst kein Geld gegen Zins.");
    expect(alles).toContain("Statt eines Kredits kauft die Bank nach eigener Angabe für dich.");
    expect(alles).toContain("Auch dein Geld ohne Zinsen arbeitet dort weiter. Daran bist du nicht aktiv beteiligt.");
    expect(alles).not.toMatch(/echte islamische Bank|Dafür gibt es in Deutschland genau/);
    // Elias' Sicht (SEO107-01 Z. 8) steht in Ich-Form, getrennt von Houranis Absätzen
    const ich = absaetze.find((a) => a.startsWith("Ich sehe das so"))!;
    expect(ich).toBe("Ich sehe das so: Willst du Geld nur lagern, ist die KT Bank meine Empfehlung. Brauchst du dein Konto jeden Tag, prüf, ob du ohne Apple Pay, mit 3 kostenlosen Abhebungen im Monat und ohne Bargeld einzahlen auskommst.");
    expect(werte("kt-bank-girokonto").applePay).toBe(false);
    expect(werte("kt-bank-girokonto").abhebungen).toBe("3");
    expect(s.querySelector('a[href="/vergleich/geschaeftskonto"]')).not.toBeNull();
    // die Hourani-Absätze stehen in einem eigenen Block, Elias' Sicht in einem zweiten
    const bloecke = [...s.querySelectorAll(":scope > div")].filter((d) => d.querySelector("p"));
    expect(bloecke.length).toBeGreaterThanOrEqual(2);
    expect(nb(bloecke[0].textContent)).not.toMatch(ALLE_BANKEN);
  });

  it("Norisbank als einziger Eintrag: Punkte und Kosten stimmen mit den Daten, 0 € ohne Bedingung, Partnerlink mit Sternchen", () => {
    const c = zeige();
    const art = c.querySelector("article[data-vorlage='eintrag']")!;
    expect(c.querySelectorAll("article[data-vorlage='eintrag']").length).toBe(1);
    expect(art.querySelector("h3")!.textContent).toBe("01. Norisbank");
    const w = werte("norisbank-top-girokonto");
    const t = nb(art.textContent);
    expect(t).toContain(`liegt in meinem Vergleich auf Platz 1 von ${giroAnzahl}`);
    expect(t).toContain("Das Konto selbst zahlt laut Anbieter keine Zinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.");
    expect(t).toContain("Zinsen gibt es laut Anbieter nur dort.");
    for (const li of [...art.querySelectorAll("li")].map((x) => nb(x.textContent))) {
      if (/^Girocard und \w+ Debitkarte kosten 0 €/.test(li)) {
        expect(String(w.girocard)).toMatch(/^0\s?€/);
        expect(String(w.debitkarte)).toMatch(/,\s*0\s?€$/);
      }
      if (/Bargeld abheben ohne Grenze/.test(li)) expect(w.abhebungen).toBe("Unbegrenzt");
      if (/^Apple Pay oder Google Pay/.test(li)) expect(w.applePay).toBe(true);
      if (/im Ausland kosten Abheben und Bezahlen nichts/.test(li)) for (const f of ["auslandAbheben", "auslandFremdAbheben", "auslandFremdZahlen"]) expect(String(w[f]), f).toMatch(/^0\s*[€%]$/);
    }
    expect(KONTOPREISE["norisbank-top-girokonto"].grundpreis).toBe(0);
    expect(t).toMatch(/Kosten: 0 € im Monat, ohne Bedingung/);
    const link = art.querySelector('a[rel~="sponsored"]')!;
    expect(link.getAttribute("href")).toBe("/out/norisbank");
    expect(link.textContent).toBe("Norisbank*");
    expect(art.querySelectorAll("img").length).toBe(dateiDa("/blog/islamische-bank/norisbank-ohne-zins.jpg") ? 1 : 0);
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(DATEN_AUSSAGEN.top3OhneZinsUndDispo).toBe(true);
    expect(DATEN_AUSSAGEN.nrEinsNoris).toBe(true);
  });

  it("FAQ: Fragen wörtlich, Antworten nur laut Anbieter, Nebenwörter, Anker #sparkasse-alternative für den Girokonto-Ratgeber, FAQPage gleich den sichtbaren Fragen", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const antwort = (frage: string) => nb([...faq.querySelectorAll("h3")].find((h) => h.textContent === frage)!.parentElement!.textContent).replace(frage, "");
    expect(antwort("Gibt es in Deutschland eine islamische Bank?")).toContain("Ja, eine: die KT Bank AG in Frankfurt am Main.");
    expect(antwort("Gibt es in Deutschland eine islamische Bank?")).toContain("erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell");
    expect(antwort("Gibt es in Deutschland eine islamische Bank?")).toContain("Eine muslimische Bank nur für Muslime ist sie nicht");
    expect(antwort("Welche Bank ist halal in Deutschland?")).toBe(
      "Ein Halal-Urteil über einzelne Banken gebe ich nicht ab. Suchst du eine Halal Bank, zeige ich dir, was der Anbieter zu Zinsen und Dispo sagt. Eine islamische Bank ist in Deutschland nur die KT Bank.",
    );
    const n26 = girokontoAnzeige.find((a) => a.id === "n26-standard")!;
    const revolut = girokontoAnzeige.find((a) => a.id === "revolut-standard")!;
    expect(antwort("Ist N26 halal?")).toContain(`Laut Anbieter gilt bei N26${n26.link ? "*" : ""}: ${zinsHinweis("girokonto", n26)}`);
    expect(antwort("Ist Revolut halal?")).toContain(`Laut Anbieter gilt bei Revolut${revolut.link ? "*" : ""}: ${zinsHinweis("girokonto", revolut)}`);
    expect(antwort("Ist die Sparkasse islamisch?")).toContain("Nein. Nur die KT Bank nennt sich islamische Bank.");
    expect(antwort("Ist die Sparkasse islamisch?")).toContain("Bei deiner Sparkasse kann es anders sein");
    const alternative = antwort("Was ist eine gute N26 Alternative für Muslime ohne Zinsen?");
    expect(alternative).toContain(`Die Norisbank* liegt in meinem Vergleich auf Platz 1 von ${giroAnzahl}.`);
    expect(alternative).toContain("laut Anbieter keine Guthabenzinsen");
    expect(alternative).toContain("Dasselbe gilt, wenn du eine Revolut Alternative oder eine Sparkasse Alternative suchst.");
    expect(faq.querySelector("#sparkasse-alternative")!.textContent).toBe("Sparkasse Alternative");
    expect(readFileSync(path.resolve(__dirname, "../../components/vergleich/GiroRatgeber.tsx"), "utf8")).toContain("/blog/islamische-bank-deutschland#sparkasse-alternative");
    expect(antwort("Gibt es islamische Banken in Frankfurt und Köln?")).toContain("Platz der Einheit 2");
    expect(antwort("Gibt es islamische Banken in Frankfurt und Köln?")).toContain("Filiale in Köln");
    for (const a of faq.querySelectorAll('a[href^="/out/"]')) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
  });

  it("Regeln: keine Finanzierungsprodukte, keine Wortverbote, kein Gedankenstrich, kein „beste“, Zinsen nur laut Anbieter in Aufrufen, Länge 1.200 bis 2.000 Wörter (03-regeln B15, Wissen)", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Immobilie|Baufinanzierung|Autofinanzierung|Kredit ohne|Murabaha|Festgeld|Goldkonto/);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt|BaFin/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt|getestet|meine Erfahrung/);
    expect(t).not.toMatch(/[–—]/);
    expect(nb(c.querySelector('[data-vorlage="aufruf-block"][data-form="eins"]')!.textContent)).toContain("Laut Anbieter ohne Guthabenzinsen, Dispo nur auf Antrag.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toContain("Ein Girokonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo");
    expect(nb(c.querySelector('[data-vorlage="aufruf-rechts"]')!.textContent)).toContain("laut Anbieter ohne Guthabenzinsen");
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1200);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2000);
  });

  it("Links: jedes Ziel steht in den Routen, keiner auf eine Seite, die nicht live geht, Partnerlinks sponsored nofollow, Money Page im ersten Drittel, Bilder mit Alt-Text", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe("/blog/islamische-bank-deutschland");
      expect(NICHT_LIVE, href).not.toContain(pfad);
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href^="#"]')) {
      const id = a.getAttribute("href")!.slice(1);
      if (id) expect(c.querySelector(`[id="${id}"]`), id).not.toBeNull();
    }
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/girokonto");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent!.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
    expect(text(c).querySelector('a[href="/blog/girokonto-ohne-zinsen"]')).not.toBeNull();
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen; Schema: BlogPosting, FAQPage gleich den sichtbaren Fragen, Brotkrumen", () => {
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
    expect(knoten.find((k) => k["@type"] === "ItemList")).toBeUndefined();
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });
});
