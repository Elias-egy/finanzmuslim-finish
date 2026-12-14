import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import KtBankHalal, { BEWERTUNGEN, FOTOS, H, KT_NOTE, KT_OHNE, KT_PLATZ, KT_QUELLEN, META, OHNE_ZINS_NORMAL, PFAD, TITEL, TITLE_TAG } from "./KtBankHalal";
import { giroAnzahl, giroReihe, giroTop3 } from "@/data/giroRatgeber";
import { girokontoAnzeige } from "@/data/anzeige/girokonto";
import { findPartnerLink } from "@/data/partnerLinks";
import { SELBSTTEST_TEXT, selbsttestTitel } from "@/components/blog/bestenlisteBase44";
import { norisMitBedingung } from "@/data/norisbankBedingung";
import { readFileSync } from "fs";
import path from "path";
import { noteVon, ohneHalalExtra, zinsKurz } from "./bankDaten";
import { existsSync } from "fs";
import { HALAL_EXTRA_PUNKTE } from "@/data/halalExtra";
import { rangfolge } from "@/lib/rangfolge";
import { GIRO_FINANZ_MAX } from "@/data/finanzMax";
import { KT_FILIALEN, KT_FILIALEN_QUELLE, OHNE_ZINS_UND_DISPO } from "./bankZeilen";
import { nbsp, pruefeBilderUndLinks } from "./musterPruefung";
import { pruefeHook, pruefeTop3Rechts } from "./wissenPruefung";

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
    expect(TITLE_TAG).toBe("KT Bank Erfahrungen 2026: Girokonto, App und Halal");
    expect(TITEL).toBe("KT Bank Erfahrungen 2026: was Kunden über Girokonto, App und Kosten sagen");
    expect(TITLE_TAG.startsWith("KT Bank Erfahrungen")).toBe(true);
    expect(TITEL.startsWith("KT Bank Erfahrungen")).toBe(true);
    expect(META.startsWith("KT Bank Erfahrungen")).toBe(true);
    expect(TITLE_TAG.length).toBeLessThan(60);
    expect(TITLE_TAG.split(":").length - 1).toBeLessThanOrEqual(1);
    expect(TITLE_TAG.endsWith("für Muslime")).toBe(false);
    expect(META.length, META).toBeGreaterThanOrEqual(150);
    expect(META.length, META).toBeLessThanOrEqual(160);
    expect(`${TITLE_TAG} ${META}`).not.toMatch(/Trustpilot|Finanzierung/);
    expect(c.querySelectorAll("h1").length).toBe(1);
    expect(c.querySelector("h1")!.textContent).toBe(TITEL);
    expect(document.title).toBe(TITLE_TAG);
    expect(c.querySelector('nav[aria-label="Brotkrumen"]')!.textContent).toBe(`Blog / Girokonto / ${TITEL}`);
    expect(c.querySelector('[data-vorlage="autorzeile"]')!.textContent).toMatch(/Elias El-Gendy.*Veröffentlicht 05\.12\.2026.*Aktualisiert 09\.12\.2026/);
    expect(`${TITEL} ${TITLE_TAG} ${META}`).not.toMatch(/getestet|meine Erfahrung|Hourani/);
  });

  it("Hook zuerst (SEO118-09), dann die Antwort: unsere Note für Muslime und der Platz aus den Daten, Finanzfluss und App Store mit Stand, Zins; Links auf die Quellen", () => {
    const c = zeige();
    pruefeHook(c);
    expect(nb(text(c).querySelector("p")!.textContent)).toMatch(/^Viele Muslime /);
    const erste = text(c).querySelectorAll("p")[1];
    expect(erste.hasAttribute("data-antwort-zuerst")).toBe(true);
    const platz = giroReihe.findIndex((a) => a.id === "kt-bank-girokonto") + 1;
    expect(KT_PLATZ).toBe(platz);
    expect(KT_NOTE).toBe(noteVon("kt-bank-girokonto"));
    expect(nb(erste.textContent)).toBe(
      `In meinem Vergleich von ${giroAnzahl} Girokonten für Muslime hat die KT Bank die Note ${KT_NOTE} und Platz ${platz}. Allgemein bewertet gibt ihr Finanzfluss 2,7, die App hat im App Store 3,7 von 5 Sternen (Stand 09.12.2026). Zinsen aufs Guthaben zahlt sie nicht.`,
    );
    expect(nb(erste.textContent).length).toBeLessThan(300);
    expect(BEWERTUNGEN.appStore).toEqual({ note: "3,7", anzahl: "219" });
    expect(BEWERTUNGEN.googlePlay).toEqual({ note: "3,0", anzahl: "652" });
    expect([...erste.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.finanzfluss, KT_QUELLEN.appStore]);
    expect(werte("kt-bank-girokonto").zinsfreiAbStart).toBe("gut");
  });

  it("drei Blöcke match, top3, eins (SEO118-09): Selbsttest nach den Kosten, Top 3 nach „Deswegen habe ich … verglichen“ in „Reicht es …“, Platz 1 erst nach „Für wen“; danach kein Aufruf; ein PartnerHinweis vor der FAQ", () => {
    const c = zeige();
    const bloecke = [...text(c).querySelectorAll('[data-vorlage="aufruf-block"]')];
    expect(bloecke.map((b) => b.getAttribute("data-form"))).toEqual(["match", "top3", "eins"]);
    expect(bloecke[0].getAttribute("data-erster")).toBe("ja");
    expect(bloecke[0].querySelector('a[href="/check?art=konto"]')!.textContent).toBe(SELBSTTEST_TEXT);
    expect(nb(bloecke[0].textContent)).toContain(selbsttestTitel("konto", giroAnzahl));
    expect(nb(bloecke[1].textContent)).toContain("Entdecke meine Top 3 zinsfreien Girokonten für Muslime");
    expect(bloecke[1].querySelector("a")!.textContent).toBe("Zu meiner Top 3");
    expect(bloecke[1].querySelector("a")!.getAttribute("href")).toBe("/vorlagen/girokonto-bonus");
    expect(abschnitt(c, H.reicht.id).contains(bloecke[1])).toBe(true);
    expect(nb(bloecke[1].previousElementSibling!.textContent)).toMatch(new RegExp(`^Deswegen habe ich ${giroAnzahl} Girokonten für Muslime verglichen`));
    const namen = [...bloecke[1].querySelectorAll("ol img, ol [title]")].map((x) => x.getAttribute("alt") ?? x.getAttribute("title") ?? "").join(" | ");
    for (const a of giroTop3) expect(namen).toContain(a.name);
    expect(nb(bloecke[2].textContent)).toContain(`Platz 1 von ${giroAnzahl} Konten: Norisbank`);
    expect(folgt(c.querySelector(`#${H.fuerWen.id}`)!, bloecke[2])).toBe(true);
    expect(bloecke[2].querySelector("a")!.getAttribute("href")).toBe(giroReihe[0].link);
    expect(bloecke[2].querySelector("a")!.getAttribute("rel")).toBe("sponsored nofollow");
    for (let i = 0; i < 2; i++) expect([...text(c).querySelectorAll("h2")].filter((h) => folgt(bloecke[i], h) && folgt(h, bloecke[i + 1])).length).toBeGreaterThan(0);
    expect([...text(c).querySelectorAll('aside, [data-vorlage="aufruf-satz"]')].filter((x) => folgt(bloecke[2], x))).toEqual([]);
    // die KT Bank hat keinen Partnerlink: kein Aufruf führt zu ihr
    expect(girokontoAnzeige.find((a) => a.id === "kt-bank-girokonto")!.link).toBeUndefined();
    for (const a of c.querySelectorAll('a[rel~="sponsored"]')) expect(a.getAttribute("href")).not.toMatch(/kt-bank/);
    for (const a of c.querySelectorAll('[data-vorlage="aufruf-block"] a, [data-vorlage="aufruf-rechts"] a, [data-vorlage="schluss-aufruf"] a')) expect((a.textContent ?? "").trim().split(/\s+/).length).toBeLessThanOrEqual(4);
    pruefeTop3Rechts(c, "giro");
    const k = c.querySelector('[data-vorlage="schluss-aufruf"] a')!;
    expect(k.textContent).toBe("Ich möchte starten");
    expect(k.getAttribute("href")).toBe(giroReihe[0].link);
    const hinweis = c.querySelectorAll('[data-vorlage="partner-hinweis"]');
    expect(hinweis.length).toBe(1);
    expect(folgt(hinweis[0], c.querySelector(`#${H.fragen.id}`)!)).toBe(true);
  });

  it("Überschriften in Elias' Folge (SEO118-07), „Ist die KT Bank halal?“ wörtlich, keine Überschrift der Bank-Seite doppelt, FAQ in fester Folge", () => {
    const c = zeige();
    expect([...text(c).querySelectorAll("h2")].map((h) => h.textContent)).toEqual([
      "Kurz gesagt",
      "Was sagen Kunden über die KT Bank?",
      "Wie gut ist die KT Bank App?",
      "Was kostet das Girokonto der KT Bank?",
      "Wie eröffne ich ein Girokonto bei der KT Bank?",
      "Wer steht hinter der KT Bank?",
      "Was hat die BaFin zur KT Bank veröffentlicht?",
      "Ist die KT Bank halal?",
      "Reicht es, dass die KT Bank islamisch ist?",
      "Für wen lohnt sich die KT Bank?",
      "Häufige Fragen",
      "Quellen",
    ]);
    expect(H.kuveyt.text).toBe("Wer steht hinter der KT Bank?");
    expect([...c.querySelectorAll("h3[id]")].map((h) => h.textContent)).toEqual(["Was Kunden loben", "Was Kunden kritisieren", "Wo hakt es im Alltag?"]);
    // Kein Kannibalisieren (Elias SEO118-07): Fragen, die auf /blog/islamische-bank-deutschland Überschrift sind, stehen hier nicht als Überschrift.
    const bankSeite = readFileSync(path.resolve(__dirname, "IslamischeBankDeutschland.tsx"), "utf8");
    const bankH = [...bankSeite.matchAll(/text: "([^"]+\?)"/g)].map((m) => m[1].toLowerCase());
    for (const h of c.querySelectorAll("h2, h3")) expect(bankH, h.textContent!).not.toContain((h.textContent ?? "").toLowerCase());
    for (const v of ["Ist die KT Bank sicher?", "Welche Alternative gibt es zur KT Bank?", "Muss ich als Muslim zur KT Bank?"]) {
      expect([...c.querySelectorAll("h2, h3")].map((h) => h.textContent)).not.toContain(v);
    }
    for (const h of c.querySelectorAll("h2")) {
      if (!(h.textContent ?? "").endsWith("?")) continue;
      const p = h.closest("section")!.querySelector("p")!;
      expect(nb(p.textContent).split(/(?<=[.!?:])\s+/)[0].length).toBeLessThan(300);
    }
    expect([...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].map((h) => h.textContent)).toEqual([
      "Ist die KT Bank seriös?",
      "Welche Note hat die KT Bank?",
      "Hat die KT Bank Filialen?",
      "Hat die KT Bank eine Kreditkarte?",
      "Hat die KT Bank Apple Pay?",
      "Kann ich die KT Bank als Zweitkonto behalten?",
      "Hat die KT Bank ein Festgeld?",
      "Hat die KT Bank ein Goldkonto?",
    ]);
  });

  it("Kundenstimmen: Tabelle Quelle, Note, Grundlage, Stand ohne leere Angabe, finanzmuslim oben mit Halal-Extra, kein Trustpilot; Community ohne Zitat; Zitate mit Datum", () => {
    const c = zeige();
    const s = abschnitt(c, H.kunden.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Quelle", "Note", "Grundlage", "Stand"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), [...r.querySelectorAll("td")].map((td) => nb(td.textContent))]));
    expect([...zeilen.keys()]).toEqual(["finanzmuslim", "Finanzfluss", "Bankingcheck", "App Store", "Google Play"]);
    expect(zeilen.get("finanzmuslim")).toEqual([`${KT_NOTE} von 5`, `Platz ${KT_PLATZ} von ${giroAnzahl} Girokonten, mit 0,5 Punkten Halal-Extra`, "09.12.2026"]);
    expect(zeilen.get("Finanzfluss")).toEqual(["2,7 von 5, befriedigend", "Platz 13 von 14 Produkten ohne Mindestgeldeingang", "01.12.2026"]);
    expect(zeilen.get("Bankingcheck")).toEqual(["3,2 von 5", "24 Kundenbewertungen, 54 % empfehlen weiter", "09.12.2026"]);
    expect(zeilen.get("App Store")).toEqual(["3,7 von 5", "219 Bewertungen der App", "09.12.2026"]);
    expect(zeilen.get("Google Play")).toEqual(["3,0 von 5", "652 Rezensionen der App", "09.12.2026"]);
    for (const [q, w] of zeilen) {
      expect(w.length, q).toBe(3);
      for (const z of w) expect(z, q).not.toMatch(/^$|keine Gesamtnote|–|nicht abrufbar/);
      expect(w[0], q).toMatch(/^\d,\d von 5/);
      expect(w[2], q).toMatch(/^\d\d\.\d\d\.\d{4}$/);
    }
    expect([...tabelle.querySelectorAll("tbody a")].map((a) => a.getAttribute("href"))).toEqual(["/vergleich/girokonto", KT_QUELLEN.finanzfluss, KT_QUELLEN.bankingcheck, KT_QUELLEN.appStore, KT_QUELLEN.googlePlay]);
    expect(Math.round((15 / 28) * 100)).toBe(Number(BEWERTUNGEN.finanztip.positiv));
    expect(Math.round((12 / 28) * 100)).toBe(Number(BEWERTUNGEN.finanztip.negativ));
    const t = nb(s.textContent);
    // Elias SEO118-07 Nachsatz: Community-Feedback maßvoll, ohne Zitat, nur sein Inhalt
    const community = [...s.querySelectorAll("p")].map((p) => nb(p.textContent)).find((x) => x.includes("finanzmuslim-Community"))!;
    expect(community).toBe(
      "Auch in der finanzmuslim-Community bekommen wir zur KT Bank oft dasselbe Feedback: Die App und der Service kommen schlecht weg. Viele nutzen sie trotzdem, weil sie die einzige islamische Bank in Deutschland ist.",
    );
    expect(community).not.toMatch(/„|Saftladen|Katastrophe|Müll|Schrott/);
    const zitate = [...t.matchAll(/„([^“]+)“/g)].map((m) => m[1]).filter((z) => z !== "Was Kunden kritisieren");
    expect(zitate).toEqual([
      "Die Mitarbeiter sind sehr engagiert und arbeiten professionell.",
      "Arbeiten und wichtige Erledigungen bleiben wochenlang liegen.",
      "Ich habe 3 Wochen alles versucht ein Girokonto zu eröffnen.",
    ]);
    for (const z of zitate) expect(z.split(/\s+/).length, z).toBeLessThan(25);
    for (const p of s.querySelectorAll("p")) {
      if (!/„/.test(p.textContent ?? "")) continue;
      expect(nb(p.textContent), nb(p.textContent)).toMatch(/\d\d\.\d\d\.\d{4}/);
    }
    expect(t).not.toMatch(/\b(Herr|Frau)\b|@|Uzun/);
  });

  it("App: App Store und Google Play mit Zahl und Stand, Startseite der Bank und zwei App-Bilder, Stimmen zur neuen App mit Datum, höchstens drei App-Store-Zitate auf der Seite", () => {
    const c = zeige();
    const s = abschnitt(c, H.app.id);
    const t = nb(s.textContent);
    expect(t).toContain("Im App Store hat die App „KT Bank Mobile Banking“ 3,7 von 5 Sternen aus 219 Bewertungen, bei Google Play 3,0 aus 652 Rezensionen (Stand 09.12.2026).");
    expect(t).toContain("Am 26.10.2026 kam eine neue App heraus.");
    expect(t).toContain("„Die neue App ist super! Sieht sehr schick aus und einfach zu bedienen!“");
    expect(t).toContain("„Seit dem letzten Update hängt die App sehr häufig.“");
    expect(s.querySelector(`img[src="${FOTOS.startseite.src}"]`)).not.toBeNull();
    expect(s.querySelectorAll('[data-vorlage="app-bilder"] img').length).toBe(2);
    expect(s.querySelector(`a[href="${KT_QUELLEN.googlePlay}"]`)).not.toBeNull();
    const appStoreZitate = [...nb(text(c).textContent).matchAll(/„([^“]+)“/g)].map((m) => m[1]).filter((z) => /neue App ist super|hängt die App|Apple Pay ‚bald/.test(z));
    expect(appStoreZitate.length).toBe(3);
  });

  it("Bildschirmfotos: echte Dateien unter public/, Alt-Text mit dem sichtbaren Satz, 16 : 9, je eins bei App, Kosten und Eröffnung", () => {
    const c = zeige();
    for (const f of Object.values(FOTOS)) {
      expect(existsSync(path.resolve(__dirname, "../../../public", f.src.slice(1))), f.src).toBe(true);
      expect(f.alt.length).toBeGreaterThan(40);
      expect(Math.abs(f.breite / f.hoehe - 16 / 9)).toBeLessThan(0.02);
      expect(c.querySelector(`img[src="${f.src}"]`)!.getAttribute("alt")).toBe(f.alt);
    }
    expect(abschnitt(c, H.kosten.id).querySelector(`img[src="${FOTOS.vorteile.src}"]`)).not.toBeNull();
    expect(abschnitt(c, H.eroeffnen.id).querySelector(`img[src="${FOTOS.girokonto.src}"]`)).not.toBeNull();
  });

  it("Kosten: Tabelle nur KT Bank, Werte aus den Daten; Karte 30 € im Jahr = 2,50 € im Monat; Abheben, Einzahlen, Überweisen nach der Bank", () => {
    const c = zeige();
    const s = abschnitt(c, H.kosten.id);
    const tabelle = s.querySelector("table")!;
    expect([...tabelle.querySelectorAll("thead th")].map((th) => th.textContent)).toEqual(["Merkmal", "KT Bank"]);
    const zeilen = new Map([...tabelle.querySelectorAll("tbody tr")].map((r) => [nb(r.querySelector("th, td")!.textContent), nb(r.querySelector("td")!.textContent)]));
    const kt = werte("kt-bank-girokonto");
    expect([...zeilen.keys()]).toEqual(["Kontoführung", "Zinsen aufs Guthaben", "Dispo", "Girocard", "Mastercard", "Apple Pay und Google Pay", "Bargeld abheben", "Bargeld einzahlen"]);
    expect(zeilen.get("Kontoführung")).toBe(`${String(kt.kontofuehrung).replace(/\s?€/, " €")} im Monat`);
    expect(zeilen.get("Zinsen aufs Guthaben")).toBe(zinsKurz("kt-bank-girokonto"));
    expect(zeilen.get("Dispo")).toBe("keiner ab Start");
    expect(zeilen.get("Girocard")).toBe("keine");
    expect(kt.debitkarte).toBe("Mastercard, 2,50€");
    expect(zeilen.get("Mastercard")).toBe("Mastercard 2,50 € im Monat");
    expect(Math.round(2.5 * 12)).toBe(30);
    expect(zeilen.get("Apple Pay und Google Pay")).toBe(kt.applePay ? "ja" : "nein");
    expect(zeilen.get("Bargeld abheben")).toBe(`${kt.abhebungen} im Monat`);
    expect(zeilen.get("Bargeld einzahlen")!.startsWith("nicht möglich")).toBe(kt.bargeldEinzahlen === "nicht möglich");
    const t = nb(s.textContent);
    expect(t).toContain("Die Mastercard kostet 30 € im Jahr, so steht es im Preis- und Leistungsverzeichnis der Bank. Das sind 2,50 € im Monat. Die virtuelle Karte kostet nichts.");
    expect(t).toContain("Drei Bargeldauszahlungen im Monat in Euro sind kostenfrei, jede weitere kostet 3,00 €.");
    expect(t).toContain("Bargeld einzahlen geht nicht.");
    expect(s.querySelector(`a[href="${KT_QUELLEN.plv}"]`)).not.toBeNull();
    expect(tabelle.closest("figure")!.textContent).toContain("Angaben der Bank aus meinem Girokonto-Vergleich, Stand 09.12.2026.");
  });

  it("Eröffnen und wer dahinter steht: nur Angaben der Bank; Sicherheit nur als Satz mit Link auf die Bank-Seite; Filialen nach der Filial-Seite", () => {
    const c = zeige();
    const e = nb(abschnitt(c, H.eroeffnen.id).textContent);
    expect(e).toContain("Video-Ident");
    expect(e).toContain("Konto-Ident");
    expect(e).toContain("Kontowechselservice");
    const s = abschnitt(c, H.kuveyt.id);
    const t = nb(s.textContent);
    expect(t).toContain("ein Unternehmen der Kuveyt Türk Beteiligungsbank A.Ş. (Über uns). Deren Hauptgesellschafter ist mit über 58 Prozent das Kuwait Finance House.");
    expect(t).toContain("Dein Geld auf dem GiroKonto ist bis 100.000 € gesichert, das BeteiligungsKonto nicht. Wie sicher die Bank ist, steht im Beitrag Islamische Bank Deutschland.");
    expect(s.querySelector('a[href="/blog/islamische-bank-deutschland"]')!.textContent).toBe("Islamische Bank Deutschland");
    expect([...KT_FILIALEN]).toEqual(["Berlin", "Frankfurt", "Köln", "München"]);
    expect(KT_FILIALEN_QUELLE).toBe("https://www.kt-bank.de/kundenservice/filialen/");
    const faq = nb(c.querySelector('[data-vorlage="fragen-offen"]')!.textContent);
    expect(faq).toContain("Filialen in Berlin, Frankfurt, Köln und München");
    expect(faq).not.toMatch(/Mannheim/);
    expect(faq).toContain("Das BeteiligungsKonto ist nicht gesetzlich gesichert.");
    const seriös = [...c.querySelectorAll('[data-vorlage="fragen-offen"] h3')].find((h) => h.textContent === "Ist die KT Bank seriös?")!.parentElement!;
    expect([...seriös.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.verivox, KT_QUELLEN.informationsbogen, KT_QUELLEN.festgeld, KT_QUELLEN.beteiligungskonto]);
  });

  it("BaFin: nur Sachangaben der drei BaFin-Meldungen mit Link und Datum, keine Wertung", () => {
    const c = zeige();
    const s = abschnitt(c, H.bafin.id);
    const t = nb(s.textContent);
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.bafin2026, KT_QUELLEN.bafin2025, KT_QUELLEN.bafin2023]);
    expect([...s.querySelectorAll("a")].map((a) => a.textContent)).toEqual(["Meldung vom 18.11.2026", "Meldung vom 23.01.2025", "Meldung vom 24.11.2023"]);
    expect(t).toContain("zwei Bußgelder fest: 140.000 € wegen Verstößen gegen das Geldwäschegesetz und 11.000 €");
    expect(t).toContain("seit dem 14.10.2026");
    expect(t).toContain("30 Bußgelder von je 20.000 € festgesetzt, zusammen 600.000 €");
    expect(30 * 20000).toBe(600000);
    expect(t).not.toMatch(/Skandal|Betrug|betrüg|Vorsicht|Warnung|Finger weg|unseriös|gefährlich|kriminell/i);
    expect(t).not.toMatch(/du solltest|rate ich|empfehle ich|Das bedeutet für dich/);
  });

  it("Halal: Selbstaussage der Bank wörtlich mit Link, Weg zur Bank-Seite, kein eigenes Urteil, keine Namen von Gelehrten, keine doppelten Texte der Bank-Seite", () => {
    const c = zeige();
    const s = abschnitt(c, H.halal.id);
    const t = nb(s.textContent);
    expect(t).toContain("Die KT Bank arbeitet nach eigener Angabe islamkonform.");
    expect(t).toContain("„Die KT Bank AG verleiht kein Geld gegen Zins, sondern finanziert für ihre Kunden den Erwerb von Konsum- oder Investitionsgütern.“");
    expect([...s.querySelectorAll("a")].map((a) => a.getAttribute("href"))).toEqual([KT_QUELLEN.islamicBanking, "/blog/islamische-bank-deutschland"]);
    expect(nb(c.textContent)).not.toMatch(/Hourani|Sheikh|Fatwa|Tabtaba|Al-Harbi|Abdulsalam|Odabaşı|Riba|Ethikrat|AAOIFI|Dazu kauft die KT Bank AG/);
    // keine Zinsen an die EZB ohne Beleg der Bank (Bericht runde14a.md, Lücke)
    expect(nb(c.textContent)).not.toMatch(/EZB/);
    for (const e of c.querySelectorAll("p, li, td, th, figcaption")) {
      if (e.querySelector("p, li")) continue;
      for (const satz of nb(e.textContent).split(/(?<=[.!?])\s+/)) if (/islamisch\w* Bank/i.test(satz)) expect(satz, satz).not.toMatch(/Norisbank|BBBank|Consorsbank|Trade Republic|DKB|Revolut|N26|Sparkasse/);
    }
  });

  // Elias SEO118-07: „Reicht Halal aus? … andere, die auch komplett zinsfrei nutzbar sind … 0,5 … schiebt das KT Bank nur vom Platz … auf Platz …“
  it("Reicht Halal: Zahl der zinsfreien normalen Konten, Note und Platz mit und ohne Halal-Extra aus den Daten, Schwächen mit Quelle", () => {
    const c = zeige();
    const s = abschnitt(c, H.reicht.id);
    const t = nb(s.textContent);
    expect(OHNE_ZINS_NORMAL).toBe(OHNE_ZINS_UND_DISPO - 1);
    expect(t).toContain(`Bei ${OHNE_ZINS_NORMAL} der ${giroAnzahl} Girokonten in meinem Vergleich gibt es keine Guthabenzinsen und ab Start keinen Dispo.`);
    expect(t).toContain(`Die KT Bank bekommt bei mir trotzdem 0,5 Punkte Halal-Extra, weil sie als einzige Bank im Vergleich Islamic Banking anbietet. Damit hat sie die Note ${KT_NOTE} und Platz ${KT_PLATZ} von ${giroAnzahl}.`);
    expect(t).toContain(`Ohne das Extra hätte sie die Note ${KT_OHNE.note} und läge auf Platz ${KT_OHNE.platz}.`);
    // unabhängig nachgerechnet: dieselbe Rangfolge, die KT Bank unter anderer Kennung ohne Extra
    expect(KT_OHNE.extra).toBe(HALAL_EXTRA_PUNKTE);
    const umbenannt = girokontoAnzeige.map((a) => (a.id === "kt-bank-girokonto" ? { ...a, id: "kt-ohne-extra" } : a));
    const ohne = rangfolge(umbenannt as typeof girokontoAnzeige, "girokonto", { finanzMax: GIRO_FINANZ_MAX });
    expect(ohne.gerankt.findIndex((b) => b.anbieter.id === "kt-ohne-extra") + 1).toBe(KT_OHNE.platz);
    expect(ohneHalalExtra("kt-bank-girokonto")).toEqual(KT_OHNE);
    expect(KT_OHNE.platz).toBeGreaterThan(KT_PLATZ);
    expect(ohneHalalExtra("norisbank-top-girokonto").extra).toBe(0);
    // Schwächen im Alltag mit Quelle
    expect(t).toContain("„Von Anfang an wird mir versprochen, dass Apple Pay ‚bald verfügbar‘ sein wird.“");
    expect(werte("kt-bank-girokonto").applePay).toBe(false);
    expect(s.querySelector(`a[href="${KT_QUELLEN.faqGirokonto}"]`)).not.toBeNull();
    expect(t).toContain("zurzeit ausschließlich per Überweisung von einem anderen Konto einzahlen kannst");
    expect(werte("kt-bank-girokonto").bargeldEinzahlen).toBe("nicht möglich");
    expect(t).toContain(`Kostenlos abheben kannst du mit der Mastercard ${werte("kt-bank-girokonto").abhebungen} Mal im Monat`);
  });

  it("Für wen: Geld lagern mit Elias' Wort, Zweitkonto, dann Platz 1 aus den Daten mit Partnerlink und Grund; Alternativen nur als Satz mit Link (kein Kannibalisieren)", () => {
    const c = zeige();
    const s = abschnitt(c, H.fuerWen.id);
    const t = nb(s.textContent);
    expect(t).toContain("Die KT Bank lohnt sich, wenn du Geld nur lagern willst und eine islamische Bank möchtest. Dann ist sie meine Empfehlung.");
    expect(t).toContain("Viele Muslime brauchen für den Alltag trotzdem ein zweites Girokonto");
    expect(t).toContain("kostenfrei als Zweitkonto behalten");
    const noris = werte("norisbank-top-girokonto");
    expect(giroReihe[0].name).toBe("Norisbank");
    expect(t).toContain(`Mein Platz 1 für den Alltag ist die Norisbank*, mit der Note ${noteVon("norisbank-top-girokonto")}. Das Konto kostet 0 € im Monat.`);
    expect(String(noris.kontofuehrung)).toMatch(/^0\s?€/);
    expect(t).toContain("Sie zahlt keine Guthabenzinsen, und nach der Eröffnung wird dir kein Dispo eingeräumt.");
    expect(noris.abhebungen).toBe("Unbegrenzt");
    expect(noris.applePay).toBe(true);
    const link = s.querySelector('a[rel~="sponsored"]')!;
    expect(link.getAttribute("href")).toBe("/out/norisbank");
    expect(link.textContent).toBe("Norisbank*");
    expect(s.querySelector('a[href="/blog/islamische-bank-deutschland"]')).not.toBeNull();
    expect(s.querySelector('a[href="/vergleich/geschaeftskonto"]')).not.toBeNull();
    expect(s.querySelector('[data-vorlage="aufruf-satz"] a')!.getAttribute("href")).toBe("/vergleich/girokonto");
    const saetze = [...c.querySelectorAll("p, li, td, th, h2, h3")].flatMap((e) => nb(e.textContent).split(/(?<=[.!?])\s+/));
    expect(saetze.filter(norisMitBedingung)).toEqual([]);
  });

  it("Regeln: kein Trustpilot, kein „laut“, keine Ich-Aussage über ein Konto, kein Gedankenstrich, kein Prüf-Jargon, Länge 1.800 bis 2.800 Wörter", () => {
    const c = zeige();
    const t = nb(c.textContent);
    expect(t).not.toMatch(/Trustpilot|Kritische Anleger/i);
    expect(c.querySelector('a[href*="trustpilot"], a[href*="kritische-anleger"]')).toBeNull();
    expect(JSON.stringify([...document.head.querySelectorAll('script[type="application/ld+json"]')].map((x) => x.textContent))).not.toMatch(/trustpilot/i);
    expect(t).not.toMatch(/\blaut\b/i);
    expect(t).not.toMatch(/getestet|meine Erfahrung|meine Erfahrungen|ich habe das Konto|mein Konto bei der KT|Ich habe kein Konto|Ich habe ein Konto/i);
    expect(t).not.toMatch(/findest du unter|findest du im Beitrag|zeigt der Vergleich|zeigt dir|einfach erklärt/);
    expect(t).not.toMatch(/[–—]/);
    const beitrag = nb(text(c).textContent);
    expect(beitrag).not.toMatch(/\bBeleg|belegt|bestätigt|du solltest|unsere Nummer 1|Unsere Nr\. 1|der beste ETF|das beste für dich|Werbung|bevorzugte Quelle|Polster/i);
    const ohneLinks = text(c).cloneNode(true) as Element;
    ohneLinks.querySelectorAll("a").forEach((a) => a.remove());
    expect(nb(ohneLinks.textContent)).not.toMatch(/\bbeste[nrs]?\b/i);
    expect(nb(c.querySelector('[data-vorlage="aufruf-block"][data-form="eins"]')!.textContent)).toContain("Ohne Guthabenzinsen und ohne Dispo ab Start.");
    expect(nb(c.querySelector('[data-vorlage="schluss-aufruf"]')!.textContent)).toMatch(/Keine\ Zinsen,\ kein\ Dispo,\ für\ jeden\ kostenlos:\ mein\ Platz\ 1\ unter \d+ Girokonten/);
    expect(nb(c.querySelector('[data-vorlage="aufruf-rechts"]')!.textContent)).toContain("Entdecke meine Top 3 zinsfreien Girokonten für Muslime");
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
