import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import IslamischeBankDeutschland, {
  BUNDESBANK_QUELLE,
  DATEN_AUSSAGEN,
  H,
  KT_ETHIKRAT_QUELLE,
  KT_QUELLE,
  KT_SEITE,
  KT_SEITE_ANKER,
  META,
  TITEL,
  TITLE_TAG,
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
import { KT_EINZIGE_QUELLE, zinsKurz } from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO, karteMitPreis } from "./bankZeilen";
import { pruefeBilderUndLinks, nbsp } from "./musterPruefung";

const dateiDa = (src: string) => existsSync(path.resolve(__dirname, "../../../public", src.replace(/^\//, "")));
const nb = nbsp;
const ANDERE_BANKEN = /Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse|meine Bank|Haspa/;
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));

/**
 * SEO107 Nacht, Bau-Helfer G1 (06.12.2026): /blog/islamische-bank-deutschland nach Bauzettel 1 (06-bauzettel-bank-und-kt.md) und Elias' Wortlaut vom 06.12. Z. 8.
 * Hauptwort vorn, Antwort im ersten Absatz, Elias' Denkordnung der Abschnitte, KI-Fragen wörtlich als Überschrift, Tabelle KT Bank gegen Norisbank aus den Daten,
 * nur die KT Bank heißt „islamische Bank“ (Elias SEO100-06), Abschnitt „Muss ich als Muslim zur KT Bank?“ ohne Urteil, Pflicht und Gelehrte.
 * Die von Hand geschriebenen Werte werden gegen die Daten geprüft, damit sie nicht still veralten.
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

  it("Titel: Title und H1 beginnen wortgleich mit dem Hauptwort, Jahr nur in der H1, keine andere Bank im Titel, Title unter 60, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(TITLE_TAG).toBe("Islamische Bank Deutschland: Es gibt nur eine, die KT Bank");
    expect(TITEL).toBe("Islamische Bank Deutschland 2026: Es gibt nur eine, die KT Bank");
    expect(TITLE_TAG.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(TITEL.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(META.startsWith("Islamische Bank Deutschland")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG).not.toMatch(/2026/);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    for (const t of [TITEL, TITLE_TAG, META]) {
      expect(t, t).not.toMatch(ANDERE_BANKEN);
      expect(t, t).not.toMatch(/\d+ (weitere|andere|normale)\s(Konten|Banken)/);
    }
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Bankkonto / ${TITEL}`);
    expect(document.querySelector('meta[property="og:image"]')!.getAttribute("content")).toBe("https://finanzmuslim.com/bilder/blog/titelbild-f-bild.jpg");
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 06\.12\.2026/);
  });

  it("Antwort zuerst: der erste Absatz nennt die eine islamische Bank mit Namen und Zahl, unter 300 Zeichen, Link auf die Selbstaussage der Bank", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    expect(nb(erste.textContent)).toBe(
      `Eine islamische Bank gibt es in Deutschland genau einmal: die KT Bank in Frankfurt. Sie verzichtet nach eigener Angabe auf verzinslichen Geldverleih. Für dein Alltagskonto liegt in meinem Vergleich von ${giroAnzahl} Konten trotzdem die Norisbank vorn.`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(DATEN_AUSSAGEN.nrEinsNoris).toBe(true);
    expect(giroReihe[0].name).toBe("Norisbank");
    const links = [...erste.querySelectorAll("a")];
    expect(links.map((a) => a.getAttribute("href"))).toEqual([KT_QUELLE]);
    expect(links[0].getAttribute("rel")).toBe("noopener noreferrer");
    // Satz für Satz: wo „islamische Bank“ steht, steht keine andere Bank
    const saetze = nb(erste.textContent).split(/(?<=[.!?])\s+/);
    expect(saetze.filter((s) => /islamisch\w* Bank/.test(s)).join(" ")).not.toMatch(ANDERE_BANKEN);
  });

  it("drei Blöcke top3, match, eins; Block 1 nach „Kurz gesagt“ und vor der ersten Antwort-H2, Knopftexte, Ziele, danach kein Aufruf, genau ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.gibtEs.id}`)!)).toBe(true);
    expect(nb(bloecke[0].textContent)).toContain(`Meine Top 3 Konten aus ${giroAnzahl}`);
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
    // Block 2 steht unter der Tabelle, zwischen je zwei Blöcken liegt eine H2 (R1.41)
    expect(folgt(c.querySelector(`#${H.tabelle.id}`)!, bloecke[1])).toBe(true);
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

  it("Überschriften: die H2 in Elias' Denkordnung, die KI-Fragen wörtlich, der erste Satz unter jeder Frage-H2 unter 300 Zeichen", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Kurz gesagt",
      "Gibt es in Deutschland eine islamische Bank?",
      "Was macht die KT Bank zur islamischen Bank?",
      "Wie unterscheiden sich KT Bank und Norisbank?",
      "Wo liegt die KT Bank im Vergleich?",
      "Muss ich als Muslim zur KT Bank?",
      "Für wen passt die KT Bank?",
      "Welches Konto passt für den Alltag?",
      "Häufige Fragen",
    ]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      const satz = nb(p.textContent).split(/(?<=[.!?:])\s+/)[0];
      expect(satz.length, satz).toBeLessThan(300);
    }
    const h3 = [...c.querySelectorAll("section > h3, h3[id]")].map((h) => h.textContent);
    for (const t of ["Muslimische Bank: nur für Muslime?", "Kann ich ein normales Konto ohne Zinsen nutzen?", "Was ist dann der Unterschied?"]) expect(h3).toContain(t);
    // Elias Z. 8: H2 mit einem Antwortsatz, dann erst die normalen Konten, dann der Unterschied; die Halal-H2 gibt es nicht mehr, die Frage steht in der FAQ
    const was = abschnitt(c, H.was.id);
    expect(nb(was.querySelector("p")!.textContent)).toBe("Die KT Bank verleiht nach eigener Angabe kein Geld gegen Zins.");
    const reihe = [...was.querySelectorAll("h2, h3")].map((h) => h.textContent);
    expect(reihe).toEqual(["Was macht die KT Bank zur islamischen Bank?", "Kann ich ein normales Konto ohne Zinsen nutzen?", "Was ist dann der Unterschied?"]);
    expect(folgt(c.querySelector(`#${H.normal.id}`)!, c.querySelector(`#${H.unterschied.id}`)!)).toBe(true);
    expect(c.querySelector("#welche-bank-ist-halal")).toBeNull();
    const fragen = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(fragen).toEqual([
      "Welche Bank ist halal in Deutschland?",
      "Ist N26 halal?",
      "Ist Revolut halal?",
      "Ist die Sparkasse islamisch?",
      "Was ist eine gute N26 Alternative für Muslime ohne Zinsen?",
      "Kann ich die KT Bank als Hauptkonto nutzen?",
      "Wo lege ich Geld an, wenn mein Konto keine Zinsen bringt?",
      "Gibt es islamische Banken in Frankfurt und Köln?",
      "Gibt es mehrere islamische Banken in Deutschland?",
    ]);
  });

  it("nur die KT Bank heißt „islamische Bank“: in keinem Satz, der das sagt, steht eine andere Bank; nicht in Überschrift, Tabelle, Bildern und Schema", () => {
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
      // innerhalb des Abschnitts: Sätze, die „islamische Bank“ sagen, nennen keine andere Bank
      for (const s of teile.join(" ").split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(s)) expect(s, s).not.toMatch(ANDERE_BANKEN);
    }
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      const sichtbar = nb(e.textContent);
      if (e.closest("table")) {
        expect(sichtbar, "Tabelle").not.toMatch(/islamisch\w* Bank/i);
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

  it("Zahlen: „x von 57“ wird über den Code gezählt (Felder zinsfreiAbStart und keinDispoAbStart „gut“), nicht getippt; Platz der KT Bank und Platz 1 aus den Daten", () => {
    const c = zeige();
    const selbst = girokontoAnzeige.filter((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut").length;
    expect(OHNE_ZINS_UND_DISPO).toBe(selbst);
    expect(giroAnzahl).toBe(girokontoAnzeige.length);
    const t = nb(c.textContent);
    expect(t).toContain(`Bei ${selbst} der ${giroAnzahl} Konten in meinem Vergleich`);
    expect(t).toContain(`Bei ${selbst} der ${giroAnzahl} Konten in meinem Vergleich zahlt der Anbieter laut eigener Angabe keine Guthabenzinsen und räumt dir ab Start keinen Dispo ein.`);
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(t).toContain(`Nach den allgemeinen Kriterien liegt die KT Bank in meinem Vergleich auf Platz ${platz} von ${giroAnzahl}.`);
    expect(t).toContain(`Die Norisbank liegt auf Platz 1, die KT Bank auf Platz ${platz}.`);
  });

  it("„Was macht die KT Bank zur islamischen Bank?“: die Sätze der Bank wörtlich mit Link, Ethikrat, Bundesbank als Sachsatz mit Link", () => {
    const c = zeige();
    const s = abschnitt(c, H.was.id);
    const t = nb(s.textContent);
    // Reihenfolge: normale Konten (48 von 57), dann der Unterschied (Bundesbank, Daran bist du nicht aktiv beteiligt), dann die Sätze der Bank
    expect(t.indexOf("Bei ")).toBeLessThan(t.indexOf("Der Unterschied liegt hinter deinem Konto"));
    expect(t.indexOf("Daran bist du nicht aktiv beteiligt")).toBeLessThan(t.indexOf("„konsequenter"));
    expect(t.indexOf("„konsequenter")).toBeLessThan(t.indexOf("Ein Ethikrat prüft"));
    expect(t).toContain("„konsequenter Verzicht auf verzinslichen Geldverleih (auf Arabisch ‚Riba‘)“");
    expect(t).toContain("„Die KT Bank AG verleiht kein Geld gegen Zins, sondern finanziert für ihre Kunden den Erwerb von Konsum- oder Investitionsgütern.“");
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    expect(links).toEqual(["/blog/girokonto-ohne-zinsen", BUNDESBANK_QUELLE, KT_QUELLE, KT_ETHIKRAT_QUELLE]);
    for (const a of s.querySelectorAll("a[href^=http]")) expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    expect(t).toContain("„Dazu kauft die KT Bank AG das entsprechende Gut direkt vom Händler und verkauft es mit einem individuell vereinbarten Finanzierungsaufschlag an den Kunden weiter.“");
    expect(t).toContain("„Auf Grund der Islamkonformität können wir keine festgelegten Renditen für die Einlagen zusagen.“");
    expect(t).toContain("Der Unterschied liegt hinter deinem Konto: Normale Banken finanzieren sich laut der Deutschen Bundesbank zum Teil mit den Einlagen ihrer Kunden und vergeben Kredite mit einem Kreditzins.");
    expect(t).toContain("Auch wenn du selbst keine Zinsen bekommst, arbeitet die Bank mit dem Geld auf deinem Konto weiter. Daran bist du nicht aktiv beteiligt. Die KT Bank sagt öffentlich, dass sie auf Geldverleih gegen Zins verzichtet.");
    const bb = [...s.querySelectorAll("p")].filter((p) => /Der Unterschied liegt hinter deinem Konto|Auch wenn du selbst/.test(p.textContent ?? "")).map((p) => nb(p.textContent)).join(" ");
    expect(bb).not.toMatch(/halal|haram|erlaubt|verboten/i);
    // neutral: keine Wertung der normalen Banken
    expect(t).not.toMatch(/Wucher|ausbeut|schlecht|böse|Sünde/i);
    // „erste und einzige“ nur wörtlich nach der Seite der Bank (Geschäftskonto-Seite, gelesen 06.12.2026)
    const gibtEs = abschnitt(c, H.gibtEs.id);
    expect(nb(gibtEs.textContent)).toContain("„Als erste und einzige Bank in Deutschland und in der Eurozone mit islamkonformem Geschäftsmodell“");
    expect([...gibtEs.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toContain(KT_EINZIGE_QUELLE);
  });

  it("Tabelle: echte HTML-Tabelle, wischbar, KT Bank und Norisbank, Werte aus den Daten (Kontoführung, Zinsen laut Anbieter, Karte, Apple Pay, Abheben, Einzahlen, App, Filialen, Platz)", () => {
    const c = zeige();
    const tabelle = abschnitt(c, H.tabelle.id).querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Merkmal", "KT Bank", "Norisbank"]);
    expect(tabelle.closest("figure")!.querySelector("div")!.className).toContain("overflow-x-auto");
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));
    expect([...zeilen.keys()]).toEqual([
      "Kontoführung",
      "Zinsen aufs Guthaben laut Anbieter",
      "Dispo",
      "Girocard",
      "Mastercard",
      "Apple Pay und Google Pay",
      "Bargeld abheben",
      "Bargeld einzahlen",
      "App-Bewertung (App Store)",
      "Filialen",
      "Platz im Vergleich",
    ]);
    const kt = werte("kt-bank-girokonto");
    const noris = werte("norisbank-top-girokonto");
    expect(zeilen.get("Kontoführung")).toEqual([`${String(kt.kontofuehrung).replace(/\s?€/, " €")} im Monat`, `${String(noris.kontofuehrung).replace(/\s?€/, " €")} im Monat`]);
    expect(zeilen.get("Zinsen aufs Guthaben laut Anbieter")).toEqual([zinsKurz("kt-bank-girokonto"), zinsKurz("norisbank-top-girokonto")]);
    expect(kt.zinsfreiAbStart).toBe("gut");
    expect(noris.zinsfreiAbStart).toBe("gut");
    expect(zeilen.get("Dispo")).toEqual(["keiner ab Start", "keiner ab Start"]);
    expect(kt.keinDispoAbStart).toBe("gut");
    expect(noris.keinDispoAbStart).toBe("gut");
    expect(zeilen.get("Girocard")).toEqual(["keine", String(noris.girocard).replace(/\s?€/, " €")]);
    expect(String(kt.girocard)).not.toMatch(/^\d/);
    // Kreditkartenpreis der KT Bank aus den Daten (Auftrag G1): 2,50 € im Monat, das ist 30 € im Jahr wie auf der Seite der Bank
    expect(kt.debitkarte).toBe("Mastercard, 2,50€");
    expect(zeilen.get("Mastercard")).toEqual(["Mastercard 2,50 € im Monat", "Mastercard 0 €"]);
    expect(nb(karteMitPreis("kt-bank-girokonto"))).toBe("Mastercard 2,50 € im Monat");
    expect(Math.round(2.5 * 12)).toBe(30);
    expect(zeilen.get("Apple Pay und Google Pay")).toEqual([kt.applePay ? "ja" : "nein", noris.applePay ? "ja" : "nein"]);
    expect(zeilen.get("Bargeld abheben")).toEqual([`${kt.abhebungen} im Monat`, noris.abhebungen === "Unbegrenzt" ? "unbegrenzt" : "?"]);
    expect(zeilen.get("Bargeld einzahlen")![0].startsWith("nicht möglich")).toBe(kt.bargeldEinzahlen === "nicht möglich");
    expect(zeilen.get("Bargeld einzahlen")![1]).toBe("kostenlos an Automaten der Deutschen Bank");
    // Google Play war am 06.12.2026 nicht lesbar: nur der App Store steht in der Tabelle (Prüfung P1 Fund 4, Entscheid Hauptsitzung)
    expect(zeilen.get("App-Bewertung (App Store)")).toEqual([String(kt.appIos), String(noris.appIos)]);
    expect(zeilen.get("Filialen")).toEqual([kt.filialen ? "ja" : "nein", noris.filialen ? "ja" : "nein"]);
    const platzKt = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(zeilen.get("Platz im Vergleich")).toEqual([`${platzKt} von ${giroAnzahl}`, `1 von ${giroAnzahl}`]);
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand 06.12.2026.");
  });

  it("„Wo liegt die KT Bank im Vergleich?“: nur Sachsätze aus den Daten, keine Abwertung, kein „mau“", () => {
    const c = zeige();
    const t = nb(abschnitt(c, H.platz.id).textContent);
    const kt = werte("kt-bank-girokonto");
    expect(t).toContain("Der Vergleich rechnet das islamische Konzept nicht mit.");
    if (!kt.applePay) expect(t).toContain("Apple Pay und Google Pay gibt es nicht");
    expect(t).toContain(`kostenlos abheben kannst du nur ${kt.abhebungen} Mal im Monat`);
    if (kt.bargeldEinzahlen === "nicht möglich") expect(t).toContain("Bargeld einzahlen geht nicht");
    expect(t).toContain("Die Karte kostet 2,50 € im Monat");
    expect(t).toContain(`Die App steht im App Store bei ${kt.appIos} (Stand 06.12.2026).`);
    expect(t).toContain("Ihr Konto zahlt laut Bank keine Guthabenzinsen, und einen Dispo gibt es nicht.");
    expect(DATEN_AUSSAGEN.ktOhneZinsUndDispo).toBe(true);
    expect(nb(c.textContent)).not.toMatch(/Android|Google Play/);
    expect(t).not.toMatch(/mau|schwach|schlecht|enttäusch/i);
  });

  it("„Muss ich als Muslim zur KT Bank?“: Elias' Ich-Form, ohne halal, haram, Pflicht, erlaubt, verboten, Gelehrte", () => {
    const c = zeige();
    const s = abschnitt(c, H.muss.id);
    const t = nb(s.textContent);
    expect(t).toContain("Ich sehe das so: Nur weil es eine einzige islamische Bank gibt, musst du sie nicht nehmen.");
    expect(t).toContain("Viele normale Konten kannst du laut Anbieter ohne Zinsen nutzen.");
    expect(t.replace(H.muss.text, "")).not.toMatch(/halal|haram|Pflicht|verpflicht|erlaubt|verboten|Gelehrt|Hourani|Sheikh|Fatwa|Scharia|Shariah/i);
    expect(s.querySelectorAll("a").length).toBe(0);
    // der Abschnitt „Für wen passt die KT Bank?“ trägt die Empfehlung aus Elias' Wort und die Links
    const fuer = abschnitt(c, H.fuerWen.id);
    expect(nb(fuer.textContent)).toContain("Dann ist sie meine Empfehlung.");
    expect(fuer.querySelector(`a[href="${KT_SEITE}"]`)!.textContent).toBe(KT_SEITE_ANKER);
    expect(fuer.querySelector('a[href="/vergleich/geschaeftskonto"]')).not.toBeNull();
    expect(nb(fuer.textContent)).not.toMatch(/halal|haram|Pflicht|erlaubt|verboten|Gelehrt/i);
  });

  it("Die KT Bank: Platz ohne Begründung, Karte und Filialen wie die Bank, „Welche Bank ist halal?“ nur mit Angaben der Bank", () => {
    const c = zeige();
    const gibtEs = nb(abschnitt(c, H.gibtEs.id).textContent);
    // Filialen nach der Filial-Seite der Bank (06.12.2026): vier Städte, kein Mannheim
    expect(KT_FILIALEN_QUELLE).toBe("https://www.kt-bank.de/kundenservice/filialen/");
    for (const s of KT_FILIALEN) expect(gibtEs).toContain(s);
    expect(nb(c.textContent)).not.toMatch(/Mannheim/);
    expect(werte("kt-bank-girokonto").filialen).toBe(true);
    expect(gibtEs).toContain("Ihre Muttergesellschaft ist laut Bank das Kuwait Finance House, seit 1977 am Markt.");
    // „Welche Bank ist halal in Deutschland?“ steht nur noch in der FAQ, ohne Urteil (Entscheid Hauptsitzung, Prüfung P1 Fund 8)
    const frage = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Welche Bank ist halal in Deutschland?")!;
    const antwort = nb(frage.parentElement!.textContent).replace("Welche Bank ist halal in Deutschland?", "");
    expect(antwort).toBe("Ein Halal-Urteil über einzelne Banken gebe ich nicht ab. Eine islamische Bank ist in Deutschland nur die KT Bank. Bei den anderen zeige ich dir, was der Anbieter zu Zinsen und Dispo sagt.");
    expect(nb(c.textContent)).not.toMatch(/Die Karte kostet 30 € im Jahr/);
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
    // die sechs langen Einträge der alten Fassung sind weg (Bauzettel 1, Abschnitt 11)
    for (const n of ["BBBank", "Consorsbank", "DKB"]) expect(c.querySelector(`article#${n.toLowerCase()}`)).toBeNull();
  });

  it("FAQ: Fragen wörtlich, Antworten nur laut Anbieter, Zinssätze aus den Daten, FAQPage gleich den sichtbaren Fragen", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const antworten = [...faq.querySelectorAll("h3")].map((h) => nb(h.parentElement!.textContent));
    const n26 = girokontoAnzeige.find((a) => a.id === "n26-standard")!;
    const revolut = girokontoAnzeige.find((a) => a.id === "revolut-standard")!;
    expect(antworten[1]).toContain(zinsHinweis("girokonto", n26)!);
    expect(antworten[2]).toContain(zinsHinweis("girokonto", revolut)!);
    // jede Zinsaussage trägt „laut Anbieter“ (Prüfung P1 Fund 5); die Sätze in zinsHinweise.ts bleiben unverändert
    expect(antworten[1]).toContain("Laut Anbieter gilt bei N26");
    expect(antworten[2]).toContain("Laut Anbieter gilt bei Revolut");
    expect(antworten[3]).toContain("Nein. Nur die KT Bank nennt sich islamische Bank.");
    expect(antworten[3]).toContain("Hamburger Sparkasse");
    expect(antworten[3]).toContain("Bei deiner Sparkasse kann es anders sein");
    expect(antworten[4]).toContain(`Die Norisbank* liegt in meinem Vergleich auf Platz 1 von ${giroAnzahl}.`);
    expect(antworten[4]).toContain("laut Anbieter keine Guthabenzinsen");
    expect(faq.querySelectorAll('a[href="/blog/girokonto-ohne-zinsen"]').length).toBe(1);
    expect(antworten[7]).toContain("Platz der Einheit 2");
    expect(antworten[8]).toContain("erste und einzige Bank in Deutschland mit islamkonformem Geschäftsmodell");
    for (const a of faq.querySelectorAll('a[href^="/out/"]')) expect(a.getAttribute("rel")).toBe("sponsored nofollow");
  });

  it("Regeln: kein Gelehrter und keine Finanzierung, keine Wortverbote, kein Gedankenstrich, kein Prüf-Jargon, Länge 1.200 bis 2.000 Wörter", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Gelehrt|Hourani|Sheikh|Fatwa|Islamgelehrt/);
    expect(t).not.toMatch(/Immobilie|Baufinanzierung|Autofinanzierung|Kredit ohne|Murabaha|Festgeld|Goldkonto/);
    expect(t).not.toMatch(/Bußgeld|Geldwäsche|Mängel|Sonderbeauftragt/);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt|getestet|meine Erfahrung/);
    expect(t).not.toMatch(/[–—]/);
    // Zinsen nur „laut Anbieter“: Block 3, Schlusstitel und rechte Karte (Prüfung P1 Fund 5)
    expect(nb(c.querySelector('[data-vorlage="aufruf-block"][data-form="eins"]')!.textContent)).toContain("Laut Anbieter ohne Guthabenzinsen, Dispo nur auf Antrag.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toContain("Ein Bankkonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo");
    expect(nb(c.querySelector('[data-vorlage="aufruf-rechts"]')!.textContent)).toContain("laut Anbieter ohne Guthabenzinsen");
    // höchstens zwei Glieder in den Reihen (Prüfung P1 Fund 20)
    expect(t).toContain("Bei Karte und Bargeld liegen sie auseinander.");
    expect(t).toContain("wenn du Geld nur lagern willst und eine islamische Bank möchtest. Dann ist sie meine Empfehlung.");
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    // „beste“ nie in einem Satz des Beitrags (Linktexte tragen den Titel der Zielseite, 05-system Regel 27, und zählen nicht)
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1200);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2000);
  });

  it("Links: jedes Ziel steht in den Routen (bis auf die neue Adresse der KT-Bank-Seite), jeder Partnerlink in partnerLinks.ts, Linktext gleich Titel, Bilder mit Alt-Text", () => {
    const c = zeige();
    pruefeBilderUndLinks(c);
    for (const a of c.querySelectorAll("a[href]")) {
      const href = a.getAttribute("href")!;
      if (/^(https?:|#|mailto:)/.test(href)) continue;
      const pfad = href.split(/[?#]/)[0];
      expect(pfad, href).not.toBe("/blog/islamische-bank-deutschland");
      if (pfad.startsWith("/out/")) {
        expect(findPartnerLink(pfad.slice(5)), href).toBeTruthy();
        expect(a.getAttribute("rel"), href).toBe("sponsored nofollow");
      } else expect(ROUTEN.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href^="#"]')) {
      const id = a.getAttribute("href")!.slice(1);
      if (id) expect(c.querySelector(`[id="${id}"]`), id).not.toBeNull();
    }
    // Money Page im ersten Drittel: der Link auf den Girokonto-Vergleich steht vor der Mitte des Textes
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/girokonto");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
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
