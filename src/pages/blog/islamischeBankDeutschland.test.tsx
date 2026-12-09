import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IslamischeBankDeutschland, {
  BUNDESBANK_QUELLE,
  DATEN_AUSSAGEN,
  FRAGEN,
  H,
  HOURANI,
  INSHA_QUELLE,
  KT_ETHIKRAT_QUELLE,
  KT_GIRO_QUELLE,
  KT_QUELLE,
  META,
  PASST_ZU,
  PRINZIPIEN_ZEILEN,
  STUFEN_SPALTEN,
  STUFEN_ZEILEN,
  TITEL,
  TITLE_TAG,
  VERGLEICH_ZEILEN,
  VERTRAEGE_ZEILEN,
  VZ_QUELLE,
  WIKI_QUELLE,
} from "./IslamischeBankDeutschland";
import { existsSync, readFileSync } from "fs";
import path from "path";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { KONTOPREISE } from "@/data/kontopreise";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { KT_EINZIGE_QUELLE, NR_EINS, tabellenZeile, zinsKurz } from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO } from "./bankZeilen";
import { pruefeBilderUndLinks, nbsp } from "./musterPruefung";
import { ohneQuellen, pruefeQuellenGelehrte } from "./wissenPruefung";

const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));
const nb = nbsp;
const ANDERE_BANKEN = /Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|meine Bank|Haspa/;
const ALLE_BANKEN = new RegExp(`KT Bank|${ANDERE_BANKEN.source}`);
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
/** Seiten, die erst mit Elias' eigenem Test live gehen (KT Bank, Norisbank) oder nie (Traders Place): Elias SEO108-01, w4. */
const NICHT_LIVE = ["/blog/kt-bank-erfahrungen", "/blog/norisbank-erfahrungen", "/blog/traders-place-erfahrungen", "/blog/halal-kredit"];

/**
 * SEO108 (06.12.2026), Bau-Helfer A: /blog/islamische-bank-deutschland in Elias' Folge (raw/2026-12-06-elias-seo108-01-… Z. 7): Hook für Muslime, Stufen „islamisch“
 * mit kurzer Tabelle, die KT Bank in einem Abschnitt, „KT Bank gegen meine Top 3“ mit „Passt zu“ zuletzt, „Muss ich als Muslim zur KT Bank?“ mit Sheikh Ibrahim
 * Hourani als Quelle (Elias w7), „Was, wenn die KT Bank nicht reicht?“. Allgemeine Prüfungen des alten Tests bleiben: nur die KT Bank heißt islamische Bank,
 * Links in Routen, Partnerlinks sponsored nofollow, Absätze unter 240 Zeichen, Schema, kein Gedankenstrich, Wortverbote. Die Sperre „kein Gelehrter“ fällt
 * (Elias w7: Hourani als Quelle); dafür steht kein Anbieter im selben Absatz wie seine Aussagen (SYSTEM-BEITRAG Regel 46), außer seinen eigenen Sätzen über die KT Bank
 * (Elias SEO110-01).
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
    // SEO117 R4 (funnel-landkarte Rang 11): Jahr im Title-Tag, H1 mit „wirklich“ (Title nicht gleich H1)
    expect(TITLE_TAG).toBe("Islamische Bank Deutschland 2026: Muss es die KT Bank sein?");
    expect(TITEL).toBe("Islamische Bank Deutschland 2026: Muss es wirklich die KT Bank sein?");
    expect(nb(c.textContent)).toContain("Suchst du eine muslimische Bank in Deutschland, ist die KT Bank die einzige.");
    for (const t of [TITEL, TITLE_TAG, META]) {
      expect(t.startsWith("Islamische Bank Deutschland"), t).toBe(true);
      expect(t, t).not.toMatch(ANDERE_BANKEN);
      expect(t, t).not.toMatch(/\d+ (weitere|andere|normale)\s(Konten|Banken)/);
    }
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG).not.toBe(TITEL);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 09\.12\.2026/);
  });

  it("Hook: der Muslim und seine Sorge zuerst, dann die eine islamische Bank mit Namen und Link auf ihre Selbstaussage, unter 300 Zeichen", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(nb(erste.textContent)).toBe(
      "In Deutschland nennt sich genau eine Bank islamisch, die KT Bank in Frankfurt. Viele Muslime suchen ein islamisches Girokonto, bei dem ihr Geld nicht im Zinssystem arbeitet. Die KT Bank verleiht kein Geld gegen Zins.",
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

  it("drei Blöcke top3, match, eins; „Meine Top 3 Girokonten für Muslime“; Block 1 nach „Kurz gesagt“, zwischen den Blöcken eine H2, danach kein Aufruf, ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.stufen.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain(`Meine Top 3 Girokonten für Muslime aus ${giroAnzahl}`);
    expect(bloecke[0].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    expect(bloecke[0].querySelector("a")!.getAttribute("href")).toBe("/vorlagen/girokonto-bonus");
    expect(bloecke[0].querySelectorAll("p").length, "Top 3 ohne Zeile (Elias SEO103-05)").toBe(1);
    const namen = [...bloecke[0].querySelectorAll("ol img, ol [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "").join(" | ");
    for (const a of giroTop3) expect(namen).toContain(a.name);
    expect(bloecke[1].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[1].textContent)).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${giroAnzahl} Girokonten: Norisbank`);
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
      "Was ist Islamic Banking?",
      "Wie verdienen islamische Banken Geld?",
      "Die KT Bank: die einzige islamische Bank in Deutschland",
      // SEO117 Runde 3 (wettbewerb-runde3.md 8.3)
      "Ist die KT Bank sicher?",
      "KT Bank gegen meine Top 3",
      "Muss ich als Muslim zur KT Bank?",
      "Was, wenn die KT Bank nicht reicht?",
      "Häufige Fragen zur islamischen Bank",
      "Quellen",
    ]);
    expect(new Set(h2).size).toBe(h2.length);
    // die H3 im Text tragen die Nebenwörter „islamic banking deutschland“ (110), „islamischer kredit“ (90) und „KT Bank Alternative“ (SEO116 Hebel 3)
    expect(c.querySelector(`#${H.banking.id}`)!.textContent).toBe("Wie funktioniert Islamic Banking in Deutschland?");
    expect(c.querySelector(`#${H.vertraege.id}`)!.textContent).toBe("Was sind Murabaha, Musharaka und Mudaraba?");
    expect(c.querySelector(`#${H.kredit.id}`)!.textContent).toBe("Gibt es einen islamischen Kredit?");
    expect(c.querySelector(`#${H.alternative.id}`)!.textContent).toBe("Welche Alternative gibt es zur KT Bank?");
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
      // SEO118 R10 B2a: Wortlaut der Suche „beste bank für muslime“ (Google Platz 5, suchen-runde2.md Muster 4)
      "Welche ist die beste Bank für Muslime?",
      "Kann ich die KT Bank als Hauptkonto nutzen?",
      "Wo lege ich Geld an, wenn mein Girokonto keine Zinsen bringt?",
      "Gibt es Halal Banking oder Sharia Banking in Deutschland?",
      "Was ist der Unterschied zwischen Islamic Banking und Islamic Finance?",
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
    expect(STUFEN_SPALTEN).toEqual(["Islamische Bank", "Girokonto ohne Zinsen", "Girokonto mit Zinsen oder Dispo"]);
    const z = tabelleZeilen(tabelle);
    expect([...z.keys()]).toEqual(STUFEN_ZEILEN.map((x) => x.merkmal));
    // kurze Werte, keine Sätze (Elias SEO108-02)
    for (const zeile of z.values()) for (const wert of zeile) expect(wert.length, wert).toBeLessThanOrEqual(24);
    const mit = girokontoAnzeige.filter((a) => !(a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut"));
    const ohne = girokontoAnzeige.length - mit.length;
    expect(OHNE_ZINS_UND_DISPO).toBe(ohne);
    expect(werte("kt-bank-girokonto").zinsfreiAbStart).toBe("gut");
    expect(werte("kt-bank-girokonto").keinDispoAbStart).toBe("gut");
    expect(z.has("In meinem Vergleich")).toBe(false);
    expect(nb(tabelle.textContent)).not.toMatch(/\bvon \d+\b|Platz|meinem Vergleich/);
    expect(1 + (ohne - 1) + mit.length).toBe(giroAnzahl);
    const anteil = (n: number) => (n * 2 > mit.length ? "meist ja" : "teils ja");
    expect(z.get("Zinsen aufs Guthaben")).toEqual(["nein", "nein", anteil(mit.filter((a) => a.werte.zinsfreiAbStart !== "gut").length)]);
    expect(z.get("Dispo ab Start")).toEqual(["nein", "nein", anteil(mit.filter((a) => a.werte.keinDispoAbStart !== "gut").length)]);
    expect(z.get("Bank verleiht selbst Geld gegen Zins")).toEqual(["nein", "in der Regel ja", "in der Regel ja"]);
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
    expect([...z.keys()]).toEqual(["Kosten im Monat", "Zinsen aufs Guthaben", "Dispo", "Apple Pay", "Abheben kostenlos", "Bargeld einzahlen", "Filialen", "Passt zu"]);
    expect([...z.keys()].at(-1)).toBe("Passt zu");
    expect(VERGLEICH_ZEILEN.map((x) => x.merkmal)).toEqual([...z.keys()]);
    const ids = ["kt-bank-girokonto", ...top3.map((a) => a.id)];
    // SEO111 (Elias SEO110-08): keine Zeile „Platz im Vergleich“, keine Zelle „X von Y“
    expect(nb(tabelle.textContent)).not.toMatch(/\bvon \d+\b|Platz|meinem Vergleich/);
    expect(z.get("Kosten im Monat")).toEqual(ids.map((id) => nb(tabellenZeile(id).kosten)));
    expect(z.get("Zinsen aufs Guthaben")).toEqual(ids.map(zinsKurz));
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
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Anbieter, gesammelt im Girokonto-Vergleich auf finanzmuslim.com, Stand 06.12.2026.");
  });

  it("Die KT Bank: Selbstaussagen wörtlich mit Link, Islamic Banking als H3, Ethikrat, Filialen wie die Bank, keine Wertung", () => {
    const c = zeige();
    const s = abschnitt(c, H.kt.id);
    const t = nb(s.textContent);
    expect(t).toContain("„Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“");
    expect(t).toContain("„Dazu kauft die KT Bank AG das entsprechende Gut direkt vom Händler und verkauft es mit einem individuell vereinbarten Finanzierungsaufschlag an den Kunden weiter.“");
    expect(t).toContain("„Auf Grund der Islamkonformität können wir keine festgelegten Renditen für die Einlagen zusagen.“");
    expect(t).toContain("Ein Ethikrat prüft das.");
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    // SEO115: dazu die Girokonto-Seite der KT Bank für Kosten, Zinsen und Dispo (Abruf 07.12.2026).
    expect(links).toEqual([KT_EINZIGE_QUELLE, KT_FILIALEN_QUELLE, KT_GIRO_QUELLE, KT_QUELLE, KT_ETHIKRAT_QUELLE]);
    for (const a of s.querySelectorAll("a[href^=http]")) expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    expect(KT_FILIALEN_QUELLE).toBe("https://www.kt-bank.de/kundenservice/filialen/");
    for (const ort of KT_FILIALEN) expect(t).toContain(ort);
    expect(nb(c.textContent)).not.toMatch(/Mannheim/);
    expect(werte("kt-bank-girokonto").filialen).toBe(true);
    expect(DATEN_AUSSAGEN.ktOhneZinsUndDispo).toBe(true);
    expect(t).toContain("zahlt keine Guthabenzinsen und hat keinen Dispo");
    expect(t).not.toMatch(/mau|schwach|schlecht|enttäusch|Wucher|Sünde|halal|haram/i);
  });

  /**
   * SEO116 Hebel 3 und Semrush Runde 2 (Vault data/seo/seo116/maximum-urteil.md, semrush-runde2.md): Islamic Banking als Frage, „Wie verdienen islamische Banken Geld?“ mit den drei
   * Vertragsarten, „Gibt es einen islamischen Kredit?“, „Welche Alternative gibt es zur KT Bank?“. Antwort im ersten Satz, jede Sachaussage mit Quelle im Abschnitt „Quellen“,
   * keine eigene religiöse Aussage, kein Gelehrter, „laut Anbieter“ nirgends.
   */
  it("neue Abschnitte: Antwort im ersten Satz, Quellen mit Link, Tabellen aus der Verbraucherzentrale, keine religiöse Eigenaussage, kein Gelehrter", () => {
    const c = zeige();
    const links = (el: Element) => [...el.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    // Was ist Islamic Banking?
    const ib = abschnitt(c, H.islamic.id);
    expect(nb(ib.querySelector("p")!.textContent)).toBe(
      "Islamic Banking heißt islamkonformes Bankwesen: Bank- und Finanzgeschäfte, die im Einklang mit den Regeln des Islam geführt werden. So beschreibt es die KT Bank auf ihrer Seite zum Islamic Banking.",
    );
    expect(links(ib)).toEqual([KT_QUELLE, VZ_QUELLE, "/blog/zinsen-im-islam"]);
    const prinzipien = tabelleZeilen(ib.querySelector("table")!);
    expect([...prinzipien.keys()]).toEqual(["Riba", "Gharar", "Maysir", "Haram"]);
    expect([...prinzipien.keys()]).toEqual(PRINZIPIEN_ZEILEN.map((z) => z.merkmal));
    expect(ib.querySelector("table caption")!.textContent!.length).toBeGreaterThan(20);
    expect(nb(ib.textContent)).toContain("Sie weist darauf hin, dass es zum Teil unterschiedliche Auslegungen gibt.");
    // Wie verdienen islamische Banken Geld? (mit H3 zu den Vertragsarten)
    const vd = abschnitt(c, H.verdienen.id);
    expect(nb(vd.querySelector("p")!.textContent)).toBe(
      "Islamische Banken verdienen am Aufschlag beim Verkauf von Gütern und am Anteil am Ertrag, nicht an Zinsen. Das beschreibt die Verbraucherzentrale Berlin, die KT Bank nennt dieselben zwei Wege.",
    );
    expect(links(vd)).toEqual([VZ_QUELLE, KT_QUELLE]);
    expect(nb(vd.textContent)).toContain("85 Prozent des Überschusses nach Abzug der Produktkosten gehen an den Kunden, 15 Prozent an die Bank.");
    expect(vd.querySelector(`#${H.vertraege.id}`)!.tagName).toBe("H3");
    const vertraege = tabelleZeilen(vd.querySelector("table")!);
    expect([...vertraege.keys()]).toEqual(["Murabaha", "Mudaraba", "Musharaka"]);
    expect([...vertraege.keys()]).toEqual(VERTRAEGE_ZEILEN.map((z) => z.merkmal));
    expect(nb(vd.textContent)).toContain("Bei Mudaraba können für den Anleger Verluste entstehen, schreibt die Verbraucherzentrale Berlin.");
    // Gibt es einen islamischen Kredit? (H3 unter der KT Bank, eigener Abschnitt)
    const kr = c.querySelector(`#${H.kredit.id}`)!.closest("section")!;
    expect(nb(kr.querySelector("p")!.textContent)).toBe(
      "Die KT Bank vergibt keinen Kredit gegen Zins. Sie kauft das Gut vom Händler und verkauft es dir mit einem vereinbarten Aufschlag weiter, den du in Raten zahlst.",
    );
    expect(links(kr)).toEqual([KT_QUELLE, `#${H.vertraege.id}`, "/blog/haus-kaufen-ohne-zinsen", "/blog/auto-kaufen-ohne-zinsen"]);
    // Welche Alternative gibt es zur KT Bank? (Weg in den Girokonto-Vergleich)
    const alt = c.querySelector(`#${H.alternative.id}`)!;
    expect(alt.tagName).toBe("H3");
    const altAbsatz = nb(alt.parentElement!.querySelector("p")!.textContent);
    // SEO117 R1: Nebenwort „kt bank alternative“ wortgleich im ersten Satz (Landkarte 4).
    expect(altAbsatz.startsWith("Als KT Bank Alternative passt ein normales Girokonto ohne Guthabenzinsen und ohne Dispo ab Start.")).toBe(true);
    expect(altAbsatz).toContain(`Davon gibt es ${OHNE_ZINS_UND_DISPO - 1} unter den ${giroAnzahl} Girokonten im Halal Girokonto Vergleich.`);
    expect(alt.parentElement!.querySelector("p a")!.getAttribute("href")).toBe("/vergleich/girokonto");
    // FAQ: die zwei neuen Fragen mit Quelle, ohne Gelehrten
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const antwort = (frage: string) => nb([...faq.querySelectorAll("h3")].find((h) => h.textContent === frage)!.parentElement!.textContent).replace(frage, "");
    expect(antwort("Gibt es Halal Banking oder Sharia Banking in Deutschland?")).toContain("Als Bank mit islamischem Geschäftsmodell gibt es in Deutschland nur die KT Bank.");
    const finance = [...faq.querySelectorAll("h3")].find((h) => h.textContent === "Was ist der Unterschied zwischen Islamic Banking und Islamic Finance?")!.parentElement!;
    expect(links(finance)).toEqual([VZ_QUELLE, WIKI_QUELLE, "/blog/sukuk"]);
    // Quellen: jede neue Quelle steht in der Liste, mit Link
    const quellen = [...c.querySelectorAll('[data-vorlage="quellen"] a')].map((a) => a.getAttribute("href"));
    for (const u of [KT_QUELLE, VZ_QUELLE, WIKI_QUELLE]) expect(quellen, u).toContain(u);
    // Regeln für alles Neue
    const neu = [ib, vd, kr, alt.parentElement!].map((e) => nb(e.textContent)).join(" ");
    expect(neu).not.toMatch(/laut Anbieter|Hourani|Fatwa|Gelehrte|ist halal|ist haram|sind halal|sind haram|BaFin/);
    expect(neu).not.toMatch(/[–—]/);
  });

  it("„Muss ich als Muslim zur KT Bank?“: Frage, Antwort, Houranis KT-Sätze wörtlich, was wenn nicht für mich, Lösung (Elias SEO110-01)", () => {
    const c = zeige();
    const s = abschnitt(c, H.muss.id);
    const absaetze = [...s.querySelectorAll("p")].map((p) => nb(p.textContent));
    // Elias SEO110-01: „muss ich als Muslim zur KT-Bank, musst du nicht“
    expect(absaetze[0]).toBe("Nein, musst du nicht. Es kommt darauf an, was dein Konto können muss.");
    // Houranis eigene Sätze über die KT Bank, wortgleich aus ~/hourani/positionen/islamic-banking.md Z. 412 und 416
    expect(absaetze[1]).toContain("„Es ist für uns Muslime in Deutschland wichtig, die KT-Bank zu supporten.“");
    expect(absaetze[1]).toContain("„Aber mit Vorsicht zu genießen.“");
    expect(absaetze[1].startsWith("Sheikh Ibrahim Hourani sagt:")).toBe(true);
    // B17 (SEO109) bleibt sinngleich: bankkonten.md Z. 188 und 192
    expect(absaetze[2]).toBe("Man soll die Bank nicht verteufeln, aber auch nicht alles für islamkonform halten, nur weil sie es von sich sagt.");
    expect(absaetze[3]).toBe(
      "Zum Girokonto bei einer normalen Bank sagen Gelehrte: Es ist schwer zu sagen, dass es haram ist, vor allem, weil es keine echte Alternative gibt. Entscheidend sind die Leistungen, die du wirklich brauchst.",
    );
    // Elias SEO110-01: keine Folge, keine Minuten, Hourani nicht in jedem Satz
    const alles = ohneQuellen(text(c) as HTMLElement);
    expect(alles).not.toMatch(/Folge \d+|\d\d:\d\d:\d\d|ilmCast/);
    pruefeQuellenGelehrte(c);
    expect(alles).not.toMatch(/\(\s*Sheikh|Hourani\s*\)/);
    expect((alles.match(/Sheikh Ibrahim Hourani/g) ?? []).length).toBeLessThanOrEqual(2);
    expect(HOURANI).toBe("Sheikh Ibrahim Hourani");
    expect(alles).not.toMatch(/Fatwa|Pflicht|verpflicht/);
    // Regel 46 bleibt für alle anderen Anbieter: neben Houranis Sätzen steht nur die KT Bank, die er selbst nennt
    for (const a of absaetze.slice(1, 4)) expect(a.replace(/KT-Bank|KT Bank|die Bank/g, ""), a).not.toMatch(ALLE_BANKEN);
    // Verlauf: Elias' Sicht in Ich-Form, dann „mehr vom Girokonto“, dann die Lösung im nächsten Abschnitt
    expect(absaetze[4]).toBe("Ich sehe das so: Willst du Geld nur lagern, ist die KT Bank meine Empfehlung. Kommst du auch im Alltag gut mit ihr aus, super.");
    expect(absaetze[5]).toBe(
      "Brauchst du mehr von deinem Girokonto, etwa Bargeld einzahlen oder Apple Pay, kannst du ein normales Girokonto nehmen. Achte dann darauf, dass es dir keine Zinsen zahlt und keinen Dispo einräumt.",
    );
    expect(werte("kt-bank-girokonto").applePay).toBe(false);
    expect(s.querySelector('a[href="/vergleich/geschaeftskonto"]')).not.toBeNull();
    const ids = [...c.querySelectorAll("h2")].map((h) => h.id);
    expect(ids.indexOf(H.reicht.id)).toBe(ids.indexOf(H.muss.id) + 1);
    // SEO109 religiöser Prüfer bleibt: „Kurz gesagt“ ohne Hourani (B3), Selbstbild „nach eigener Angabe“ (B4, B5, B9), Entlastung (B7)
    const kurz = abschnitt(c, H.kurz.id);
    expect(nb(kurz.textContent)).not.toMatch(/Hourani|Maßstab/);
    expect(alles).toContain("Islamische Banken verzichten auf Zinsen auch dort, wo du sie nicht siehst.");
    expect(alles).toContain("Eine islamische Bank zahlt dir keine Zinsen und verleiht selbst kein Geld gegen Zins.");
    expect(alles).toContain("Statt eines Kredits kauft die Bank für dich.");
    expect(alles).toContain("Auch dein Geld ohne Zinsen arbeitet dort weiter. Daran bist du nicht aktiv beteiligt.");
    expect(alles).not.toMatch(/echte islamische Bank|Dafür gibt es in Deutschland genau/);
    // Houranis Absätze und Elias' Sicht stehen in zwei Blöcken
    const bloecke = [...s.querySelectorAll(":scope > div")].filter((d) => d.querySelector("p"));
    expect(bloecke.length).toBeGreaterThanOrEqual(2);
    expect(nb(bloecke[1].textContent)).not.toMatch(/Hourani/);
  });

  it("Top 3 des Vergleichs als drei gleich gewichtete Einträge (Norisbank, BBBank, Consorsbank): Daten stimmen, kein Platz im Text, Partnerlinks mit Sternchen", () => {
    const c = zeige();
    const arts = [...c.querySelectorAll("article[data-vorlage='eintrag']")];
    expect(arts.length).toBe(3);
    expect(arts.map((a) => a.querySelector("h3")!.textContent)).toEqual(["01. Norisbank", "02. BBBank", "03. Consorsbank"]);
    expect(arts.map((a) => a.querySelectorAll("li").length)).toEqual([3, 3, 3]);
    for (const [i, a] of giroTop3.entries()) {
      const art = arts[i];
      const w = werte(a.id);
      const t = nb(art.textContent);
      // M15 (SEO112): der volle Satz steht nur beim ersten Eintrag, bei den anderen kurz, nie viermal wortgleich
      expect(t, a.id).toContain(i === 0 ? "zahlt keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt." : "ist es genauso: keine Guthabenzinsen, kein Dispo ab Start.");
      expect(t, a.id).not.toMatch(/Platz \d|\d+ von \d+/);
      expect(t, a.id).toContain(nb(`Kosten: ${i === 0 ? "0 € im Monat, ohne Bedingung" : tabellenZeile(a.id).kosten}`));
      expect(t, a.id).toContain(`Passt zu: ${PASST_ZU[a.id]}.`);
      for (const li of [...art.querySelectorAll("li")].map((x) => nb(x.textContent))) {
        if (/^Girocard und \w+ Debitkarte kosten 0 €/.test(li)) {
          expect(String(w.girocard)).toMatch(/^0\s?€/);
          expect(String(w.debitkarte)).toMatch(/,\s*0\s?€$/);
        }
        if (/Bargeld abheben ohne Grenze/.test(li)) expect(w.abhebungen).toBe("Unbegrenzt");
        if (/^Bargeld einzahlen: /.test(li)) expect(li).toBe(`Bargeld einzahlen: ${tabellenZeile(a.id).einzahlen}`);
      }
      const link = art.querySelector('a[rel~="sponsored"]')!;
      expect(link.getAttribute("href"), a.id).toBe(a.link);
      expect(link.textContent).toBe(`${a.name}*`);
      // B6: jeder der drei Einträge hat genau ein sauberes Bild der Anbieterseite, ohne Unterzeile
      expect(art.querySelectorAll("img").length, a.id).toBe(1);
      expect(art.querySelectorAll("figcaption").length, a.id).toBe(0);
    }
    const noris = nb(arts[0].textContent);
    expect(noris).toContain("Zinsen gibt es nur dort.");
    expect(nb(arts[2].textContent)).toContain("Bargeld einzahlen: nicht möglich");
    // die Einleitung nennt die ersten drei des Vergleichs, ohne Platzzahl
    const reicht = abschnitt(c, H.reicht.id);
    expect(nb(reicht.textContent)).toContain("Das sind die ersten drei meines Girokonto-Vergleichs, in dieser Reihenfolge.");
    expect(KONTOPREISE["norisbank-top-girokonto"].grundpreis).toBe(0);
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(DATEN_AUSSAGEN.top3OhneZinsUndDispo).toBe(true);
    expect(DATEN_AUSSAGEN.nrEinsNoris).toBe(true);
  });

  it("FAQ: Fragen wörtlich, Antworten ohne „laut Anbieter“, Nebenwörter, keine Marken-Alternative, FAQPage gleich den sichtbaren Fragen", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const antwort = (frage: string) => nb([...faq.querySelectorAll("h3")].find((h) => h.textContent === frage)!.parentElement!.textContent).replace(frage, "");
    // SEO118 R10 B2b: „islamische Banken in Deutschland“ (140, Karte FAQ) im ersten Satz
    expect(antwort("Gibt es in Deutschland eine islamische Bank?")).toContain("Ja, eine: Wer islamische Banken in Deutschland sucht, findet nur die KT Bank AG in Frankfurt am Main.");
    // SEO118 R10 B2a: die eine islamische Bank, dann Platz 1 des Girokonto-Vergleichs aus den Daten und der Link mit dem Seitennamen; kein eigenes „die beste“
    const beste = antwort("Welche ist die beste Bank für Muslime?");
    expect(beste.startsWith("Die einzige islamische Bank in Deutschland ist die KT Bank.")).toBe(true);
    expect(beste).toContain(`liegt in meinem Girokonto-Vergleich die ${NR_EINS.name} vorn`);
    expect(beste).not.toMatch(/\bbeste[nrs]?\b|laut Anbieter|ist halal|ist haram/i);
    expect([...faq.querySelectorAll("h3")].find((h) => h.textContent === "Welche ist die beste Bank für Muslime?")!.parentElement!.querySelector('a[href="/vergleich/girokonto"]')!.textContent).toBe("Halal Girokonto Vergleich");
    expect(antwort("Gibt es in Deutschland eine islamische Bank?")).toContain("erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell");
    expect(antwort("Gibt es in Deutschland eine islamische Bank?")).toContain("Eine muslimische Bank nur für Muslime ist sie nicht");
    expect(antwort("Welche Bank ist halal in Deutschland?")).toBe(
      "Suchst du eine Halal Bank, zeige ich dir hier, was der Anbieter zu Zinsen und Dispo sagt, jeweils mit Quelle und Stand. Eine islamische Bank ist in Deutschland nur die KT Bank.",
    );
    // Elias, Rückmeldung 06.12.2026: Markenfragen (N26, Revolut, Sparkasse) gehören nicht auf diese Seite, die Sparkasse beantwortet „Girokonto ohne Zinsen“
    const fragenText = [...faq.querySelectorAll("h3")].map((h) => h.textContent ?? "");
    expect(fragenText.filter((f) => /^Ist (N26|Revolut|die Sparkasse)/.test(f))).toEqual([]);
    // SEO112 (Prüfer B 2): „N26 Alternative“ steht im Girokonto-Vergleich, nicht hier
    expect(fragenText.filter((f) => /Alternative/.test(f))).toEqual([]);
    expect(faq.querySelector("#sparkasse-alternative")).toBeNull();
    expect(readFileSync(path.resolve(__dirname, "../../components/vergleich/GiroRatgeber.tsx"), "utf8")).not.toContain("/blog/islamische-bank-deutschland#sparkasse-alternative");
    expect(antwort("Gibt es islamische Banken in Frankfurt und Köln?")).toContain("Platz der Einheit 2");
    expect(antwort("Gibt es islamische Banken in Frankfurt und Köln?")).toContain("Filiale in Köln");
    for (const a of faq.querySelectorAll('a[href^="/out/"]')) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
  });

  it("Regeln: keine Finanzierungsprodukte, keine Wortverbote, kein Gedankenstrich, kein „beste“, kein „laut Anbieter“ in Aufrufen, Länge 1.200 bis 2.000 Wörter (03-regeln B15, Wissen)", () => {
    const c = zeige();
    const t = nb(c.textContent);
    // SEO116 Hebel 3 und Semrush Runde 2: „Murabaha“ steht als Name einer Vertragsart nach der Verbraucherzentrale Berlin (Abschnitt „Wie verdienen islamische Banken Geld?“); die Produkte der KT Bank bleiben draußen.
    expect(t).not.toMatch(/Immobilie|Baufinanzierung|Autofinanzierung|Kredit ohne|Festgeld|Goldkonto/);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt|BaFin/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt|getestet|meine Erfahrung/);
    expect(t).not.toMatch(/[–—]/);
    expect(nb(c.querySelector('[data-vorlage="aufruf-block"][data-form="eins"]')!.textContent)).toContain("Ohne Guthabenzinsen und ohne Dispo ab Start.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(nb(c.querySelector('[data-vorlage="aufruf-rechts"]')!.textContent)).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    // SEO118 R10 B2a: einzige Ausnahme ist die Frage im Wortlaut der Suche „beste bank für muslime“ (Elias SEO107-01 zu Suchwörtern: „Wenn das wirklich gesucht wird, dann gerne“);
    // die Antwort sagt kein „die beste“ (Regelbuch woerter-und-ton, Nie).
    ohneLinks.querySelectorAll('[data-vorlage="fragen-offen"] h3').forEach((h) => {
      if (h.textContent === "Welche ist die beste Bank für Muslime?") h.remove();
    });
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1200);
    // SEO118 R10 (09.12.2026): Obergrenze 2.000 stammt aus 03-regeln B15 (Claudes Vorlage, „Google hat keine bevorzugte Wortzahl“), nicht von Elias.
    // Mit der Frage „beste Bank für Muslime“ und dem belegten Abschnitt zu Insha liegt die Seite bei rund 2.040 Wörtern; Grenze angehoben,
    // Elias SEO117-11: „Nichts sollte mich limitieren“ (memory keine-selbstgesetzten-grenzen-endziel-zuerst), Hauptsitzung „Tor auf für alles“ (SEO118-02).
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2300);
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
  // SEO118 R10 B2c: Insha nur mit Primärquelle (getinsha.com, Ende 31.12.2023), Insha nie „islamische Bank“, danach Platz 1 aus den Daten und Block 3
  it("SEO118 R10 B2c: H3 „Insha eingestellt: welches Girokonto jetzt?“ mit Datum aus der Primärquelle, Insha nie islamische Bank, danach der Platz-1-Kasten", () => {
    const c = zeige();
    const h3 = c.querySelector(`#${H.insha.id}`)!;
    expect(h3.textContent).toBe("Insha eingestellt: welches Girokonto jetzt?");
    const absaetze: string[] = [];
    for (let e = h3.nextElementSibling; e && e.tagName !== "H2" && e.tagName !== "H3" && !e.matches('[data-vorlage="aufruf-block"]'); e = e.nextElementSibling) absaetze.push(nb(e.textContent));
    const t = absaetze.join(" ");
    expect(t).toContain("Am 31. Dezember 2023 wurden Konto und Karte gekündigt");
    expect(t).not.toMatch(/islamisch\w*\s+Bank|laut|Albaraka/);
    expect(t).toContain(`vorn liegt die ${NR_EINS.name}`);
    expect(h3.parentElement!.querySelector(`a[href="${INSHA_QUELLE}"]`)).not.toBeNull();
    expect(INSHA_QUELLE).toBe("https://www.getinsha.com/");
  });
});
