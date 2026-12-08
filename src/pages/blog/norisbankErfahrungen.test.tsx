import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import NorisbankErfahrungen, { BEWERTUNGEN, H, META, NB_QUELLEN, NORIS_ID, PFAD, TITEL, TITLE_TAG } from "./NorisbankErfahrungen";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { zinsHinweis } from "@/data/zinsHinweise";
import { readFileSync } from "fs";
import path from "path";
import { zinsKurz } from "./bankDaten";
import { OHNE_ZINS_UND_DISPO } from "./bankZeilen";
import { nbsp, pruefeBilderUndLinks } from "./musterPruefung";

const nb = nbsp;
const werte = (id: string) => girokontoAnzeige.find((a) => a.id === id)!.werte as Record<string, unknown>;
/** Alle Pfade, die App.tsx als Route kennt (kein Link ins Leere). */
const ROUTEN = new Set([...readFileSync(path.resolve(__dirname, "../../App.tsx"), "utf8").matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
/** Seiten dieser Nacht, die App.tsx noch nicht kennt. SEO107 E3 (06.12.2026): leer, die Seite ist eingehängt. */
const NOCH_NICHT_EINGEHAENGT = new Set<string>([]);

/**
 * SEO107 Nacht, Bau-Helfer N1 (06.12.2026): /blog/norisbank-erfahrungen (Zeile N04), Art Anbieter-Beitrag Erfahrungen (05-system.md 3.3), im Aufbau von ktBankHalal.test.tsx.
 * Schnitt und Zahl je Quelle im ersten Absatz, Kundenstimmen mit Quelle und Datum (höchstens drei Zitate je Quelle, unter 25 Wörtern, ohne Namen),
 * Kosten aus den Daten, Zinsen nur laut Anbieter, kein Halal-Urteil, keine Prämie, keine „getestet“-Aussage, Aufrufe zur Norisbank (Platz 1).
 */
describe("/blog/norisbank-erfahrungen (NorisbankErfahrungen)", () => {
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
        <NorisbankErfahrungen />
      </MemoryRouter>,
    ).container;
  const text = (c: HTMLElement) => c.querySelector('[data-vorlage="beitragstext"]')!;
  const abschnitt = (c: HTMLElement, id: string) => c.querySelector(`#${id}`)!.closest("section")!;
  const folgt = (a: Element, b: Element) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);

  it("Titel: Title und H1 beginnen mit dem Hauptwort „Norisbank Erfahrungen“, Title unter 60 Zeichen, ein Doppelpunkt, eine H1, Meta 150 bis 160", () => {
    const c = zeige();
    expect(PFAD).toBe("/blog/norisbank-erfahrungen");
    expect(TITLE_TAG).toBe("Norisbank Erfahrungen 2026: Kosten, Zinsen, App und Kritik");
    expect(TITEL).toBe("Norisbank Erfahrungen 2026: was Kunden über Girokonto, App und Service sagen");
    expect(TITLE_TAG.startsWith("Norisbank Erfahrungen")).toBe(true);
    expect(TITEL.startsWith("Norisbank Erfahrungen")).toBe(true);
    expect(META.startsWith("Norisbank Erfahrungen")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThanOrEqual(60);
    expect(TITLE_TAG.split(":").length - 1).toBeLessThanOrEqual(1);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    expect(META.length).toBeGreaterThanOrEqual(150);
    expect(META.length).toBeLessThanOrEqual(160);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 06\.12\.2026.*Aktualisiert 08\.12\.2026/);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/getestet|meine Erfahrung/);
  });

  it("Antwort zuerst: erster Absatz mit Schnitt und Zahl je Quelle, Stand, Zins und Platz aus den Daten, Links auf die Quellen", () => {
    const c = zeige();
    const erste = text(c).querySelector("p")!;
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    const platz = giroReihe.findIndex((a) => a.id === NORIS_ID) + 1;
    expect(nb(erste.textContent)).toBe(
      `Norisbank Erfahrungen: Die App hat im App Store 4,6 von 5 Sternen aus 35.907 Bewertungen, die Bank bei Trustpilot 1,5 aus 2.907 (Stand 06.12.2026). Zinsen aufs Guthaben zahlt das Konto nicht. In meinem Vergleich von ${giroAnzahl} Girokonten liegt es auf Platz ${platz}.`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(BEWERTUNGEN.appStore).toEqual({ note: "4,6", anzahl: "35.907" });
    expect(BEWERTUNGEN.trustpilot.note).toBe("1,5");
    expect(BEWERTUNGEN.trustpilot.anzahl).toBe("2.907");
    expect([...erste.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.appStore, NB_QUELLEN.trustpilot]);
    // die Daten führen die Norisbank ohne Guthabenzinsen, und sie ist Platz 1
    expect(werte(NORIS_ID).zinsfreiAbStart).toBe("gut");
    expect(platz).toBe(1);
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
    // Block 3 und Schluss führen zur Norisbank selbst (Platz 1)
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${giroAnzahl} Konten: Norisbank`);
    // Elias SEO113-01: kein „laut Anbieter“ im Aufruf-Block und im Schluss, der Schluss ist ein Aufruf
    expect(nb(bloecke[2].textContent)).toContain("Ohne Guthabenzinsen und ohne Dispo ab Start.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe("/out/norisbank");
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    for (const k of [c.querySelector('[data-vorlage="aufruf-rechts"] a')!, c.querySelector('[data-vorlage="schluss-aufruf"] a')!]) {
      expect(k.textContent).toBe("Ich möchte starten");
      expect(k.getAttribute("href")).toBe("/out/norisbank");
      expect(k.getAttribute("rel")).toBe("sponsored nofollow");
    }
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften in fester Folge, jede H2 eine Frage (außer Kurz gesagt und Häufige Fragen), FAQ in fester Folge", () => {
    const c = zeige();
    const h2 = [...text(c).querySelectorAll("h2")].map((h) => h.textContent);
    expect(h2).toEqual([
      "Kurz gesagt",
      "Was sagen Kunden über die Norisbank?",
      "Wie gut ist die Norisbank App?",
      "Wie gut ist der Kundenservice der Norisbank?",
      "Was kostet das Girokonto der Norisbank?",
      "Wie schneidet die Norisbank bei Finanzfluss ab?",
      "Zahlt die Norisbank Zinsen aufs Guthaben?",
      "Wie eröffne ich ein Girokonto bei der Norisbank?",
      "Wie gut klappt der Kontowechsel zur Norisbank?",
      "Ist mein Geld bei der Norisbank sicher?",
      "Ist die Norisbank für Muslime geeignet?",
      "Für wen passt die Norisbank?",
      "Welche Alternativen zur Norisbank gibt es?",
      "Häufige Fragen",
      "Quellen",
    ]);
    for (const t of h2.slice(1, -2)) expect(t!.endsWith("?"), t!).toBe(true);
    // SEO116: die DM-Fragen zu Kosten, Geldeingang und Tagesgeld-Angebot als H3
    expect([...c.querySelectorAll("h3[id]")].map((h) => h.textContent)).toEqual([
      "Was Kunden loben",
      "Was Kunden kritisieren",
      "Ist die Norisbank wirklich kostenlos?",
      "Muss bei der Norisbank Geld eingehen?",
      "Was ist mit dem Tagesgeld-Angebot der Norisbank?",
    ]);
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toEqual([
      "Ist die Norisbank seriös?",
      "Wie gut ist die Norisbank bei Trustpilot?",
      "Hat die Norisbank Filialen?",
      "Hat die Norisbank Apple Pay?",
      "Kostet das Abheben im Ausland etwas?",
      "Hat die Norisbank einen Dispo?",
      "Kann ich bei der Norisbank ein Gemeinschaftskonto eröffnen?",
      "Gibt es bei der Norisbank eine Prämie für Neukunden?",
    ]);
  });

  it("Kundenstimmen: Tabelle mit Schnitt und Zahl je Quelle, Zitate mit Datum unter 25 Wörtern, höchstens drei je Quelle, keine Namen", () => {
    const c = zeige();
    const s = abschnitt(c, H.kunden.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Quelle", "Schnitt", "Zahl"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));
    expect(zeilen.get("App Store (App)")).toEqual(["4,6 von 5", "35.907 Bewertungen"]);
    expect(zeilen.get("Trustpilot")).toEqual(["1,5 von 5", "2.907 Bewertungen"]);
    expect(zeilen.get("Finanztip")).toEqual(["keine Gesamtnote", "318 Berichte: 32 % positiv, 65 % negativ"]);
    expect(zeilen.get("Bankingcheck")).toEqual(["4,7 von 5", "880 Bewertungen, 96 % Weiterempfehlung"]);
    expect(zeilen.get("Finanzfluss (Redaktion)")).toEqual(["Note 4,8, sehr gut", "Platz 1 von 58 Produkten in ihrer Liste „Girokonto“, Stand 01.12.2026"]);
    expect(zeilen.get("Kritische Anleger")).toEqual(["3,4 von 5", "45 Berichte, die neuesten von 2021"]);
    // 101 positiv, 11 neutral, 206 negativ von 318 (Finanztip)
    expect(101 + 11 + 206).toBe(318);
    expect(Math.round((101 / 318) * 100)).toBe(Number(BEWERTUNGEN.finanztip.positiv));
    expect(Math.round((206 / 318) * 100)).toBe(Number(BEWERTUNGEN.finanztip.negativ));
    const quelle = nb(tabelle.closest("figure")!.textContent);
    expect(quelle).toContain("Abruf am 06.12.2026");
    expect([...tabelle.closest("figure")!.querySelectorAll("figcaption a")].map((a) => a.getAttribute("href"))).toEqual([
      NB_QUELLEN.appStore,
      NB_QUELLEN.trustpilot,
      NB_QUELLEN.finanztip,
      NB_QUELLEN.bankingcheck,
      NB_QUELLEN.finanzfluss,
      NB_QUELLEN.kritischeAnleger,
    ]);
    const t = nb(s.textContent);
    expect(t).toContain("Ich zeige dir, was Kunden öffentlich schreiben, jeweils mit Quelle.");
    expect(t).not.toMatch(/Die Meinungen sind geteilt|weit auseinander|am weitesten|deutlich besser/);
    expect(t).toContain("Bei Trustpilot liegt der Schnitt bei 1,5 aus 2.907 Bewertungen: 77 % geben einen Stern und 10 % fünf Sterne. Bei Finanztip sind 65 % der 318 Berichte negativ.");
    expect(t).toContain("nicht repräsentativ");
    // Zitate: genau diese, jedes unter 25 Wörtern, je Quelle höchstens drei, mit Datum im selben Absatz
    const zitate = [...t.matchAll(/„([^“]+)“/g)].map((m) => m[1]).filter((z) => z !== "Girokonto" && z !== "Was Kunden kritisieren");
    expect(zitate).toEqual([
      "Die App ist bedienerfreundlich, die Funktionen übersichtlich dargestellt.",
      "Super Bank und Girokonto, bin nun mittlerweile mehr wie ein halbes Jahr dort und hatte nie Probleme.",
      "Komplizierter kann man ein Konto einfach nicht eröffnen.",
      "Kundenhotline hat Wartezeiten von über 20 Minuten!",
      "Man wird mehrfach weiterverbunden, zum Schluss wird einfach aufgelegt.",
      "Der Kundenservice dieser Bank ist aus meiner Sicht stark verbesserungswürdig.",
    ]);
    for (const z of zitate) expect(z.split(/\s+/).length, z).toBeLessThan(25);
    const finanztipZitate = zitate.filter((z) => /bedienerfreundlich|Komplizierter|Kundenhotline/.test(z));
    const trustpilotZitate = zitate.filter((z) => /Super Bank|weiterverbunden|Kundenservice dieser/.test(z));
    expect(finanztipZitate.length).toBeLessThanOrEqual(3);
    expect(trustpilotZitate.length).toBeLessThanOrEqual(3);
    // jedes Zitat steht in einem Absatz mit Datum
    for (const p of s.querySelectorAll("p")) {
      if (!/„/.test(p.textContent ?? "") || /Girokonto“/.test(p.textContent ?? "")) continue;
      expect(nb(p.textContent), nb(p.textContent)).toMatch(/\d\d\.\d\d\.\d{4}/);
    }
    expect(t).not.toMatch(/\b(Herr|Frau)\b|@/);
    // keine Prämie, kein Tagesgeld-Zins aus den Kundenberichten
    expect(t).not.toMatch(/Willkommensprämie|Wechselbonus|4 ?%|2,5 ?%/);
    const links = [...s.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const q of [NB_QUELLEN.appStore, NB_QUELLEN.trustpilot, NB_QUELLEN.trustpilotEinSterne, NB_QUELLEN.trustpilotFuenfSterne, NB_QUELLEN.finanztip]) expect(links).toContain(q);
  });

  it("App: Zahl aus dem App Store, kein Google-Play-Wert, Android-Zahl aus den Daten, Kritik und Lob mit Quelle", () => {
    const c = zeige();
    const t = nb(abschnitt(c, H.app.id).textContent);
    expect(t).toContain("bei 4,6 von 5 Sternen aus 35.907 Bewertungen");
    expect(t).toContain("Bewertungen bei Google Play konnte ich am 06.12.2026 nicht abrufen.");
    expect(t).toContain(`für die Android-App ${String(werte(NORIS_ID).appAndroid).replace(" / 5", "")} von 5`);
    expect(werte(NORIS_ID).appAndroid).toBe("4,4 / 5");
    expect(t).toContain("24.08.2026");
    expect(abschnitt(c, H.app.id).querySelector(`a[href="${NB_QUELLEN.appStore}"]`)).not.toBeNull();
  });

  it("Kosten: Tabelle nur Norisbank, Werte aus den Daten; Karten, Abheben, Einzahlen nach den Daten, Kontoführung laut Bank ohne Bedingung", () => {
    const c = zeige();
    const s = abschnitt(c, H.kosten.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Merkmal", "Norisbank"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]));
    const n = werte(NORIS_ID);
    expect([...zeilen.keys()]).toEqual(["Kontoführung", "Zinsen aufs Guthaben", "Dispo", "Girocard", "Mastercard", "Apple Pay und Google Pay", "Bargeld abheben", "Bargeld einzahlen"]);
    expect(nb(tabelle.textContent)).not.toMatch(/Platz|\bvon \d{2}\b/);
    expect(zeilen.get("Kontoführung")).toBe(`${String(n.kontofuehrung).replace(/\s?€/, " €")} im Monat`);
    expect(zeilen.get("Kontoführung")).toBe("0 € im Monat");
    expect(zeilen.get("Zinsen aufs Guthaben")).toBe(zinsKurz(NORIS_ID));
    expect(n.zinsfreiAbStart).toBe("gut");
    expect(zeilen.get("Dispo")).toBe("keiner ab Start");
    expect(n.keinDispoAbStart).toBe("gut");
    expect(zeilen.get("Girocard")).toBe("0 €");
    expect(n.girocard).toBe("0€");
    expect(n.debitkarte).toBe("Mastercard, 0€");
    expect(zeilen.get("Mastercard")).toBe("Mastercard 0 €");
    expect(zeilen.get("Apple Pay und Google Pay")).toBe(n.applePay ? "ja" : "nein");
    expect(zeilen.get("Bargeld abheben")).toBe(String(n.abhebungen).toLowerCase());
    expect(n.abhebungen).toBe("Unbegrenzt");
    expect(zeilen.get("Bargeld einzahlen")).toBe("kostenlos an Automaten der Deutschen Bank");
    expect(String(n.bargeldEinzahlen)).toMatch(/Deutschen Bank/);
    expect(zeilen.has("Platz im Vergleich")).toBe(false);
    const t = nb(s.textContent);
    expect(t).toContain("Das Top-Girokonto kostet 0 € im Monat.");
    expect(t).toContain("Bargeld abheben kannst du ohne Grenze kostenlos.");
    expect(t).toContain("Einzahlen kannst du kostenlos an Geldautomaten der Deutschen Bank mit Einzahlfunktion.");
    expect(n.sepaKostenlos).toBe(true);
    expect(t).toContain("SEPA-Überweisungen kosten laut meinem Vergleich nichts.");
    expect(s.querySelector(`a[href="${NB_QUELLEN.startseite}"]`)).not.toBeNull();
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Anbieter laut meinem Girokonto-Vergleich, Stand 06.12.2026.");
  });

  it("Zinsen, Eröffnen, Sicherheit: Zins mit dem Satz des Vergleichs, ohne „laut Anbieter“, Eröffnung nach den Daten, Einlagensicherung nach der Bank", () => {
    const c = zeige();
    const z = nb(abschnitt(c, H.zinsen.id).textContent);
    const satz = zinsHinweis("girokonto", girokontoAnzeige.find((a) => a.id === NORIS_ID)!);
    expect(satz).toBe("Zinsen gibt es nur auf dem Top-Zinskonto, einem eigenen Konto. Zahle dort nichts ein.");
    expect(z).toContain("Das Top-Girokonto zahlt keine Zinsen aufs Guthaben.");
    expect(z).toContain(satz!);
    expect(z).toContain("Finanzfluss führt das Top-Zinskonto als kostenloses Unterkonto mit Zinsen");
    expect(abschnitt(c, H.zinsen.id).querySelector('a[href="/blog/girokonto-ohne-zinsen"]')).not.toBeNull();
    const e = nb(abschnitt(c, H.eroeffnen.id).textContent);
    expect(werte(NORIS_ID).ident).toBe("Video-Ident, Post-Ident");
    expect(e).toContain("Video-Ident oder Post-Ident");
    expect(werte(NORIS_ID).kontowechsel).toBe(true);
    expect(e).toContain("Einen Kontowechselservice gibt es.");
    const s = abschnitt(c, H.sicher.id);
    const t = nb(s.textContent);
    expect(t).toContain("bis 100.000 € je Kunde gesichert");
    expect(t).toContain("Einen Betrag nennt sie dafür nicht");
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.sicherheit]);
  });

  it("Muslime: kein Urteil, nur Angaben des Anbieters; die Norisbank ist nie eine „islamische Bank“, Verweis auf die Bank-Seite", () => {
    const c = zeige();
    const s = abschnitt(c, H.muslime.id);
    const t = nb(s.textContent);
    expect(t).not.toContain("Halal-Urteil gebe ich nicht ab");
    expect(t).toContain("Das Top-Girokonto zahlt keine Zinsen aufs Guthaben.");
    expect(t).toContain("Die Norisbank ist eine normale Bank.");
    expect(t).not.toMatch(/halal|haram|Pflicht|erlaubt|verboten|Fatwa|Gelehrt|Hourani/i);
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual(["/blog/islamische-bank-deutschland"]);
    expect(s.querySelector("a")!.textContent).toBe("Islamische Bank Deutschland");
    // „islamische Bank“ steht nirgends zusammen mit einer anderen Bank (Elias SEO100-06)
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(satz)) expect(satz, satz).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse/);
    }
  });

  it("Alternativen: Platz 2 und 3 aus den Daten mit Partnerlink, KT Bank nur als islamische Bank mit Link, keine Bedingung verschwiegen", () => {
    const c = zeige();
    const s = abschnitt(c, H.alternativen.id);
    const t = nb(s.textContent);
    expect(t).toContain(`Auf Platz 2 und 3 meines Vergleichs folgen ${giroReihe[1].name}`);
    expect(t).toContain("Beide zahlen keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.");
    for (const a of [giroReihe[1], giroReihe[2]]) {
      expect(a.werte.zinsfreiAbStart).toBe("gut");
      expect(a.werte.keinDispoAbStart).toBe("gut");
    }
    expect(t).toContain(`Bei ${OHNE_ZINS_UND_DISPO} der ${giroAnzahl} Konten in meinem Vergleich gibt es keine Guthabenzinsen und ab Start keinen Dispo.`);
    expect(OHNE_ZINS_UND_DISPO).toBe(giroReihe.filter((a) => a.werte.zinsfreiAbStart === "gut" && a.werte.keinDispoAbStart === "gut").length);
    expect(t).toContain("Wenn du eine islamische Bank willst, ist das die KT Bank.");
    // die KT-Bank-Erfahrungsseite geht nicht live (RATGEBER und ERFAHRUNG_NICHT_LIVE): kein Link dorthin
    expect(s.querySelector('a[href="/blog/kt-bank-erfahrungen"]')).toBeNull();
    expect([...s.querySelectorAll('a[rel~="sponsored"]')].map((a) => a.getAttribute("href"))).toEqual([giroReihe[1].link, giroReihe[2].link]);
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
    expect(s.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/girokonto");
  });

  it("FAQ: Antworten mit Zahl und Quelle, Filialen und Apple Pay nach den Daten, Abheben im Ausland aus den Feldern, keine Prämie", () => {
    const c = zeige();
    const faq = c.querySelector('[data-vorlage="fragen-offen"]')!;
    const f = nb(faq.textContent);
    const n = werte(NORIS_ID);
    expect(f).toContain("Die Norisbank GmbH sitzt in Bonn und ist laut ihrer Startseite ein Unternehmen der Deutsche Bank Gruppe.");
    expect(f).toContain("Einlagen sind bis 100.000 € je Kunde gesetzlich gesichert");
    expect(f).toContain("Bei Trustpilot hat die Norisbank 1,5 von 5 Sternen aus 2.907 Bewertungen (Stand 06.12.2026).");
    expect(f).toContain("77 % der Bewertungen geben einen Stern, 10 % fünf Sterne.");
    expect(n.filialen).toBe(false);
    expect(f).toContain("Nein. Laut meinem Vergleich hat die Norisbank keine eigenen Filialen.");
    expect(n.applePay).toBe(true);
    expect(f).toContain("Ja. In meinem Vergleich zahlst du bei der Norisbank mit Apple Pay und Google Pay.");
    expect(f).toContain(`kostet das Abheben im Euro-Ausland ${String(n.auslandAbheben).replace(/\s?€/, " €")}, das Abheben in Fremdwährung ${String(n.auslandFremdAbheben).replace(/\s?€/, " €")} und das Zahlen in Fremdwährung ${String(n.auslandFremdZahlen).replace(/\s?€/, " €")}`);
    expect(n.auslandAbheben).toBe("0 €");
    expect(f).toContain("Nach der Eröffnung räumt dir die Norisbank keinen Dispo ein.");
    expect(f).toContain("In meinem Vergleich führe ich bei der Norisbank keine Prämie.");
    for (const q of [NB_QUELLEN.startseite, NB_QUELLEN.sicherheit, NB_QUELLEN.trustpilot, NB_QUELLEN.finanzfluss]) expect(faq.querySelector(`a[href="${q}"]`), q).not.toBeNull();
  });

  it("Service, Finanzfluss, Kontowechsel: Zahlen aus den Daten und Quellen, jede Kundenstimme mit Datum, kein Zitat", () => {
    const c = zeige();
    const n = werte(NORIS_ID);
    const sv = abschnitt(c, H.service.id);
    const tsv = nb(sv.textContent);
    expect(n.kundenservice).toBe("Telefon");
    expect(tsv).toContain("erreichst du die Norisbank per Telefon");
    expect(tsv).toContain("für Service, Beratung und Support 4,7 von 5");
    for (const d of ["31.07.2026", "08.08.2026", "24.08.2026", "29.10.2026", "27.07.2026"]) expect(tsv).toContain(d);
    expect(tsv).not.toMatch(/„/);
    expect([...sv.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([NB_QUELLEN.finanzfluss, NB_QUELLEN.bankingcheck, NB_QUELLEN.finanztip]);
    const ff = abschnitt(c, H.finanzfluss.id);
    const tff = nb(ff.textContent);
    expect(tff).toContain("auf Platz 1, mit der Note sehr gut (4,8). Die Liste umfasst 58 Produkte, Stand 1. Dezember 2026.");
    expect(tff).toContain("Kontoführung, Girocard, Debitkarte und Kreditkarte für 0 € im Monat");
    expect(n.girocard).toBe("0€");
    expect(n.auslandAbheben).toBe("0 €");
    expect(n.auslandFremdZahlen).toBe("0 €");
    expect(n.sepaKostenlos).toBe(true);
    expect(n.filialen).toBe(false);
    expect(ff.querySelector(`a[href="${NB_QUELLEN.finanzfluss}"]`)).not.toBeNull();
    const kw = abschnitt(c, H.wechsel.id);
    const tkw = nb(kw.textContent);
    expect(n.kontowechsel).toBe(true);
    for (const d of ["25.07.2026", "31.07.2026", "03.09.2026", "23.11.2026", "11.11.2026"]) expect(tkw).toContain(d);
    expect(tkw).not.toMatch(/„|Bonus|Prämie|4 ?%/);
  });

  it("Regeln: keine Ich-Erfahrung, keine Wortverbote, kein Gedankenstrich, kein Prüf-Jargon, keine Prämie, Länge 1.800 bis 2.800 Wörter", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/getestet|meine Erfahrung|meine Erfahrungen|ich habe das Konto|mein Konto bei der Norisbank|Ich habe kein Konto|Ich habe ein Konto/i);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    // Regel 48: Linktexte aus ANKER_VERGLEICH stehen nie hinter „im“ oder „in der“
    expect(t).not.toMatch(/\b(im|in der) (Die besten Halal-Depots im Vergleich|Halal Girokonto Vergleich|Die |Der |Das )/);
    expect(t).toContain("Ich zeige dir, was Kunden öffentlich schreiben, jeweils mit Quelle.");
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    // „Prämie“ steht nur in der FAQ-Frage und ihrer Antwort „führe ich keine Prämie“
    expect(beitrag.replace("Gibt es bei der Norisbank eine Prämie für Neukunden?", "").replace("In meinem Vergleich führe ich bei der Norisbank keine Prämie.", "")).not.toMatch(/Prämie|Bonus|Willkommen/);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    expect(nb(c.textContent)).not.toContain("laut Anbieter");
    const woerter = beitrag.split(/\s+/).filter(Boolean).length;
    expect(woerter, `Wörter im Text: ${woerter}`).toBeGreaterThanOrEqual(1800);
    expect(woerter, `Wörter im Text: ${woerter}`).toBeLessThanOrEqual(2800);
  });

  it("Links: jedes Ziel steht in den Routen, jeder Partnerlink in partnerLinks.ts, Money Page im ersten Drittel, Bilder mit Alt-Text", () => {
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
      } else expect(ROUTEN.has(pfad) || NOCH_NICHT_EINGEHAENGT.has(pfad), href).toBe(true);
    }
    for (const a of c.querySelectorAll('a[href^="https://"]')) expect(a.getAttribute("rel"), a.getAttribute("href")!).toBe("noopener noreferrer");
    const links = [...text(c).querySelectorAll("a")];
    const erster = links.findIndex((a) => a.getAttribute("href") === "/vergleich/girokonto");
    expect(erster).toBeGreaterThanOrEqual(0);
    const gesamt = nb(text(c).textContent).length;
    const davor = nb(text(c).textContent.slice(0, text(c).textContent!.indexOf(links[erster].textContent!))).length;
    expect(davor / gesamt).toBeLessThan(0.34);
    // zwei bis vier Geschwister
    const hrefs = new Set(links.map((a) => a.getAttribute("href")));
    for (const g of ["/blog/islamische-bank-deutschland", "/blog/girokonto-ohne-zinsen"]) expect(hrefs.has(g), g).toBe(true);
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

  // SEO116 (Lücke 3 aus dm-themen.md): die DM-Fragen, erster Satz die Antwort, nur aus Daten und Bank-Quellen
  it("SEO116: kostenlos, Geldeingang und Tagesgeld-Angebot: Antwort im ersten Satz, Preisaushang verlinkt, ab 18, kein Bonus, kein „laut Anbieter“", () => {
    const c = zeige();
    const satz = (id: string) => c.querySelector(`h3#${id}`)!.nextElementSibling!.querySelector("p")!.textContent!;
    expect(satz("ist-die-norisbank-wirklich-kostenlos").startsWith("Ja, das Top-Girokonto kostet seit dem 1. Dezember 2026 für jeden 0 € Kontoführung")).toBe(true);
    expect(satz("muss-geld-eingehen").startsWith("Nein, die Kontoführung kostet auch ohne Mindestgeldeingang 0 €.")).toBe(true);
    expect(satz("tagesgeld-angebot")).toContain("gehört zum Top-Zinskonto, einem eigenen Konto");
    expect(c.querySelector('a[href="https://www.norisbank.de/dam/norisbank/de/shared/pdf/nb_Preisaushang.pdf"]')).not.toBeNull();
    const text = c.querySelector('[data-vorlage="beitragstext"]')!.textContent ?? "";
    expect(text).toContain("ab 18 Jahren");
    expect(text).not.toMatch(/laut Anbieter|Prämie von|Bonus von|Mindestaltersgrenze/);
  });
});
