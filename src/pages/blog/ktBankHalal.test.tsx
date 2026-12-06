import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import KtBankHalal, { BEWERTUNGEN, H, KT_QUELLEN, META, PFAD, TITEL, TITLE_TAG } from "./KtBankHalal";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { readFileSync } from "fs";
import path from "path";
import { zinsKurz } from "./bankDaten";
import { KT_FILIALEN, KT_FILIALEN_QUELLE } from "./bankZeilen";
import { nbsp, pruefeBilderUndLinks } from "./musterPruefung";

const nb = nbsp;
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));

/**
 * SEO107 Nacht, Bau-Helfer G1 (06.12.2026): /blog/kt-bank-erfahrungen (Datei KtBankHalal.tsx) nach Bauzettel 2 (06-bauzettel-bank-und-kt.md) und Elias' Wortlaut vom 06.12.
 * Anbieter-Beitrag Erfahrungen: Schnitt je Quelle im ersten Absatz, Kundenstimmen mit Quelle und Datum (höchstens drei Zitate je Quelle, unter 25 Wörtern, ohne Namen),
 * Kosten aus den Daten, BaFin nur als Sachangabe mit Link, Halal nur als Satz der Bank, keine Ich-Erfahrung (Elias hat kein Konto).
 */
describe("/blog/kt-bank-erfahrungen (KtBankHalal)", () => {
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
        <KtBankHalal />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("Titel: Title und H1 beginnen mit dem Hauptwort „KT Bank Erfahrungen“, Title unter 60 Zeichen, ein Doppelpunkt, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(PFAD).toBe("/blog/kt-bank-erfahrungen");
    expect(TITLE_TAG).toBe("KT Bank Erfahrungen 2026: Girokonto, Kosten, Finanzierung");
    expect(TITEL).toBe("KT Bank Erfahrungen 2026: was Kunden über Girokonto, App und Kosten sagen");
    expect(TITLE_TAG.startsWith("KT Bank Erfahrungen")).toBe(true);
    expect(TITEL.startsWith("KT Bank Erfahrungen")).toBe(true);
    expect(META.startsWith("KT Bank Erfahrungen")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG.split(":").length - 1).toBeLessThanOrEqual(1);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 05\.12\.2026.*Aktualisiert 06\.12\.2026/);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/getestet|meine Erfahrung/);
  });

  it("Antwort zuerst: erster Absatz mit Schnitt und Zahl je Quelle, Stand, Zins laut Bank und Platz aus den Daten, Links auf die Quellen", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(nb(erste.textContent)).toBe(
      `KT Bank Erfahrungen: Im App Store hat die KT Bank 3,7 von 5 Sternen aus 218 Bewertungen, bei Trustpilot 4,0 aus 1.242 (Stand 06.12.2026). Zinsen aufs Guthaben zahlt sie laut Bank nicht. In meinem Vergleich von ${giroAnzahl} Girokonten liegt sie auf Platz ${platz}.`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(BEWERTUNGEN.appStore).toEqual({ note: "3,7", anzahl: "218" });
    expect(BEWERTUNGEN.trustpilot.note).toBe("4,0");
    expect(BEWERTUNGEN.trustpilot.anzahl).toBe("1.242");
    expect([...erste.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.appStore, KT_QUELLEN.trustpilot]);
    // die Daten führen die KT Bank ohne Guthabenzinsen
    expect(werte("kt-bank-girokonto").zinsfreiAbStart).toBe("gut");
    // kein Google-Play-Wert, solange die Seite nicht lesbar war
    expect(nb(erste.textContent)).not.toMatch(/Google Play/);
  });

  it("drei Blöcke top3, match, eins; Block 1 nach „Kurz gesagt“ und vor der ersten Antwort-H2; zwischen je zwei Blöcken eine H2; danach kein Aufruf; ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["top3", "match", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(folgt(c.querySelector(`#${H.kurz.id}`)!, bloecke[0])).toBe(true);
    expect(folgt(bloecke[0], c.querySelector(`#${H.kunden.id}`)!)).toBe(true);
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
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    // die KT Bank hat keinen Partnerlink: kein Aufruf führt zu ihr
    expect(girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.link).toBeUndefined();
    for (const a of c.querySelectorAll('a[rel~="sponsored"]')) expect(a.getAttribute("href")).not.toMatch(/kt-bank/);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe(giroReihe[0].link);
    }
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften in Bauzettel-Folge, „Ist die KT Bank halal?“ wörtlich, FAQ in fester Folge", () => {
    const c = zeige();
    expect([...text(c).querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt",
      "Was sagen Kunden über die KT Bank?",
      "Wie gut ist die KT Bank App?",
      "Was kostet das Girokonto der KT Bank?",
      "Wie eröffne ich ein Girokonto bei der KT Bank?",
      "Ist mein Geld bei der KT Bank sicher?",
      "Was hat die BaFin zur KT Bank veröffentlicht?",
      "Ist die KT Bank halal?",
      "Wie funktioniert die Finanzierung bei der KT Bank?",
      "Für wen passt die KT Bank?",
      "Welche Alternativen zur KT Bank gibt es?",
      "Häufige Fragen",
    ]);
    // geprüft von nurEineIslamischeBank.test.ts: H.kuveyt muss als Überschrift bestehen
    expect(H.kuveyt.text).toBe("Wer steht hinter der KT Bank?");
    expect([...c.querySelectorAll("h3[id]")].map((h) => h.textContent)).toEqual(["Was Kunden loben", "Was Kunden kritisieren", "Wer steht hinter der KT Bank?"]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toEqual([
      "Ist die KT Bank seriös?",
      "Wie gut ist die KT Bank bei Trustpilot?",
      "Hat die KT Bank Filialen?",
      "Hat die KT Bank eine Kreditkarte?",
      "Hat die KT Bank Apple Pay?",
      "Kann ich die KT Bank als Zweitkonto behalten?",
      "Hat die KT Bank ein Festgeld?",
      "Hat die KT Bank ein Goldkonto?",
    ]);
  });

  it("Kundenstimmen: Tabelle mit Schnitt und Zahl je Quelle, Zitate mit Datum unter 25 Wörtern, höchstens drei je Quelle, keine Namen", () => {
    const c = zeige();
    const s = abschnitt(c, H.kunden.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Quelle", "Schnitt", "Zahl"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));
    expect(zeilen.get("App Store")).toEqual(["3,7 von 5", "218 Bewertungen"]);
    expect(zeilen.get("Trustpilot")).toEqual(["4,0 von 5", "1.242 Bewertungen"]);
    expect(zeilen.get("Finanztip")).toEqual(["keine Gesamtnote", "28 Berichte: 54 % positiv, 43 % negativ"]);
    expect(zeilen.get("Bankingcheck")).toEqual(["3,2 von 5", "24 Bewertungen"]);
    expect(zeilen.get("Finanzfluss (Redaktion)")![0]).toBe("Note 2,7, befriedigend");
    expect(Number(BEWERTUNGEN.finanztip.positiv)).toBe(54);
    // 15 von 28 positiv, 12 von 28 negativ (Finanztip)
    expect(Math.round((15 / 28) * 100)).toBe(54);
    expect(Math.round((12 / 28) * 100)).toBe(43);
    const quelle = nb(tabelle.closest("figure")!.textContent);
    expect(quelle).toContain("Abruf am 06.12.2026");
    expect([...tabelle.closest("figure")!.querySelectorAll("figcaption a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.appStore, KT_QUELLEN.trustpilot, KT_QUELLEN.finanztip, KT_QUELLEN.bankingcheck, KT_QUELLEN.finanzfluss]);
    const t = nb(s.textContent);
    expect(t).toContain("Trustpilot zeigt zwei Lager: 61 % der Bewertungen geben fünf Sterne, 22 % einen Stern.");
    expect(t).toContain("nicht repräsentativ");
    expect(t).toContain("Laut Trustpilot antwortet die Bank auf 88 % der negativen Bewertungen, meist innerhalb einer Woche.");
    // Zitate: genau diese, jedes unter 25 Wörtern, je Quelle höchstens drei, mit Datum im selben Absatz
    const zitate = [...t.matchAll(/„([^“]+)“/g)].map((m) => m[1]).filter((z) => !/^Girokonto ohne Mindesteingang$/.test(z) && z !== "Was Kunden kritisieren");
    expect(zitate).toEqual([
      "Die Mitarbeiter sind sehr engagiert und arbeiten professionell.",
      "Arbeiten und wichtige Erledigungen bleiben wochenlang liegen.",
      "Eröffnen Sie auf keinen Fall ein Konto bei der KT BANK online …",
      "Ich habe 3 Wochen alles versucht ein Girokonto zu eröffnen.",
    ]);
    for (const z of zitate) expect(z.split(/\s+/).length, z).toBeLessThan(25);
    const finanztipZitate = [...s.querySelectorAll("p")].filter((p) => /Bei Finanztip schreibt ein Kunde/.test(nb(p.textContent)));
    expect(finanztipZitate.length).toBeLessThanOrEqual(3);
    for (const p of finanztipZitate) expect(nb(p.textContent)).toMatch(/\d\d\.\d\d\.\d{4}: „/);
    // Datum zu jedem Zitat, kein Name einer Person
    for (const p of s.querySelectorAll("p")) {
      if (!/„/.test(p.textContent ?? "") || /Girokonto ohne Mindesteingang/.test(p.textContent ?? "")) continue;
      expect(nb(p.textContent), nb(p.textContent)).toMatch(/\d\d\.\d\d\.\d{4}/);
    }
    expect(t).not.toMatch(/\b(Herr|Frau)\b|@/);
    // Links zu den Quellen
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const q of [KT_QUELLEN.appStore, KT_QUELLEN.trustpilot, KT_QUELLEN.trustpilotEinSterne, KT_QUELLEN.finanztip]) expect(links).toContain(q);
  });

  it("App: Zahl aus dem App Store, kein Google-Play-Wert, neue App seit 26.10.2026 mit Link, Lob und Kritik von 2022 mit Jahr", () => {
    const c = zeige();
    const s = abschnitt(c, H.app.id);
    const t = nb(s.textContent);
    expect(t).toContain("bei 3,7 von 5 Sternen aus 218 Bewertungen");
    expect(t).toContain("Bewertungen bei Google Play konnte ich am 06.12.2026 nicht abrufen.");
    expect(t).not.toMatch(/Android/);
    // Prüfung P1 Fund 6: neue App seit 26.10.2026, ältere Stimmen mit Jahr, jüngere Stimmen mit Datum
    expect(t).toContain("Am 26.10.2026 hat die Bank laut App Store eine überarbeitete App veröffentlicht (Version 8.0). Ein Teil der Bewertungen stammt aus der Zeit davor.");
    expect(t).toContain("Vor der neuen App lobten Nutzer im App Store 2022, dass die App übersichtlich ist und du dich mit dem Fingerabdruck anmeldest.");
    expect(t).toContain("Eine Rezension vom 21.12.2023 kritisiert, dass sich Daueraufträge nicht anlegen lassen.");
    expect(t).toContain("Eine Rezension vom 27.10.2026 nennt sie schick und einfach.");
    expect(t).toContain("Eine vom 28.10.2026 nennt sie schöner, vermisst aber das automatische Ergänzen der IBAN.");
    expect(t).toContain("Rezensionen vom 02.11.2026 und 30.11.2026 berichten, dass die App hängt oder sich nicht öffnen lässt.");
    expect(t).toContain("bewirbt die Bank die neue App unter anderem mit dem Verwalten von Daueraufträgen.");
    expect(s.querySelectorAll(`a[href="${KT_QUELLEN.appStore}"]`).length).toBeGreaterThanOrEqual(2);
    expect(s.querySelector(`a[href="${KT_QUELLEN.girokonto}"]`)).not.toBeNull();
  });

  it("Kosten: Tabelle nur KT Bank, Werte aus den Daten; Karte 30 € im Jahr = 2,50 € im Monat; Abheben, Einzahlen, Überweisen nach der Bank", () => {
    const c = zeige();
    const s = abschnitt(c, H.kosten.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Merkmal", "KT Bank"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]));
    const kt = werte("kt-bank-girokonto");
    expect([...zeilen.keys()]).toEqual(["Kontoführung", "Zinsen aufs Guthaben laut Anbieter", "Dispo", "Girocard", "Mastercard", "Apple Pay und Google Pay", "Bargeld abheben", "Bargeld einzahlen", "Platz im Vergleich"]);
    expect(zeilen.get("Kontoführung")).toBe(`${String(kt.kontofuehrung).replace(/\s?€/, " €")} im Monat`);
    expect(zeilen.get("Zinsen aufs Guthaben laut Anbieter")).toBe(zinsKurz("kt-bank-girokonto"));
    expect(kt.zinsfreiAbStart).toBe("gut");
    expect(zeilen.get("Dispo")).toBe("keiner ab Start");
    expect(kt.keinDispoAbStart).toBe("gut");
    expect(zeilen.get("Girocard")).toBe("keine");
    expect(String(kt.girocard)).not.toMatch(/^\d/);
    expect(kt.debitkarte).toBe("Mastercard, 2,50€");
    expect(zeilen.get("Mastercard")).toBe("Mastercard 2,50 € im Monat");
    expect(Math.round(2.5 * 12)).toBe(30);
    expect(zeilen.get("Apple Pay und Google Pay")).toBe(kt.applePay ? "ja" : "nein");
    expect(zeilen.get("Bargeld abheben")).toBe(`${kt.abhebungen} im Monat`);
    expect(zeilen.get("Bargeld einzahlen")!.startsWith("nicht möglich")).toBe(kt.bargeldEinzahlen === "nicht möglich");
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(zeilen.get("Platz im Vergleich")).toBe(`${platz} von ${giroAnzahl}`);
    const t = nb(s.textContent);
    expect(t).toContain("Die Mastercard kostet laut Preis- und Leistungsverzeichnis der Bank 30 € im Jahr. Das sind 2,50 € im Monat. Die virtuelle Karte kostet nichts.");
    expect(t).toContain("Drei Bargeldauszahlungen im Monat in Euro sind kostenfrei, jede weitere kostet 3,00 €.");
    expect(t).toContain("Bargeld einzahlen geht nicht.");
    expect(t).toContain("Beim Einsatz in einer Fremdwährung kostet das 1,50 %.");
    expect(kt.abhebungen).toBe("3");
    expect(s.querySelector(`a[href="${KT_QUELLEN.plv}"]`)).not.toBeNull();
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand 06.12.2026.");
  });

  it("Konto eröffnen und Sicherheit: nur Angaben der Bank, Beteiligungskonto getrennt, Filialen nach der Filial-Seite der Bank", () => {
    const c = zeige();
    const e = nb(abschnitt(c, H.eroeffnen.id).textContent);
    expect(e).toContain("Video-Ident");
    expect(e).toContain("Konto-Ident");
    expect(e).toContain("Kontowechselservice");
    expect(e).not.toMatch(/Mannheim/);
    const sicher = abschnitt(c, H.sicher.id);
    const t = nb(sicher.textContent);
    expect(t).toContain("bis 100.000 € je Kunde gesichert");
    expect(t).toContain("„Das KT BeteiligungsKonto unterliegt nicht der gesetzlichen Einlagensicherung.“");
    // Prüfung P1 Fund 1 und 17: nur, was die Seiten der Bank selbst sagen (Über uns, Islamic Banking); Verivox nur noch in der FAQ
    expect([...sicher.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.informationsbogen, KT_QUELLEN.beteiligungskonto, KT_QUELLEN.ueberUns, KT_QUELLEN.islamicBanking]);
    expect(t).toContain("ein Unternehmen der Kuveyt Türk Beteiligungsbank A.Ş. Deren Hauptgesellschafter ist mit über 58 Prozent das Kuwait Finance House.");
    expect(t).toContain("nennt die Bank das Kuwait Finance House ihre Muttergesellschaft, seit 1977 am Markt.");
    expect(nb(c.textContent)).not.toMatch(/hundertprozentig|1\. Juli 2015|Katılım Bankası aus Istanbul/);
    expect([...KT_FILIALEN]).toEqual(["Berlin", "Frankfurt", "Köln", "München"]);
    expect(KT_FILIALEN_QUELLE).toBe("https://www.kt-bank.de/kundenservice/filialen/");
    const faq = nb(c.querySelector('[data-vorlage="fragen-offen"]')!.textContent);
    expect(faq).toContain("Filialen in Berlin, Frankfurt, Köln und München");
    expect(faq).not.toMatch(/Mannheim/);
    // FAQ „Ist die KT Bank seriös?“ (Prüfung P1 Fund 2 und 3): Lizenz nur mit Jahr und Verivox-Datum, Einlagensicherung genau mit der Ausnahme
    expect(faq).toContain("Die BaFin erteilte ihr 2015 die Vollbanklizenz, laut einem Verivox-Bericht vom 31.03.2015.");
    expect(faq).toContain("Guthaben auf dem GiroKonto (Informationsbogen) und im FestgeldKonto sind laut Bank bis 100.000 € über die Entschädigungseinrichtung deutscher Banken gesichert.");
    expect(faq).toContain("Das BeteiligungsKonto ist laut Bank nicht gesetzlich gesichert.");
    expect(faq).not.toContain("Einlagen sind bis 100.000 €");
    const seriös = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Ist die KT Bank seriös?")!.parentElement!;
    expect([...seriös.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.verivox, KT_QUELLEN.informationsbogen, KT_QUELLEN.festgeld, KT_QUELLEN.beteiligungskonto]);
    const knoten = [...document.head.querySelectorAll('script[type="application/ld+json"]')].flatMap((x) => {
      const j = JSON.parse(x.textContent ?? "[]");
      return (Array.isArray(j) ? j : [j]).flatMap((k) => k["@graph"] ?? [k]);
    });
    const schema = JSON.stringify(knoten.find((k) => k["@type"] === "FAQPage"));
    expect(schema).toContain("Das BeteiligungsKonto ist laut Bank nicht gesetzlich gesichert.");
    expect(schema).not.toMatch(/1\. Juli 2015|Einlagen sind bis/);
  });

  it("BaFin: nur Sachangaben der drei BaFin-Meldungen mit Link und Datum, keine Wertung", () => {
    const c = zeige();
    const s = abschnitt(c, H.bafin.id);
    const t = nb(s.textContent);
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.bafin2026, KT_QUELLEN.bafin2025, KT_QUELLEN.bafin2023]);
    for (const a of s.querySelectorAll("a")) expect(a.getAttribute("href")).toMatch(/^https:\/\/www\.bafin\.de\//);
    expect([...s.querySelectorAll("a")].map((a) => a.textContent)).toEqual(["Meldung vom 18.11.2026", "Meldung vom 23.01.2025", "Meldung vom 24.11.2023"]);
    expect(t).toContain("zwei Bußgelder fest: 140.000 € wegen Verstößen gegen das Geldwäschegesetz und 11.000 €");
    expect(t).toContain("seit dem 14.10.2026 rechtskräftig");
    expect(t).toContain("Die beiden Bußgeldbescheide sind laut BaFin seit dem 22.05.2026 und dem 04.09.2026 rechtskräftig.");
    expect(t).toContain("Dazu ordnete die BaFin 2023 an, dass die Bank zusätzliche Eigenmittel vorhält, bis die organisatorischen Mängel beseitigt sind.");
    expect(t).not.toMatch(/\\n/);
    expect(t).toContain("30 Bußgelder von je 20.000 € festgesetzt, zusammen 600.000 €");
    expect(30 * 20000).toBe(600000);
    expect(t).toContain("Ein Bußgeld über 7.500 €");
    expect(t).not.toMatch(/Skandal|Betrug|betrüg|Vorsicht|Warnung|Finger weg|unseriös|gefährlich|kriminell/i);
    // die Seite sagt nicht, was daraus für den Leser folgt
    expect(t).not.toMatch(/du solltest|rate ich|empfehle ich|Das bedeutet für dich/);
  });

  it("Halal: nur ein Satz mit Link auf die Bank-Seite, kein eigenes Urteil, keine Namen von Gelehrten, keine doppelten Texte", () => {
    const c = zeige();
    const s = abschnitt(c, H.halal.id);
    const t = nb(s.textContent);
    expect(t).toContain("Ein Urteil fälle ich hier nicht. Wie die Bank selbst ihr Modell beschreibt, steht im Beitrag Islamische Bank Deutschland.");
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/blog/islamische-bank-deutschland"]);
    expect(s.querySelector('a[href="/blog/islamische-bank-deutschland"]')!.textContent).toBe("Islamische Bank Deutschland");
    expect(s.querySelectorAll("p").length).toBe(1);
    expect(t.replace(H.halal.text, "")).not.toMatch(/Hourani|Sheikh|Fatwa|Tabtaba|Al-Harbi|Abdulsalam|Odabaşı|Gelehrt/);
    // Prüfung P1 Fund 18: Riba-Zitat, Ethikrat und das zweite Finanzierungszitat stehen nur auf der Bank-Seite
    expect(nb(c.textContent)).not.toMatch(/Riba|Ethikrat|AAOIFI|Dazu kauft die KT Bank AG/);
    // „islamische Bank“ steht nirgends zusammen mit einer anderen Bank (Elias SEO100-06)
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(satz)) expect(satz, satz).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse/);
    }
  });

  it("Finanzierung: Kundenstimmen zuerst, Selbstaussage der Bank in einem Satz, Zins-Rezension vom 02.01.2026 mit Antwort der Bank, Festgeld und Goldkonto nur mit Link auf die Seite der Bank", () => {
    const c = zeige();
    const s = abschnitt(c, H.finanzierung.id);
    const t = nb(s.textContent);
    expect(nb(s.querySelector("p")!.textContent)).toMatch(/^Zu den Finanzierungen gehen die Erfahrungen auseinander\./);
    expect(t.indexOf("27.03.2026")).toBeLessThan(t.indexOf("„Die KT Bank AG verleiht kein Geld gegen Zins"));
    expect(t).toContain("Eine Rezension auf Trustpilot vom 02.01.2026 trägt den Titel „Die nehmen Zinsen“. Die Bank antwortet am 24.03.2026, sie arbeite nicht mit Zinsen im klassischen Sinn, sondern mit einem von Anfang an festen Finanzierungsaufschlag.");
    expect(t).toContain("„Die KT Bank AG verleiht kein Geld gegen Zins, sondern finanziert für ihre Kunden den Erwerb von Konsum- oder Investitionsgütern.“");
    expect(s.querySelector(`a[href="${KT_QUELLEN.islamicBanking}"]`)).not.toBeNull();
    expect(t).not.toMatch(/Murabaha|Tawarruq/);
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    expect(faq.querySelector(`a[href="${KT_QUELLEN.festgeld}"]`)).not.toBeNull();
    expect(faq.querySelector(`a[href="${KT_QUELLEN.goldkonto}"]`)).not.toBeNull();
    const f = nb(faq.textContent);
    expect(f).toContain("ab 1.000 € mit Laufzeiten von 3 bis 60 Monaten");
    expect(f).toContain("schon ab 1 €");
    expect(f).toContain("Eine Lieferung ist ab 10 g möglich.");
  });

  it("Für wen: Elias' Empfehlung wörtlich aus seinem Wort, Zweitkonto, Geschäftskonto-Vergleich verlinkt", () => {
    const c = zeige();
    const s = abschnitt(c, H.fuerWen.id);
    const t = nb(s.textContent);
    expect(t).toContain("Die KT Bank passt, wenn du Geld nur lagern willst und eine islamische Bank möchtest. Dann ist sie meine Empfehlung.");
    expect(t).toContain(`Als Hauptkonto fehlt dir einiges: Apple Pay und Google Pay gibt es nicht, und kostenlos abheben kannst du nur ${werte("kt-bank-girokonto").abhebungen} Mal im Monat.`);
    expect(werte("kt-bank-girokonto").applePay).toBe(false);
    expect(s.querySelector('a[href="/vergleich/geschaeftskonto"]')).not.toBeNull();
    expect(t).not.toMatch(/halal|haram|Pflicht|erlaubt|verboten|Gelehrt/i);
  });

  it("Alternativen: Norisbank Platz 1 aus den Daten mit Partnerlink, Platz 2 und 3 nur mit Namen; keine Bedingung verschwiegen", () => {
    const c = zeige();
    const s = abschnitt(c, H.alternativen.id);
    const t = nb(s.textContent);
    const noris = werte("norisbank-top-girokonto");
    expect(giroReihe[0].name).toBe("Norisbank");
    expect(t).toContain(`liegt in meinem Vergleich auf Platz 1 von ${giroAnzahl}`);
    expect(t).toContain("Das Konto kostet 0 € im Monat.");
    expect(String(noris.kontofuehrung)).toMatch(/^0\s?€/);
    expect(t).toContain("Sie zahlt laut Anbieter keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.");
    expect(noris.zinsfreiAbStart).toBe("gut");
    expect(noris.keinDispoAbStart).toBe("gut");
    expect(noris.abhebungen).toBe("Unbegrenzt");
    expect(noris.applePay).toBe(true);
    expect(String(noris.bargeldEinzahlen)).toMatch(/Deutschen Bank/);
    expect(t).toContain(`Auf Platz 2 und 3 folgen ${giroReihe[1].name}`);
    expect(t).not.toContain("Beide zahlen laut Anbieter");
    const link = s.querySelector('a[rel~="sponsored"]')!;
    expect(link.getAttribute("href")).toBe("/out/norisbank");
    expect(link.textContent).toBe("Norisbank*");
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(s.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/girokonto");
  });

  it("Regeln: keine Ich-Erfahrung, keine Wortverbote, kein Gedankenstrich, kein Prüf-Jargon, Länge 1.800 bis 2.800 Wörter", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/getestet|meine Erfahrung|meine Erfahrungen|ich habe das Konto|mein Konto bei der KT/i);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    expect(t).toContain("Ich habe kein Konto bei der KT Bank.");
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    // Block 3, Schluss und rechte Karte: Zinsen nur „laut Anbieter“ (Prüfung P1 Fund 5)
    expect(nb(c.querySelector('[data-vorlage="aufruf-block"][data-form="eins"]')!.textContent)).toContain("Laut Anbieter ohne Guthabenzinsen, Dispo nur auf Antrag.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toContain("Ein Girokonto, laut Anbieter ohne Guthabenzinsen und ohne eingeräumten Dispo");
    expect(nb(c.querySelector('[data-vorlage="aufruf-rechts"]')!.textContent)).toContain("laut Anbieter ohne Guthabenzinsen");
    // keine Zinsaussage ohne „laut Bank“, „laut Anbieter“ oder „nach eigener Angabe“ im selben Satz
    for (const e of text(c).querySelectorAll("p, li")) {
      if (e.closest("table, aside") || e.querySelector("p")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) {
        if (/Guthabenzins|Zinsen aufs Guthaben|keine Zinsen/.test(satz) && !/laut Bank|laut Anbieter|nach eigener Angabe|laut Rezension/.test(satz)) expect.fail(`Zins ohne Quelle: ${satz}`);
      }
    }
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1800);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2800);
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, Linktext gleich Titel, Money Page im ersten Drittel, Bilder mit Alt-Text", () => {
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
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/girokonto");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
  });

  it("Handy: kein Absatz und kein Listenpunkt über 240 Zeichen (der erste Absatz bis 300); Schema: BlogPosting, FAQPage gleich den sichtbaren Fragen, Brotkrumen", () => {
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
    expect(knoten.find((k) => k["@type"] === "ItemList")).toBeUndefined();
    const sichtbar = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent);
    expect(typ("FAQPage").mainEntity.map((q: { name: string }) => q.name)).toEqual(sichtbar);
    expect(typ("BreadcrumbList").itemListElement.map((e: { name: string }) => e.name)).toEqual(["Start", "Blog", TITEL]);
  });
});
